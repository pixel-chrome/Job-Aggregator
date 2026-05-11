import { getJobs } from "../src/services/getJobs.js";
import { prisma } from "../src/utils/prisma.js";

const run = async () => {
    const result = await getJobs();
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
