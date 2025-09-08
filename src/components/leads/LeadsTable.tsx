import { useState, useMemo } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { mockLeads, generateMoreLeads } from '../../lib/mockData';
import { useUIStore } from '../../store/useUIStore';
import { Lead } from '../../types';
import { Search, Filter } from 'lucide-react';

export default function LeadsTable() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [campaignFilter, setCampaignFilter] = useState<string>('all');
  const [displayCount, setDisplayCount] = useState(20);
  const { openLeadDetail } = useUIStore();

  // Generate additional leads for infinite scroll demo
  const allLeads = useMemo(() => {
    return [...mockLeads, ...generateMoreLeads(50)];
  }, []);

  const filteredLeads = useMemo(() => {
    return allLeads.filter((lead) => {
      const matchesSearch = 
        lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.company.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || lead.status === statusFilter;
      const matchesCampaign = campaignFilter === 'all' || lead.campaignId === campaignFilter;
      
      return matchesSearch && matchesStatus && matchesCampaign;
    });
  }, [allLeads, searchTerm, statusFilter, campaignFilter]);

  const displayedLeads = filteredLeads.slice(0, displayCount);

  const loadMore = () => {
    setDisplayCount(prev => Math.min(prev + 20, filteredLeads.length));
  };

  const getStatusColor = (status: Lead['status']) => {
    switch (status) {
      case 'converted': return 'default';
      case 'responded': return 'secondary';
      case 'contacted': return 'outline';
      case 'pending': return 'secondary';
      default: return 'secondary';
    }
  };

  const uniqueCampaigns = Array.from(new Set(allLeads.map(lead => lead.campaignName)))
    .map(name => ({ id: allLeads.find(l => l.campaignName === name)?.campaignId || '', name }));

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            placeholder="Search leads..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="contacted">Contacted</SelectItem>
            <SelectItem value="responded">Responded</SelectItem>
            <SelectItem value="converted">Converted</SelectItem>
          </SelectContent>
        </Select>

        <Select value={campaignFilter} onValueChange={setCampaignFilter}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Filter by campaign" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Campaigns</SelectItem>
            {uniqueCampaigns.map((campaign) => (
              <SelectItem key={campaign.id} value={campaign.id}>
                {campaign.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Results count */}
      <div className="text-sm text-muted-foreground">
        Showing {displayedLeads.length} of {filteredLeads.length} leads
      </div>

      {/* Table */}
      <div className="border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Company</TableHead>
              <TableHead>Campaign</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Last Contact</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {displayedLeads.map((lead) => (
              <TableRow 
                key={lead.id} 
                className="cursor-pointer hover:bg-muted/50"
                onClick={() => openLeadDetail(lead)}
              >
                <TableCell className="font-medium">{lead.name}</TableCell>
                <TableCell>{lead.email}</TableCell>
                <TableCell>{lead.company}</TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {lead.campaignName}
                </TableCell>
                <TableCell>
                  <Badge variant={getStatusColor(lead.status)}>
                    {lead.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {new Date(lead.lastContactDate).toLocaleDateString()}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Load More Button */}
      {displayCount < filteredLeads.length && (
        <div className="text-center">
          <Button variant="outline" onClick={loadMore}>
            Load More ({filteredLeads.length - displayCount} remaining)
          </Button>
        </div>
      )}

      {filteredLeads.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          No leads found matching your criteria.
        </div>
      )}
    </div>
  );
}