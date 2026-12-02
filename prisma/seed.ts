import "dotenv/config";
import { prisma } from "../src/lib/db";

const projects = [
  {
    id: 1,
    title: "Mowing & Edging",
    category: "maintenance",
    imageUrl: "/assets/work/mowing-edging.jpg",
  },
  {
    id: 2,
    title: "Garden Maintenance – Thornlie",
    category: "maintenance",
    imageUrl: "/assets/work/garden-maintenance-thornlie.jpg",
  },
  {
    id: 3,
    title: "Whipper Snipping & Weeding",
    category: "cleanups",
    imageUrl: "/assets/work/whipper-snipping-weeds.jpg",
  },
  {
    id: 4,
    title: "Tree Lopping – Leeming",
    category: "cleanups",
    imageUrl: "/assets/work/tree-lopping-leeming.jpg",
  },
  {
    id: 5,
    title: "Complete Garden Set-up – Armadale",
    category: "makeovers",
    imageUrl: "/assets/work/garden-setup-armadale.jpg",
  },
  {
    id: 6,
    title: "Native Garden – Maddington",
    category: "makeovers",
    imageUrl: "/assets/work/native-garden-maddington.jpg",
  },
  {
    id: 7,
    title: "End-of-Lease Tidy-up",
    category: "cleanups",
    imageUrl: "/assets/work/end-of-lease-clean.jpg",
  },
  {
    id: 8,
    title: "Footpath Hedging Clearance",
    category: "maintenance",
    imageUrl: "/assets/work/footpath-hedging.jpg",
  },
  {
    id: 9,
    title: "Pressure Cleaning – Stone Paving",
    category: "cleanups",
    imageUrl: "/assets/work/pressure-cleaning.jpg",
  },
  {
    id: 10,
    title: "Trimming & Pruning",
    category: "maintenance",
    imageUrl: "/assets/work/trimming-pruning.jpg",
  },
  {
    id: 11,
    title: "Courtyard Garden Refresh",
    category: "makeovers",
    imageUrl: "/assets/work/courtyard-garden-mulch.jpg",
  },
  {
    id: 12,
    title: "Side Passage Clearance",
    category: "cleanups",
    imageUrl: "/assets/work/side-passage-clearance.jpg",
  },
];

async function main() {
  const base = new Date("2026-12-01T12:00:00Z").getTime();

  for (const [index, project] of projects.entries()) {
    const createdAt = new Date(base - index * 60_000);

    await prisma.portfolioItem.upsert({
      where: { id: project.id },
      update: {
        title: project.title,
        category: project.category,
        imageUrl: project.imageUrl,
        createdAt,
      },
      create: {
        ...project,
        createdAt,
      },
    });
  }

  console.log(`Seeded ${projects.length} portfolio items.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
