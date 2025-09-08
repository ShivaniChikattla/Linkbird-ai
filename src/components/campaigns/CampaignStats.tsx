import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { mockCampaigns, mockLeads } from '../../lib/mockData';
import { Target, TrendingUp, Users, Activity } from 'lucide-react';

export default function CampaignStats() {
  const totalCampaigns = mockCampaigns.length;
  const activeCampaigns = mockCampaigns.filter(c => c.status === 'active').length;
  const totalLeads = mockLeads.length;
  const convertedLeads = mockLeads.filter(l => l.status === 'converted').length;
  
  const overallResponseRate = mockCampaigns.reduce((sum, campaign) => sum + campaign.responseRate, 0) / totalCampaigns;
  const totalSuccessfulLeads = mockCampaigns.reduce((sum, campaign) => sum + campaign.successfulLeads, 0);

  const topPerformingCampaign = mockCampaigns
    .filter(c => c.status === 'active')
    .sort((a, b) => b.responseRate - a.responseRate)[0];

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Campaigns</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalCampaigns}</div>
            <p className="text-xs text-muted-foreground">
              {activeCampaigns} currently active
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Leads</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalLeads}</div>
            <p className="text-xs text-muted-foreground">
              Across all campaigns
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Response Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{overallResponseRate.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">
              +2.3% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Successful Leads</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalSuccessfulLeads}</div>
            <p className="text-xs text-muted-foreground">
              {convertedLeads} converted to customers
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Campaign Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Campaign Performance</CardTitle>
            <CardDescription>Response rates by campaign</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockCampaigns.map((campaign) => (
                <div key={campaign.id} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium truncate">{campaign.name}</span>
                    <span className="text-muted-foreground">{campaign.responseRate}%</span>
                  </div>
                  <Progress value={campaign.responseRate} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top Performer</CardTitle>
            <CardDescription>Best performing active campaign</CardDescription>
          </CardHeader>
          <CardContent>
            {topPerformingCampaign ? (
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-lg">{topPerformingCampaign.name}</h3>
                  <p className="text-sm text-muted-foreground">{topPerformingCampaign.description}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-2xl font-bold text-green-600">{topPerformingCampaign.responseRate}%</p>
                    <p className="text-xs text-muted-foreground">Response Rate</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{topPerformingCampaign.successfulLeads}</p>
                    <p className="text-xs text-muted-foreground">Successful Leads</p>
                  </div>
                </div>
                
                <Progress value={topPerformingCampaign.responseRate} className="h-3" />
                
                <div className="text-sm text-muted-foreground">
                  {topPerformingCampaign.successfulLeads} out of {topPerformingCampaign.totalLeads} leads converted
                </div>
              </div>
            ) : (
              <div className="text-center text-muted-foreground py-8">
                No active campaigns found
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}