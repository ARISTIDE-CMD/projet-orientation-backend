// src/controllers/schoolController.js
const prisma = require('../lib/prisma');

// GET /api/schools - Récupère toutes les écoles
const getAllSchools = async (req, res) => {
  try {
    const schools = await prisma.schoolProfile.findMany({
      include: {
        programs: true, // Inclut les programmes de chaque école
        user: { // Inclut les infos basiques de l'utilisateur propriétaire
          select: {
            email: true,
            name: true
          }
        }
      }
    });
    res.json(schools);
  } catch (error) {
    console.error('Erreur lors de la récupération des écoles:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// GET /api/schools/:id - Récupère une école par son ID
const getSchoolById = async (req, res) => {
  try {
    const { id } = req.params;
    const school = await prisma.schoolProfile.findUnique({
      where: { id },
      include: {
        programs: true,
        user: {
          select: {
            email: true,
            name: true
          }
        }
      }
    });

    if (!school) {
      return res.status(404).json({ error: 'École non trouvée' });
    }

    res.json(school);
  } catch (error) {
    console.error('Erreur lors de la récupération de l\'école:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// POST /api/schools - Crée une nouvelle école (pour plus tard)
const createSchool = async (req, res) => {
  // À implémenter après avoir fait l'authentification
  res.status(501).json({ message: 'À implémenter' });
};

module.exports = {
  getAllSchools,
  getSchoolById,
  createSchool
};