import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("Password123!", 10);

  const admin = await prisma.user.upsert({
    where: { email: "admin@bdu.edu.et" },
    update: {},
    create: {
      fullName: "Selamawit Bekele",
      email: "admin@bdu.edu.et",
      passwordHash,
      role: "ADMIN",
      department: "ICT Directorate",
    },
  });

  const assetOfficer = await prisma.user.upsert({
    where: { email: "assets@bdu.edu.et" },
    update: {},
    create: {
      fullName: "Yohannes Tesfaye",
      email: "assets@bdu.edu.et",
      passwordHash,
      role: "ASSET_OFFICER",
      department: "Property Administration",
    },
  });

  const financeOfficer = await prisma.user.upsert({
    where: { email: "finance@bdu.edu.et" },
    update: {},
    create: {
      fullName: "Meron Girma",
      email: "finance@bdu.edu.et",
      passwordHash,
      role: "FINANCE_OFFICER",
      department: "Finance Directorate",
    },
  });

  const departments = await Promise.all(
    [
      { name: "Faculty of Business & Economics", code: "FBE" },
      { name: "Institute of Technology", code: "IOT" },
      { name: "College of Medicine & Health Sciences", code: "CMHS" },
      { name: "ICT Directorate", code: "ICT" },
      { name: "Property Administration", code: "PROP" },
    ].map((d) => prisma.department.upsert({ where: { code: d.code }, update: {}, create: d }))
  );

  const categories = await Promise.all(
    [
      { name: "ICT Equipment", usefulLifeYears: 4, depreciationRate: 25 },
      { name: "Office Furniture", usefulLifeYears: 8, depreciationRate: 12.5 },
      { name: "Laboratory Equipment", usefulLifeYears: 6, depreciationRate: 16.7 },
      { name: "Vehicles", usefulLifeYears: 7, depreciationRate: 14.3 },
    ].map((c) => prisma.assetCategory.upsert({ where: { name: c.name }, update: {}, create: c }))
  );

  const assetSeed = [
    { name: "Dell OptiPlex Desktop", category: 0, department: 3, location: "ICT Lab 1", value: 45000, status: "IN_USE" as const },
    { name: "HP LaserJet Printer", category: 0, department: 3, location: "Registrar Office", value: 18000, status: "IN_USE" as const },
    { name: "Executive Office Desk", category: 1, department: 0, location: "Dean's Office", value: 12000, status: "IN_USE" as const },
    { name: "Microscope Set", category: 2, department: 2, location: "Anatomy Lab", value: 220000, status: "UNDER_MAINTENANCE" as const },
    { name: "Toyota Land Cruiser", category: 3, department: 4, location: "Main Campus Garage", value: 3200000, status: "IN_USE" as const },
    { name: "Projector — Epson EB-X05", category: 0, department: 1, location: "Lecture Hall 3", value: 26000, status: "IN_STORE" as const },
  ];

  for (let i = 0; i < assetSeed.length; i++) {
    const a = assetSeed[i];
    const tagNumber = `BDU/AST/2026/${String(i + 1).padStart(4, "0")}`;
    await prisma.asset.upsert({
      where: { tagNumber },
      update: {},
      create: {
        tagNumber,
        name: a.name,
        categoryId: categories[a.category].id,
        departmentId: departments[a.department].id,
        location: a.location,
        acquisitionDate: new Date(2024, i % 12, 10),
        acquisitionValue: a.value,
        currentValue: Math.round(a.value * 0.8),
        status: a.status,
        condition: "GOOD",
        createdById: assetOfficer.id,
      },
    });
  }

  const sources = await Promise.all(
    [
      { name: "Extension Program Tuition", category: "TUITION_EXTENSION" as const },
      { name: "Guest House Rental", category: "RENTAL" as const },
      { name: "Engineering Consultancy", category: "CONSULTANCY" as const },
      { name: "Short-term Training", category: "TRAINING" as const },
      { name: "Cafeteria Services", category: "CAFETERIA_SERVICES" as const },
    ].map((s) => prisma.incomeSource.upsert({ where: { name: s.name }, update: {}, create: s }))
  );

  const incomeSeed = [
    { source: 0, department: "Faculty of Business & Economics", amount: 520000, ref: "FIN-2026-0001" },
    { source: 1, department: "Property Administration", amount: 85000, ref: "FIN-2026-0002" },
    { source: 2, department: "Institute of Technology", amount: 310000, ref: "FIN-2026-0003" },
    { source: 3, department: "ICT Directorate", amount: 145000, ref: "FIN-2026-0004" },
    { source: 4, department: "Property Administration", amount: 62000, ref: "FIN-2026-0005" },
  ];

  for (let i = 0; i < incomeSeed.length; i++) {
    const r = incomeSeed[i];
    await prisma.incomeRecord.upsert({
      where: { referenceNo: r.ref },
      update: {},
      create: {
        sourceId: sources[r.source].id,
        department: r.department,
        amount: r.amount,
        receivedDate: new Date(2026, i, 15),
        referenceNo: r.ref,
        recordedById: financeOfficer.id,
      },
    });
  }

  console.log("Seed complete. Demo accounts (password: Password123!):");
  console.log(`  Admin:            ${admin.email}`);
  console.log(`  Asset officer:    ${assetOfficer.email}`);
  console.log(`  Finance officer:  ${financeOfficer.email}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
