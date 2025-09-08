import { Lead, Campaign } from '../types';

export const mockCampaigns: Campaign[] = [
  {
    id: '1',
    name: 'Q4 Enterprise Outreach',
    status: 'active',
    totalLeads: 150,
    successfulLeads: 23,
    responseRate: 15.3,
    createdDate: '2024-01-15',
    description: 'Targeting enterprise clients for Q4 sales push'
  },
  {
    id: '2',
    name: 'SaaS Startup Campaign',
    status: 'active',
    totalLeads: 89,
    successfulLeads: 12,
    responseRate: 13.5,
    createdDate: '2024-02-01',
    description: 'Focused on SaaS startups in the 10-50 employee range'
  },
  {
    id: '3',
    name: 'Healthcare Industry Push',
    status: 'paused',
    totalLeads: 67,
    successfulLeads: 8,
    responseRate: 11.9,
    createdDate: '2024-01-28',
    description: 'Healthcare sector outreach campaign'
  },
  {
    id: '4',
    name: 'Tech Conference Follow-up',
    status: 'completed',
    totalLeads: 234,
    successfulLeads: 45,
    responseRate: 19.2,
    createdDate: '2023-12-10',
    description: 'Following up with tech conference attendees'
  }
];

export const mockLeads: Lead[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@techcorp.com',
    company: 'TechCorp Solutions',
    campaignId: '1',
    campaignName: 'Q4 Enterprise Outreach',
    status: 'responded',
    lastContactDate: '2024-03-15',
    phone: '+1 (555) 123-4567',
    notes: 'Interested in enterprise package, scheduled follow-up call',
    createdAt: '2024-03-10'
  },
  {
    id: '2',
    name: 'Michael Chen',
    email: 'mchen@startupxyz.io',
    company: 'StartupXYZ',
    campaignId: '2',
    campaignName: 'SaaS Startup Campaign',
    status: 'contacted',
    lastContactDate: '2024-03-14',
    phone: '+1 (555) 987-6543',
    notes: 'Initial contact made, awaiting response',
    createdAt: '2024-03-12'
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    email: 'emily.r@healthplus.com',
    company: 'HealthPlus Medical',
    campaignId: '3',
    campaignName: 'Healthcare Industry Push',
    status: 'pending',
    lastContactDate: '2024-03-13',
    phone: '+1 (555) 456-7890',
    notes: 'Lead generated from healthcare conference',
    createdAt: '2024-03-13'
  },
  {
    id: '4',
    name: 'David Kim',
    email: 'david@innovatetech.com',
    company: 'InnovateTech',
    campaignId: '1',
    campaignName: 'Q4 Enterprise Outreach',
    status: 'converted',
    lastContactDate: '2024-03-12',
    phone: '+1 (555) 234-5678',
    notes: 'Converted to customer, signed annual contract',
    createdAt: '2024-03-08'
  },
  {
    id: '5',
    name: 'Lisa Wang',
    email: 'lisa.wang@cloudservices.net',
    company: 'Cloud Services Inc',
    campaignId: '2',
    campaignName: 'SaaS Startup Campaign',
    status: 'responded',
    lastContactDate: '2024-03-11',
    phone: '+1 (555) 345-6789',
    notes: 'Requested demo, scheduled for next week',
    createdAt: '2024-03-09'
  },
  {
    id: '6',
    name: 'Robert Taylor',
    email: 'rtaylor@financeflow.com',
    company: 'FinanceFlow',
    campaignId: '4',
    campaignName: 'Tech Conference Follow-up',
    status: 'converted',
    lastContactDate: '2024-02-28',
    phone: '+1 (555) 567-8901',
    notes: 'Met at conference, closed deal within 2 weeks',
    createdAt: '2024-02-15'
  }
];

// Generate more leads for infinite scroll testing
export const generateMoreLeads = (count: number, startId: number = 7): Lead[] => {
  const names = ['Alex Smith', 'Jennifer Brown', 'Mark Wilson', 'Amanda Davis', 'Chris Miller', 'Jessica Garcia', 'Ryan Martinez', 'Nicole Anderson'];
  const companies = ['DataFlow Inc', 'NextGen Solutions', 'Digital Dynamics', 'CloudFirst Corp', 'AI Innovations', 'TechForward LLC', 'SmartSystems Pro', 'FutureWorks'];
  const statuses: Lead['status'][] = ['pending', 'contacted', 'responded', 'converted'];
  
  return Array.from({ length: count }, (_, i) => ({
    id: (startId + i).toString(),
    name: names[i % names.length],
    email: `${names[i % names.length].toLowerCase().replace(' ', '.')}@${companies[i % companies.length].toLowerCase().replace(' ', '')}.com`,
    company: companies[i % companies.length],
    campaignId: mockCampaigns[i % mockCampaigns.length].id,
    campaignName: mockCampaigns[i % mockCampaigns.length].name,
    status: statuses[i % statuses.length],
    lastContactDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    phone: `+1 (555) ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`,
    notes: 'Auto-generated lead for testing',
    createdAt: new Date(Date.now() - Math.random() * 60 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
  }));
};