import { apiDelay } from "../utils/delay";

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

    const jobs = await response.json();
    return jobs;
}