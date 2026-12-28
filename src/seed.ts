import prisma from "./lib/prisma.js";

async function main(): Promise<void> {
  // Stable, repeatable seed data: no duplicates when the seed is run twice.
  const doctor = await prisma.doctor.upsert({
    where: { email: "priya.seed@example.com" },
    update: { name: "Dr. Priya", specialty: "Cardiology" },
    create: { name: "Dr. Priya", specialty: "Cardiology", email: "priya.seed@example.com" },
  });
  const secondDoctor = await prisma.doctor.upsert({
    where: { email: "kavin.seed@example.com" },
    update: { name: "Dr. Kavin", specialty: "Dermatology" },
    create: { name: "Dr. Kavin", specialty: "Dermatology", email: "kavin.seed@example.com" },
  });
  const patient = await prisma.patient.upsert({
    where: { email: "arjun.seed@example.com" },
    update: { name: "Arjun Kumar", phone: "9876543210" },
    create: { name: "Arjun Kumar", email: "arjun.seed@example.com", phone: "9876543210" },
  });
  const secondPatient = await prisma.patient.upsert({
    where: { email: "meera.seed@example.com" },
    update: { name: "Meera Shah", phone: "9876543211" },
    create: { name: "Meera Shah", email: "meera.seed@example.com", phone: "9876543211" },
  });

  const appointmentDate = new Date("2027-02-15T10:00:00+05:30");
  const existing = await prisma.appointment.findFirst({
    where: { patientId: patient.id, doctorId: doctor.id, appointmentDate },
  });
  const appointment = existing ?? await prisma.appointment.create({
    data: {
      patient: { connect: { id: patient.id } },
      doctor: { connect: { id: doctor.id } },
      appointmentDate,
      notes: "Seeded cardiology consultation",
    },
  });
  console.log("Seed completed:", {
    doctors: [doctor.id, secondDoctor.id],
    patients: [patient.id, secondPatient.id],
    appointment: appointment.id,
  });
}

main()
  .catch((error: unknown) => { console.error("Seed failed:", error); process.exitCode = 1; })
  .finally(async () => { await prisma.$disconnect(); });
