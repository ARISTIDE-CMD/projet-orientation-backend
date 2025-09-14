// prisma/seed.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Début du seeding...');

  // 1. Création d'un utilisateur "école"
  const schoolUser = await prisma.user.create({
    data: {
      email: 'ecole-test@example.com',
      password: 'password123', // À hasher plus tard !
      name: 'Admin École Test',
      role: 'SCHOOL_ADMIN'
    }
  });

  console.log('👤 Utilisateur école créé:', schoolUser.email);

  // 2. Création du profil de l'école
  const schoolProfile = await prisma.schoolProfile.create({
    data: {
      userId: schoolUser.id,
      name: 'Institut Supérieur de Technologie',
      description: 'Une école d excellence en informatique et technologies.',
      address: '123 Avenue de la Innovation, Paris'
    }
  });

  console.log('🏫 Profil école créé:', schoolProfile.name);

  // 3. Création de quelques programmes
  const programs = await prisma.program.createMany({
    data: [
      {
        schoolId: schoolProfile.id,
        name: 'Développement Web Fullstack',
        description: 'Formation complète en développement web frontend et backend.'
      },
      {
        schoolId: schoolProfile.id,
        name: 'Data Science',
        description: 'Maîtrisez l analyse des données et l intelligence artificielle.'
      }
    ]
  });

  console.log('📚 Programmes créés:', programs.count);

  console.log('✅ Seeding terminé avec succès !');
}

main()
  .catch((e) => {
    console.error('❌ Erreur lors du seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });