import prisma from "./lib/prisma.js";

// CREATE - Add a patient
export async function createPatient(
    name: string,
    email: string,
    phone?: string
) {
    return await prisma.patient.create({
        data: {
            name,
            email,
            phone: phone ?? null
        }
    });
}

// READ - Get all patients
export async function getAllPatients() {
    return await prisma.patient.findMany();
}

// READ - Get patient by ID
export async function getPatientById(id: number) {
    return await prisma.patient.findUnique({
        where: { id }
    });
}

// UPDATE - Update a patient
export async function updatePatient(
    id: number,
    name: string,
    phone: string
) {
    return await prisma.patient.update({
        where: { id },
        data: { name, phone }
    });
}

// DELETE - Remove a patient
export async function deletePatient(id: number) {
    return await prisma.patient.delete({
        where: { id }
    });
}