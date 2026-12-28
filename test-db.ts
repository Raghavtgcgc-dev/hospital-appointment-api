import prisma from "./src/lib/prisma.js";

async function main() {
    try {
        await prisma.$connect();

        console.log("Database connected successfully!");

        const patients = await prisma.patient.findMany();

        console.log("Patients:", patients);

    } catch (error) {
        console.error("Database connection failed:", error);
        process.exitCode = 1;

    } finally {
        await prisma.$disconnect();
    }
}

main();