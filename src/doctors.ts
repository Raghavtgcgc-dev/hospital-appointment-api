import prisma from "./lib/prisma.js";

// CREATE - Add a doctor
export async function createDoctor(
    name: string,
    specialty: string,
    email: string
) {
    return await prisma.doctor.create({
        data: { name, specialty, email }
    });
}

// READ - Get all doctors
export async function getAllDoctors() {
    return await prisma.doctor.findMany();
}

// READ - Get doctor by ID
export async function getDoctorById(id: number) {
    return await prisma.doctor.findUnique({
        where: { id }
    });
}

// UPDATE - Update a doctor
export async function updateDoctor(
    id: number,
    name: string,
    specialty: string
) {
    return await prisma.doctor.update({
        where: { id },
        data: { name, specialty }
    });
}

// DELETE - Remove a doctor
export async function deleteDoctor(id: number) {
    return await prisma.doctor.delete({
        where: { id }
    });
}