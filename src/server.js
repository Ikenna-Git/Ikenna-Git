const express = require('express');
const contactsRouter = require('./routes/contacts');
const companiesRouter = require('./routes/companies');
const dealsRouter = require('./routes/deals');
const activitiesRouter = require('./routes/activities');
const { teams, summary } = require('./data/store');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());

app.get('/', (_req, res) => {
  res.json({
    name: 'Dreamport CRM',
    description: 'Lightweight CRM surface that mirrors Dreamport account workflows',
    endpoints: [
      '/api/summary',
      '/api/teams',
      '/api/companies',
      '/api/contacts',
      '/api/deals',
      '/api/deals/pipeline/stages',
      '/api/activities'
    ]
  });
});

app.get('/api/summary', (_req, res) => {
  res.json(summary());
});

app.get('/api/teams', (_req, res) => {
  res.json(teams);
});

app.use('/api/contacts', contactsRouter);
app.use('/api/companies', companiesRouter);
app.use('/api/deals', dealsRouter);
app.use('/api/activities', activitiesRouter);

app.use((req, res) => {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.originalUrl}` });
});

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Dreamport CRM API running on http://localhost:${PORT}`);
});

module.exports = app;
