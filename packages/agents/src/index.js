export async function startAgents({ manifest, dryRun }) {
    console.log("Eliza agents", dryRun ? "(dry)" : "(live)", { name: manifest?.name ?? "unnamed" });
}
