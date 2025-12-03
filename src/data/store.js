const { v4: uuid } = require('uuid');

const teams = [
  { id: 'growth', name: 'Growth Pod', lead: 'Amara Okafor' },
  { id: 'success', name: 'Customer Success', lead: 'Yemi Adeyemi' },
  { id: 'ops', name: 'Platform Ops', lead: 'Chika Obi' }
];

const companies = [
  {
    id: uuid(),
    name: 'Dreamport Labs',
    industry: 'Technology',
    region: 'EMEA',
    owner: 'Growth Pod',
    health: 'green',
    tags: ['strategic', 'cloud'],
    createdAt: new Date().toISOString()
  },
  {
    id: uuid(),
    name: 'Riverbend Finance',
    industry: 'Financial Services',
    region: 'North America',
    owner: 'Customer Success',
    health: 'amber',
    tags: ['fintech', 'priority'],
    createdAt: new Date().toISOString()
  }
];

const contacts = [
  {
    id: uuid(),
    companyId: companies[0].id,
    firstName: 'Tayo',
    lastName: 'Adebayo',
    email: 'tayo@dreamportlabs.io',
    phone: '+2348012345678',
    role: 'CTO',
    owner: 'Amara Okafor',
    touchpoint: 'Product Demo',
    lastContactedAt: new Date().toISOString(),
    createdAt: new Date().toISOString()
  },
  {
    id: uuid(),
    companyId: companies[1].id,
    firstName: 'Maria',
    lastName: 'Lopez',
    email: 'maria@riverbendfinance.com',
    phone: '+14081234567',
    role: 'Ops Lead',
    owner: 'Yemi Adeyemi',
    touchpoint: 'Quarterly Review',
    lastContactedAt: new Date().toISOString(),
    createdAt: new Date().toISOString()
  }
];

const pipelines = [
  { id: 'prospect', name: 'Prospecting', order: 1 },
  { id: 'qualified', name: 'Qualified', order: 2 },
  { id: 'proposal', name: 'Proposal Sent', order: 3 },
  { id: 'negotiation', name: 'Negotiation', order: 4 },
  { id: 'won', name: 'Closed Won', order: 5 },
  { id: 'lost', name: 'Closed Lost', order: 6 }
];

const deals = [
  {
    id: uuid(),
    name: 'Dreamport Labs Renewal',
    companyId: companies[0].id,
    value: 42000,
    currency: 'USD',
    stage: 'proposal',
    probability: 0.55,
    owner: 'Amara Okafor',
    expectedCloseDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30).toISOString(),
    createdAt: new Date().toISOString()
  },
  {
    id: uuid(),
    name: 'Riverbend Premium',
    companyId: companies[1].id,
    value: 78000,
    currency: 'USD',
    stage: 'negotiation',
    probability: 0.65,
    owner: 'Yemi Adeyemi',
    expectedCloseDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 60).toISOString(),
    createdAt: new Date().toISOString()
  }
];

const activities = [
  {
    id: uuid(),
    type: 'call',
    subject: 'Platform reliability review',
    contactId: contacts[0].id,
    companyId: companies[0].id,
    owner: 'Amara Okafor',
    status: 'scheduled',
    dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 2).toISOString()
  },
  {
    id: uuid(),
    type: 'task',
    subject: 'Share roadmap with Riverbend',
    contactId: contacts[1].id,
    companyId: companies[1].id,
    owner: 'Yemi Adeyemi',
    status: 'in-progress',
    dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 5).toISOString()
  }
];

const findById = (collection, id) => collection.find((item) => item.id === id);

const createRecord = (collection, data) => {
  const record = { id: uuid(), createdAt: new Date().toISOString(), ...data };
  collection.push(record);
  return record;
};

const updateRecord = (collection, id, updates) => {
  const index = collection.findIndex((item) => item.id === id);
  if (index === -1) return null;
  collection[index] = { ...collection[index], ...updates };
  return collection[index];
};

const deleteRecord = (collection, id) => {
  const index = collection.findIndex((item) => item.id === id);
  if (index === -1) return null;
  const [removed] = collection.splice(index, 1);
  return removed;
};

const summary = () => {
  const openDeals = deals.filter((deal) => !['won', 'lost'].includes(deal.stage));
  const pipelineValue = openDeals.reduce((total, deal) => total + deal.value * deal.probability, 0);
  return {
    companies: companies.length,
    contacts: contacts.length,
    deals: deals.length,
    openDealValue: pipelineValue,
    upcomingActivities: activities.filter((activity) => activity.status !== 'completed').length
  };
};

module.exports = {
  teams,
  companies,
  contacts,
  pipelines,
  deals,
  activities,
  findById,
  createRecord,
  updateRecord,
  deleteRecord,
  summary
};
