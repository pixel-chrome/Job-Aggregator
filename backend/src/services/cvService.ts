import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs/promises';
import fsSync from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { prisma } from '../utils/prisma.js';

type CvOfferInput = {
  titre?: string;
  societe?: string;
  mots_cles?: string[];
  offer_match?: string;
};

type CvGenerationResult = {
  fileName: string;
  buffer: Buffer;
};

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SCRIPT_PATH = path.resolve(__dirname, '../../IA/GenerateCV.py');
const prismaClient = prisma as any;

type UserSkillWithSkill = {
  skill: { name: string };
};

type ExperienceRecord = {
  title: string;
  company: string;
  start_date: Date;
  end_date: Date | null;
  description: string | null;
};

const splitUsername = (username: string | null, email: string | null) => {
  if (!username) {
    if (email && email.includes('@')) {
      const base = email.split('@')[0];
      return { prenom: base, nom: '' };
    }
    return { prenom: '', nom: '' };
  }
  const parts = username.replace(/[_-]+/g, ' ').trim().split(/\s+/g).filter(Boolean);
  if (parts.length === 0) return { prenom: '', nom: '' };
  if (parts.length === 1) return { prenom: parts[0], nom: '' };
  return { prenom: parts[0], nom: parts.slice(1).join(' ') };
};

const formatDateRange = (startDate: Date | null, endDate: Date | null) => {
  if (startDate && endDate) {
    return `${startDate.getFullYear()} – ${endDate.getFullYear()}`;
  }
  if (startDate) {
    return `${startDate.getFullYear()} – Présent`;
  }
  return '';
};

const buildProfilePayload = async (userId: number) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { email: true, username: true },
  });

  if (!user) {
    throw new Error('Utilisateur introuvable');
  }

  const { prenom, nom } = splitUsername(user.username, user.email);

  const profile: Record<string, unknown> = {
    prenom,
    nom,
    email: user.email,
  };

  const userSkills = (await prismaClient.userSkill.findMany({
    where: { user_id: userId },
    include: { skill: true },
    orderBy: { skill: { name: 'asc' } },
  })) as UserSkillWithSkill[];

  if (userSkills.length > 0) {
    profile.skills = userSkills.map((item: UserSkillWithSkill, index: number) => [
      item.skill.name,
      Math.max(50, 80 - index * 2),
    ]);
  }

  const experiences = (await prismaClient.experience.findMany({
    where: { user_id: userId },
    orderBy: [{ start_date: 'desc' }, { createdAt: 'desc' }],
  })) as ExperienceRecord[];

  if (experiences.length > 0) {
    profile.experiences = experiences.map((experience: ExperienceRecord) => ({
      titre: experience.title,
      societe: experience.company,
      lieu: '',
      dates: formatDateRange(experience.start_date, experience.end_date),
      bullets: experience.description ? [experience.description] : [],
    }));
  }

  return profile;
};

const resolvePythonPath = () => {
  if (process.env.CV_PYTHON_PATH) {
    return process.env.CV_PYTHON_PATH;
  }

  const candidates = ['/bin/python3', '/usr/bin/python3', 'python3'];

  for (const candidate of candidates) {
    try {
      fsSync.accessSync(candidate, fsSync.constants.X_OK);
      return candidate;
    } catch {
      // try next candidate
    }
  }

  return null;
};

const runPythonScript = (env: NodeJS.ProcessEnv) =>
  new Promise<void>((resolve, reject) => {
    const pythonPath = resolvePythonPath();

    if (!pythonPath) {
      reject(new Error('Python3 est introuvable sur le serveur. Configurez CV_PYTHON_PATH.'));
      return;
    }
    const processRef = spawn(pythonPath, [SCRIPT_PATH], {
      env: { ...process.env, ...env },
    });

    let stderr = '';

    processRef.stderr.on('data', (chunk) => {
      stderr += chunk.toString();
    });

    processRef.on('error', (error) => reject(error));
    processRef.on('close', (code) => {
      if (code === 0) {
        resolve();
        return;
      }
      reject(new Error(stderr || `La génération du CV a échoué (code ${code})`));
    });
  });

export const generateCvForUser = async (userId: number, offer?: CvOfferInput): Promise<CvGenerationResult> => {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'cv-'));

  try {
    const profilePayload = await buildProfilePayload(userId);
    const profilePath = path.join(tmpDir, 'profile.json');
    await fs.writeFile(profilePath, JSON.stringify(profilePayload, null, 2), 'utf-8');

    let offerPath: string | null = null;
    if (offer && Object.keys(offer).length > 0) {
      offerPath = path.join(tmpDir, 'offer.json');
      await fs.writeFile(offerPath, JSON.stringify(offer, null, 2), 'utf-8');
    }

    await runPythonScript({
      CV_PROFILE_JSON: profilePath,
      CV_OFFER_JSON: offerPath || undefined,
      CV_OUTPUT_DIR: tmpDir,
    });

    const files = await fs.readdir(tmpDir);
    const pdfName = files.find((name) => name.toLowerCase().endsWith('.pdf'));

    if (!pdfName) {
      throw new Error('Le PDF n\'a pas été généré');
    }

    const pdfPath = path.join(tmpDir, pdfName);
    const buffer = await fs.readFile(pdfPath);

    return { fileName: pdfName, buffer };
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true });
  }
};
