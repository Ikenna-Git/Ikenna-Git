const express = require('express');
const { deals, pipelines, createRecord, findById, updateRecord, deleteRecord } = require('../data/store');
const { applyFilters } = require('../utils/filters');

const router = express.Router();

router.get('/', (req, res) => {
  const filtered = applyFilters(deals, {
    stage: req.query.stage,
    owner: req.query.owner,
    companyId: req.query.companyId
  });
  res.json(filtered);
});

router.post('/', (req, res) => {
  const { name, companyId, value, currency = 'USD', stage = 'prospect', probability = 0.3, owner, expectedCloseDate } = req.body;
  if (!name || !companyId) return res.status(400).json({ error: 'name and companyId are required' });
  const record = createRecord(deals, { name, companyId, value, currency, stage, probability, owner, expectedCloseDate });
  res.status(201).json(record);
});

router.get('/pipeline/stages', (_req, res) => {
  res.json(pipelines);
});

router.get('/:id', (req, res) => {
  const deal = findById(deals, req.params.id);
  if (!deal) return res.status(404).json({ error: 'Deal not found' });
  res.json(deal);
});

router.put('/:id', (req, res) => {
  const updated = updateRecord(deals, req.params.id, req.body);
  if (!updated) return res.status(404).json({ error: 'Deal not found' });
  res.json(updated);
});

router.delete('/:id', (req, res) => {
  const removed = deleteRecord(deals, req.params.id);
  if (!removed) return res.status(404).json({ error: 'Deal not found' });
  res.status(204).send();
});

module.exports = router;
