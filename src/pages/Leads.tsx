import Layout from '../components/layout/Layout';
import LeadsTable from '../components/leads/LeadsTable';
import LeadDetailSheet from '../components/leads/LeadDetailSheet';

export default function Leads() {
  return (
    <Layout>
      <div className="p-6">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-gray-900">Leads</h1>
          <p className="text-muted-foreground">Manage and track all your leads across campaigns</p>
        </div>
        
        <LeadsTable />
        <LeadDetailSheet />
      </div>
    </Layout>
  );
}