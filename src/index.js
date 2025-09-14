// src/index.js
const express = require('express');
const cors = require('cors');
require('dotenv').config();
const prisma = require('./lib/prisma'); // <-- IMPORT AJOUTÉ ICI

// Import des routes
const schoolRoutes = require('./routes/schools'); // <-- DÉCOMMENTÉ

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/schools', schoolRoutes); // <-- DÉCOMMENTÉ et PLACÉ AU BON ENDROIT

// Route de test simple
app.get('/', (req, res) => {
  res.json({ message: '🚀 API Projet Orientation est en ligne !' });
});

// Une route de test avec Prisma pour vérifier la connexion à la BDD
app.get('/api/test-db', async (req, res) => {
  try {
    // Tentative de connexion à la base de données
    await prisma.$queryRaw`SELECT 1`;
    res.json({ 
      message: '✅ Connexion à la base de données réussie!',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('❌ Erreur de connexion à la base de données:', error);
    res.status(500).json({ 
      error: 'Échec de la connexion à la base de données',
      details: error.message 
    });
  }
});

// Démarrage du serveur
app.listen(port, () => {
  console.log(`\n---\n🚀 Serveur démarré sur http://localhost:${port}`);
  console.log(`📊 Endpoint de test: http://localhost:${port}/api/test-db`);
  console.log(`🏫 Endpoint écoles: http://localhost:${port}/api/schools`);
  console.log(`---\n`);
});