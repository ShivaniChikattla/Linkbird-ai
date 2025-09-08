import Layout from '../components/layout/Layout';
import CampaignsTable from '../components/campaigns/CampaignsTable';
import CampaignStats from '../components/campaigns/CampaignStats';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

export default function Campaigns() {
  return (
    <Layout>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Campaigns</h1>
            <p className="text-muted-foreground">Manage and monitor your lead generation campaigns</p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            New Campaign
          </Button>
        </div>
        
        <CampaignStats />
        <CampaignsTable />
      </div>
    </Layout>
  );
}