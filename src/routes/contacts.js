const express = require('express');
const { contacts, findById, createRecord, updateRecord, deleteRecord } = require('../data/store');
const { applyFilters } = require('../utils/filters');

const router = express.Router();

router.get('/', (req, res) => {
  const filtered = applyFilters(contacts, {
    owner: req.query.owner,
    companyId: req.query.companyId,
    touchpoint: req.query.touchpoint
  });
  res.json(filtered);
});

router.post('/', (req, res) => {
  const { companyId, firstName, lastName, email, phone, role, owner, touchpoint } = req.body;
  if (!companyId || !firstName || !lastName || !email) {
    return res.status(400).json({ error: 'companyId, firstName, lastName, and email are required' });
  }
  const record = createRecord(contacts, {
    companyId,
    firstName,
    lastName,
    email,
    phone,
    role,
    owner,
    touchpoint,
    lastContactedAt: null
  });
  res.status(201).json(record);
});

router.get('/:id', (req, res) => {
  const contact = findById(contacts, req.params.id);
  if (!contact) return res.status(404).json({ error: 'Contact not found' });
  res.json(contact);
});

router.put('/:id', (req, res) => {
  const updated = updateRecord(contacts, req.params.id, req.body);
  if (!updated) return res.status(404).json({ error: 'Contact not found' });
  res.json(updated);
});

router.delete('/:id', (req, res) => {
  const removed = deleteRecord(contacts, req.params.id);
  if (!removed) return res.status(404).json({ error: 'Contact not found' });
  res.status(204).send();
});

module.exports = router;
