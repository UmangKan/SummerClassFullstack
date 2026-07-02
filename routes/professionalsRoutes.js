const express = require('express');
const router = express.Router();

// import professionals data
const professionals = require('../data/professionals');
const Professional = require('../models/Professional');


router.get('/', async (req, res) => {
  const professionals = await Professional.find();
  res.json(professionals);
});


router.get('/:id', async (req, res) => {
  const professionalId = parseInt(req.params.id);
  const professional = professionals.find(p => p.id === professionalId);

  if (!professional) {
    return res.status(404).json({ error: 'Professional not found' });
  }

  res.json(professional);
});

router.post('/', async (req, res) => {
  if (!req.body.name || !req.body.category) {
    return res.status(400).json({ error: 'Name and category are required' });
  }

  const newProfessional = {
    id: professionals.length + 1,
    name: req.body.name,
    category: req.body.category,
    tags: req.body.tags || [],
    isActive: req.body.isActive !== undefined ? req.body.isActive : true,
  };

  const professional = await Professional.create(newProfessional);
  res.status(201).json(professional);
});

router.put('/:id', (req, res) => {
  const professionalId = parseInt(req.params.id);
  const professional = professionals.find(p => p.id === professionalId);

  if (!professional) {
    return res.status(404).json({ error: 'Professional not found' });
  }

  if (req.body.name) {
    professional.name = req.body.name;
  }
  if (req.body.category) {
    professional.category = req.body.category;
  }

  res.json(professional);
});

router.delete('/api/professionals/:id', (req, res) => {
  const professionalId = parseInt(req.params.id);
  const index = professionals.findIndex(p => p.id === professionalId);

  if (index === -1) {
    return res.status(404).json({ error: 'Professional not found' });
  }

  professionals.splice(index, 1);
  res.status(204).send();
});

module.exports = router;