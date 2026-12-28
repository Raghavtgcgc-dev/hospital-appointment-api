
import express from "express";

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

const app = express();
const PORT = 3000;

app.use(express.json());

// HOME ROUTE

app.get("/", (req, res) => {
    res.json({
        message: "Hospital Appointment API is running!"
    });
});

// ===============================
// PATIENT ROUTES
// ===============================

// GET ALL PATIENTS
app.get("/patients", async (req, res) => {
    try {
        const patients = await getAllPatients();
        res.json(patients);
    } catch (error) {
        res.status(500).json({
            error: "Failed to fetch patients"
        });
    }
});

// GET PATIENT BY ID
app.get("/patients/:id", async (req, res) => {
    try {
        const patient = await getPatientById(
            Number(req.params.id)
        );

        if (!patient) {
            res.status(404).json({
                error: "Patient not found"
            });
            return;
        }

        res.json(patient);

    } catch (error) {
        res.status(500).json({
            error: "Failed to fetch patient"
        });
    }
});

// CREATE PATIENT
app.post("/patients", async (req, res) => {
    try {
        const { name, email, phone } = req.body;

        if (!name || !email) {
            res.status(400).json({
                error: "Name and email are required"
            });
            return;
        }

        const patient = await createPatient(
            name, email, phone
        );

        res.status(201).json(patient);

    } catch (error) {
        res.status(500).json({
            error: "Failed to create patient"
        });
    }
});

// UPDATE PATIENT
app.put("/patients/:id", async (req, res) => {
    try {
        const { name, phone } = req.body;

        const patient = await updatePatient(
            Number(req.params.id),
            name,
            phone
        );

        res.json(patient);

    } catch (error) {
        res.status(500).json({
            error: "Failed to update patient"
        });
    }
});

// DELETE PATIENT
app.delete("/patients/:id", async (req, res) => {
    try {
        await deletePatient(Number(req.params.id));

        res.json({
            message: "Patient deleted successfully!"
        });

    } catch (error) {
        res.status(500).json({
            error: "Failed to delete patient"
        });
    }
});

// ===============================
// DOCTOR ROUTES
// ===============================

// GET ALL DOCTORS
app.get("/doctors", async (req, res) => {
    try {
        const doctors = await getAllDoctors();
        res.json(doctors);

    } catch (error) {
        res.status(500).json({
            error: "Failed to fetch doctors"
        });
    }
});

// GET DOCTOR BY ID
app.get("/doctors/:id", async (req, res) => {
    try {
        const doctor = await getDoctorById(
            Number(req.params.id)
        );

        if (!doctor) {
            res.status(404).json({
                error: "Doctor not found"
            });
            return;
        }

        res.json(doctor);

    } catch (error) {
        res.status(500).json({
            error: "Failed to fetch doctor"
        });
    }
});

// CREATE DOCTOR
app.post("/doctors", async (req, res) => {
    try {
        const { name, specialty, email } = req.body;

        if (!name || !specialty || !email) {
            res.status(400).json({
                error: "Name, specialty and email are required"
            });
            return;
        }

        const doctor = await createDoctor(
            name,
            specialty,
            email
        );

        res.status(201).json(doctor);

    } catch (error) {
        res.status(500).json({
            error: "Failed to create doctor"
        });
    }
});

// UPDATE DOCTOR
app.put("/doctors/:id", async (req, res) => {
    try {
        const { name, specialty } = req.body;

        const doctor = await updateDoctor(
            Number(req.params.id),
            name,
            specialty
        );

        res.json(doctor);

    } catch (error) {
        res.status(500).json({
            error: "Failed to update doctor"
        });
    }
});

// DELETE DOCTOR
app.delete("/doctors/:id", async (req, res) => {
    try {
        await deleteDoctor(Number(req.params.id));

        res.json({
            message: "Doctor deleted successfully!"
        });

    } catch (error) {
        res.status(500).json({
            error: "Failed to delete doctor"
        });
    }
});

// ===============================
// APPOINTMENT ROUTES
// ===============================

// GET ALL APPOINTMENTS
app.get("/appointments", async (req, res) => {
    try {
        const appointments = await getAllAppointments();

        res.json(appointments);

    } catch (error) {
        res.status(500).json({
            error: "Failed to fetch appointments"
        });
    }
});

// GET APPOINTMENT BY ID
app.get("/appointments/:id", async (req, res) => {
    try {
        const appointment = await getAppointmentById(
            Number(req.params.id)
        );

        if (!appointment) {
            res.status(404).json({
                error: "Appointment not found"
            });
            return;
        }

        res.json(appointment);

    } catch (error) {
        res.status(500).json({
            error: "Failed to fetch appointment"
        });
    }
});

// CREATE APPOINTMENT
app.post("/appointments", async (req, res) => {
    try {
        const {
            patient_id,
            doctor_id,
            appointment_date,
            notes
        } = req.body;

        if (!patient_id || !doctor_id || !appointment_date) {
            res.status(400).json({
                error: "Patient ID, doctor ID and date are required"
            });
            return;
        }

        const date = new Date(appointment_date);

        if (Number.isNaN(date.getTime())) {
            res.status(400).json({
                error: "Invalid appointment date"
            });
            return;
        }

        const appointment = await createAppointment(
            Number(patient_id),
            Number(doctor_id),
            date,
            notes
        );

        res.status(201).json(appointment);

    } catch (error) {
        res.status(500).json({
            error: "Failed to create appointment"
        });
    }
});

// UPDATE APPOINTMENT
app.put("/appointments/:id", async (req, res) => {
    try {
        const { status } = req.body;

        const allowedStatuses = [
            "scheduled",
            "completed",
            "cancelled"
        ];

        if (!allowedStatuses.includes(status)) {
            res.status(400).json({
                error: "Invalid appointment status"
            });
            return;
        }

        const appointment = await updateAppointment(
            Number(req.params.id),
            status
        );

        res.json(appointment);

    } catch (error) {
        res.status(500).json({
            error: "Failed to update appointment"
        });
    }
});

// DELETE APPOINTMENT
app.delete("/appointments/:id", async (req, res) => {
    try {
        await deleteAppointment(Number(req.params.id));

        res.json({
            message: "Appointment deleted successfully!"
        });

    } catch (error) {
        res.status(500).json({
            error: "Failed to delete appointment"
        });
    }
});

// START SERVER

app.listen(PORT, "127.0.0.1", () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
