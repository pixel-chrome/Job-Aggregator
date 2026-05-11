import { getJobs } from "../src/services/getJobs.js";
import { prisma } from "../src/utils/prisma.js";

const run = async () => {
    const params: { page?: number; size?: number } = {};
    const pageEnv = process.env.INGEST_PAGE;
    const sizeEnv = process.env.INGEST_SIZE;

    if (pageEnv !== undefined) {
        const page = Number.parseInt(pageEnv, 10);
        if (Number.isFinite(page)) params.page = page;
    }

    if (sizeEnv !== undefined) {
        const size = Number.parseInt(sizeEnv, 10);
        if (Number.isFinite(size)) params.size = size;
    }

    const result = await getJobs(params);
    const count = Array.isArray(result?.values) ? result.values.length : 0;
    console.log("fetched", count);
};

run()
    .catch((error) => {
        console.error("ingest failed:", error);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
