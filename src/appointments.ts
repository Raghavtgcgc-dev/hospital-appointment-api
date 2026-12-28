import prisma from "./lib/prisma.js";

export type AppointmentStatus = "scheduled" | "completed" | "cancelled";

export async function bookAppointment(patientId: number, doctorId: number, appointmentDate: Date, notes?: string) {
  return prisma.appointment.create({
    data: {
      patient: { connect: { id: patientId } },
      doctor: { connect: { id: doctorId } },
      appointmentDate,
      notes: notes ?? null,
    },
    include: { patient: true, doctor: true },
  });
}

export async function getAppointmentFull(id: number) {
  return prisma.appointment.findUnique({
    where: { id }, include: { patient: true, doctor: true },
  });
}

export async function getDoctorUpcomingAppointments(doctorId: number) {
  return prisma.appointment.findMany({
    where: { doctorId, status: "scheduled", appointmentDate: { gte: new Date() } },
    include: { patient: true, doctor: true },
    orderBy: { appointmentDate: "asc" },
  });
}

export async function setAppointmentStatus(id: number, status: AppointmentStatus) {
  return prisma.appointment.update({ where: { id }, data: { status } });
}

export async function cancelAllPatientAppointments(patientId: number) {
  return prisma.appointment.updateMany({
    where: { patientId, status: "scheduled" },
    data: { status: "cancelled" },
  });
}

export async function deleteAppointment(id: number) {
  return prisma.appointment.delete({ where: { id } });
}

// Retain existing Express API functions.
export async function createAppointment(patientId: number, doctorId: number, appointmentDate: Date, notes?: string) {
  return bookAppointment(patientId, doctorId, appointmentDate, notes);
}
export async function getAllAppointments() {
  return prisma.appointment.findMany({ include: { patient: true, doctor: true } });
}
export async function getAppointmentById(id: number) {
  return getAppointmentFull(id);
}
export async function updateAppointment(id: number, status: string) {
  if (status !== "scheduled" && status !== "completed" && status !== "cancelled") {
    throw new Error("Invalid appointment status");
  }
  return setAppointmentStatus(id, status);
}
