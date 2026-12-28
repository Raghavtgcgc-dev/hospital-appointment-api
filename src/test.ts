import prisma from "./lib/prisma.js";
import { createPatient, getPatient, searchPatients, updatePatientPhone, deletePatient } from "./patients.js";
import { createDoctor, getDoctor, listDoctorsBySpecialty, deleteDoctor } from "./doctors.js";
import { bookAppointment, getAppointmentFull, getDoctorUpcomingAppointments, setAppointmentStatus, cancelAllPatientAppointments, deleteAppointment } from "./appointments.js";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(`FAILED: ${message}`);
}

async function main(): Promise<void> {
  const unique = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const patient = await createPatient("Assignment Test Patient", `test-patient-${unique}@example.com`, "9000000000");
  const doctor = await createDoctor("Dr. Assignment Test", "Cardiology", `test-doctor-${unique}@example.com`);
  console.log("PASS createPatient / createDoctor", patient.id, doctor.id);

  // Always clean up only records created by this test, even if an assertion fails.
  try {
    const fetchedPatient = await getPatient(patient.id);
    assert(fetchedPatient?.id === patient.id, "getPatient");
    console.log("PASS getPatient", fetchedPatient.id);

    const matches = await searchPatients("Assignment Test Patient");
    assert(matches.some((p) => p.id === patient.id), "searchPatients");
    console.log("PASS searchPatients", matches.length);

    const updated = await updatePatientPhone(patient.id, "9111111111");
    assert(updated.phone === "9111111111", "updatePatientPhone");
    console.log("PASS updatePatientPhone", updated.phone);

    const fetchedDoctor = await getDoctor(doctor.id);
    assert(fetchedDoctor?.id === doctor.id, "getDoctor");
    console.log("PASS getDoctor", fetchedDoctor.id);

    const bySpecialty = await listDoctorsBySpecialty("cardiology");
    assert(bySpecialty.some((d) => d.id === doctor.id), "listDoctorsBySpecialty");
    console.log("PASS listDoctorsBySpecialty", bySpecialty.length);

    const date = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000);
    const appointment = await bookAppointment(patient.id, doctor.id, date, "Assignment CRUD test");
    assert(appointment.patient.id === patient.id && appointment.doctor.id === doctor.id, "bookAppointment connect/include");
    console.log("PASS bookAppointment (connect + include)", appointment.id);

    const full = await getAppointmentFull(appointment.id);
    assert(full?.patient.id === patient.id && full?.doctor.id === doctor.id, "getAppointmentFull");
    console.log("PASS getAppointmentFull", full.id);

    const upcoming = await getDoctorUpcomingAppointments(doctor.id);
    assert(upcoming.some((a) => a.id === appointment.id), "getDoctorUpcomingAppointments");
    console.log("PASS getDoctorUpcomingAppointments", upcoming.length);

    const completed = await setAppointmentStatus(appointment.id, "completed");
    assert(completed.status === "completed", "setAppointmentStatus");
    console.log("PASS setAppointmentStatus", completed.status);

    const second = await bookAppointment(patient.id, doctor.id, new Date(date.getTime() + 60_000), "Cancel all test");
    const cancellation = await cancelAllPatientAppointments(patient.id);
    assert(cancellation.count >= 1, "cancelAllPatientAppointments");
    const cancelled = await getAppointmentFull(second.id);
    assert(cancelled?.status === "cancelled", "appointment was cancelled");
    console.log("PASS cancelAllPatientAppointments", cancellation.count);

    await deleteAppointment(appointment.id);
    assert((await getAppointmentFull(appointment.id)) === null, "deleteAppointment");
    console.log("PASS deleteAppointment", appointment.id);

    console.log("All required CRUD functions passed.");
  } finally {
    // Patient's cascade deletes any remaining test appointments.
    await deletePatient(patient.id);
    console.log("PASS deletePatient", patient.id);
    await deleteDoctor(doctor.id);
    console.log("PASS deleteDoctor", doctor.id);
  }
}

main()
  .catch((error: unknown) => { console.error("Test failed:", error); process.exitCode = 1; })
  .finally(async () => { await prisma.$disconnect(); });
