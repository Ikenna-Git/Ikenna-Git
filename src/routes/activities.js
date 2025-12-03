const express = require('express');
const { activities, createRecord, findById, updateRecord, deleteRecord } = require('../data/store');
const { applyFilters } = require('../utils/filters');

const router = express.Router();

router.get('/', (req, res) => {
  const filtered = applyFilters(activities, {
    owner: req.query.owner,
    status: req.query.status,
    companyId: req.query.companyId,
    contactId: req.query.contactId
  });
  res.json(filtered);
});

router.post('/', (req, res) => {
  const { type, subject, contactId, companyId, owner, status = 'scheduled', dueDate } = req.body;
  if (!type || !subject) return res.status(400).json({ error: 'type and subject are required' });
  const record = createRecord(activities, { type, subject, contactId, companyId, owner, status, dueDate });
  res.status(201).json(record);
});

router.get('/:id', (req, res) => {
  const activity = findById(activities, req.params.id);
  if (!activity) return res.status(404).json({ error: 'Activity not found' });
  res.json(activity);
});

router.put('/:id', (req, res) => {
  const updated = updateRecord(activities, req.params.id, req.body);
  if (!updated) return res.status(404).json({ error: 'Activity not found' });
  res.json(updated);
});

router.delete('/:id', (req, res) => {
  const removed = deleteRecord(activities, req.params.id);
  if (!removed) return res.status(404).json({ error: 'Activity not found' });
  res.status(204).send();
});

module.exports = router;
