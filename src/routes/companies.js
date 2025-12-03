const express = require('express');
const { companies, contacts, deals, findById, createRecord, updateRecord, deleteRecord } = require('../data/store');
const { applyFilters } = require('../utils/filters');

const router = express.Router();

router.get('/', (req, res) => {
  const filtered = applyFilters(companies, {
    owner: req.query.owner,
    industry: req.query.industry,
    region: req.query.region,
    health: req.query.health
  });
  res.json(filtered);
});

router.post('/', (req, res) => {
  const { name, industry, region, owner, health, tags } = req.body;
  if (!name) return res.status(400).json({ error: 'name is required' });
  const record = createRecord(companies, { name, industry, region, owner, health, tags: tags || [] });
  res.status(201).json(record);
});

router.get('/:id', (req, res) => {
  const company = findById(companies, req.params.id);
  if (!company) return res.status(404).json({ error: 'Company not found' });
  const relatedContacts = contacts.filter((contact) => contact.companyId === company.id);
  const relatedDeals = deals.filter((deal) => deal.companyId === company.id);
  res.json({ ...company, contacts: relatedContacts, deals: relatedDeals });
});

router.put('/:id', (req, res) => {
  const updated = updateRecord(companies, req.params.id, req.body);
  if (!updated) return res.status(404).json({ error: 'Company not found' });
  res.json(updated);
});

router.delete('/:id', (req, res) => {
  const removed = deleteRecord(companies, req.params.id);
  if (!removed) return res.status(404).json({ error: 'Company not found' });
  res.status(204).send();
});

module.exports = router;
