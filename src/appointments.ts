import prisma from "./lib/prisma.js";

// CREATE - Book an appointment
export async function createAppointment(
    patient_id: number,
    doctor_id: number,
    appointment_date: Date,
    notes?: string
) {
    return await prisma.appointment.create({
        data: {
            patientId: patient_id,
            doctorId: doctor_id,
            appointmentDate: appointment_date,
            notes: notes ?? null,
            status: "scheduled"
        }
    });
}

// READ - Get all appointments
export async function getAllAppointments() {
    return await prisma.appointment.findMany({
        include: {
            patient: true,
            doctor: true
        }
    });
}

// READ - Get appointment by ID
export async function getAppointmentById(id: number) {
    return await prisma.appointment.findUnique({
        where: { id },
        include: {
            patient: true,
            doctor: true
        }
    });
}

// UPDATE - Update appointment status
export async function updateAppointment(
    id: number,
    status: string
) {
    return await prisma.appointment.update({
        where: { id },
        data: { status }
    });
}

// DELETE - Remove an appointment
export async function deleteAppointment(id: number) {
    return await prisma.appointment.delete({
        where: { id }
    });
}