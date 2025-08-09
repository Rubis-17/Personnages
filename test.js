// GET /characters ==> Get all characters
// POST /characters ==> Create a new character
// GET /characters/:id ==> Get a character by ID
// PUT /characters/:id ==> Update a character by ID
// DELETE /characters/:id ==> Delete a character by ID

const path = require('path');
const express = require('express');
const app = express();


// Ajouter cette ligne AVANT les routes API
app.use(express.static(path.join(__dirname, 'public')));

app.use(express.json());

let personnages = [];
let prochainId = 1;

// GET /characters - Récupérer tous les personnages
app.get('/characters', (req, res) => {
  res.json(personnages);
});

// POST /characters - Créer un nouveau personnage
app.post('/characters', (req, res) => {
  const personnage = { id: prochainId++, ...req.body };
  personnages.push(personnage);
  res.status(201).json(personnage);
});

// DELETE /characters/:id - Supprimer un personnage par ID
app.delete('/characters/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  console.log("Suppression demande ID:", id);

  const index = personnages.findIndex(p => p.id === id);
  if (index !== -1) {
    personnages.splice(index, 1);
    console.log("Personnage supprimé");
    res.sendStatus(204);
  } else {
    console.log("Personnage non trouvé");
    res.status(404).json({ message: 'Personnage non trouvé' });
  }
});


const PORT = 3000;
app.listen(PORT, () => console.log(`Serveur démarré sur le port ${PORT}`));


