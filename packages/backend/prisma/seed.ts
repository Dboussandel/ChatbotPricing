import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const responses = [
    { keywords: ['price', 'cost', 'pricing'], response: 'Our pricing starts at $9.99/month' },
    { keywords: ['hello', 'hi', 'hey'], response: 'Hello! How can I assist you today?' },
    { keywords: ['help', 'support'], response: 'I\'m here to help. What can I do for you?' },
    { keywords: ['features', 'services'], response: 'We offer various features including cloud storage, real-time sync, and 24/7 support' },
  ];

  for (const res of responses) {
    await prisma.keywordResponse.create({
      data: {
        keywords: JSON.stringify(res.keywords),
        response: res.response,
      },
    });
  }

  console.log('Seeded keyword responses');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });