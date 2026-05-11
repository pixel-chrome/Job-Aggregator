import { apiDelay } from "../utils/delay";
import { upsertOfferFromApi, type ApiJob } from "./offerIngestion.js";
import process from "process";

export async function getJobs() {
    await apiDelay();

    const apiKey = process.env.API_KEY;
    if (!apiKey) {
        throw new Error("API_KEY is missing");
    }

    const response = await fetch("https://epi-api.welovedevs.com/v1?page=0&size=10", {
        method: "GET",
        headers: {
            "X-API-Key": apiKey,
        },
    });

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    const payload = await response.json();
    const jobs: ApiJob[] = Array.isArray(payload?.values) ? payload.values : [];

    for (const job of jobs) {
        await upsertOfferFromApi(job);
    }

    return payload;
}