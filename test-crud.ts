import prisma from "./src/lib/prisma.js";

import {
    createPatient,
    getAllPatients,
    getPatientById,
    updatePatient,
    deletePatient
} from "./src/patients.js";

import {
    createDoctor,
    getAllDoctors,
    getDoctorById,
    updateDoctor,
    deleteDoctor
} from "./src/doctors.js";

import {
    createAppointment,
    getAllAppointments,
    getAppointmentById,
    updateAppointment,
    deleteAppointment
} from "./src/appointments.js";

async function main() {
    try {
        const timestamp = Date.now();

        // CREATE PATIENT
        const patient = await createPatient(
            "Arjun Kumar",
            `arjun${timestamp}@example.com`,
            "9876543210"
        );

        console.log("Created patient:", patient);

        // READ PATIENT
        console.log("All patients:", await getAllPatients());

        console.log(
            "Patient by ID:",
            await getPatientById(patient.id)
        );

        // UPDATE PATIENT
        console.log(
            "Updated patient:",
            await updatePatient(
                patient.id,
                "Arjun Kumar",
                "9876543211"
            )
        );

        // CREATE DOCTOR
        const doctor = await createDoctor(
            "Dr. Priya",
            "Cardiology",
            `priya${timestamp}@example.com`
        );

        console.log("Created doctor:", doctor);

        // READ DOCTOR
        console.log("All doctors:", await getAllDoctors());

        console.log(
            "Doctor by ID:",
            await getDoctorById(doctor.id)
        );

        // UPDATE DOCTOR
        console.log(
            "Updated doctor:",
            await updateDoctor(
                doctor.id,
                "Dr. Priya",
                "Cardiology"
            )
        );

        // CREATE APPOINTMENT
        const appointment = await createAppointment(
            patient.id,
            doctor.id,
            new Date("2027-01-10T10:00:00+05:30"),
            "General checkup"
        );

        console.log("Created appointment:", appointment);

        // READ APPOINTMENT
        console.log(
            "All appointments:",
            await getAllAppointments()
        );

        console.log(
            "Appointment by ID:",
            await getAppointmentById(appointment.id)
        );

        // UPDATE APPOINTMENT
        console.log(
            "Updated appointment:",
            await updateAppointment(
                appointment.id,
                "completed"
            )
        );

        // DELETE TEST APPOINTMENT
        await deleteAppointment(appointment.id);
        console.log("Appointment deleted successfully!");

        // DELETE TEST PATIENT
        await deletePatient(patient.id);
        console.log("Patient deleted successfully!");

        // DELETE TEST DOCTOR
        await deleteDoctor(doctor.id);
        console.log("Doctor deleted successfully!");

        console.log("CRUD test completed successfully!");

    } catch (error) {
        console.error("Error:", error);
        process.exitCode = 1;

    } finally {
        await prisma.$disconnect();
    }
}

main();