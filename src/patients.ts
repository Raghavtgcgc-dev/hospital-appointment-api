import prisma from "./lib/prisma.js";

export async function createPatient(name: string, email: string, phone?: string) {
  return prisma.patient.create({ data: { name, email, phone: phone ?? null } });
}

export async function getPatient(id: number) {
  return prisma.patient.findUnique({ where: { id } });
}

export async function searchPatients(query: string) {
  return prisma.patient.findMany({
    where: { OR: [
      { name: { contains: query, mode: "insensitive" } },
      { email: { contains: query, mode: "insensitive" } },
    ] },
    orderBy: { id: "asc" },
  });
}

export async function updatePatientPhone(id: number, phone: string) {
  return prisma.patient.update({ where: { id }, data: { phone } });
}

export async function deletePatient(id: number) {
  return prisma.patient.delete({ where: { id } });
}

// Retain existing Express API functions.
export async function getAllPatients() {
  return prisma.patient.findMany();
}
export async function getPatientById(id: number) {
  return getPatient(id);
}
export async function updatePatient(id: number, name: string, phone: string) {
  return prisma.patient.update({ where: { id }, data: { name, phone } });
}
