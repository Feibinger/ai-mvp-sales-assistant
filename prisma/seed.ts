import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱  Seeding database...");

  // 清理对话和打分记录（保留线索数据）
  await prisma.chatMessage.deleteMany();
  await prisma.chatSession.deleteMany();
  await prisma.scoringRecord.deleteMany();

  // 创建或更新模拟用户
  const user = await prisma.user.upsert({
    where: { email: "zhangmh@ai-mvp.com" },
    update: { name: "张明辉", role: "sales" },
    create: {
      name: "张明辉",
      email: "zhangmh@ai-mvp.com",
      role: "sales",
    },
  });
  console.log(`  ✅ User: ${user.name}`);

  // 不再预置模拟线索 —— 真实线索由全网巡航引擎从公开数据源实时抓取
  console.log("  ⏭️  线索数据由「触发全网巡航」从公开网页实时抓取");

  console.log("\n🎉  Seed completed successfully!");
}

main()
  .catch((e) => {
    console.error("❌  Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
