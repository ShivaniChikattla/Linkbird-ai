import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { mockCampaigns } from '../../lib/mockData';
import { Campaign } from '../../types';
import { MoreHorizontal, Play, Pause, Edit, Trash2 } from 'lucide-react';

export default function CampaignsTable() {
  const getStatusColor = (status: Campaign['status']) => {
    switch (status) {
      case 'active': return 'default';
      case 'paused': return 'secondary';
      case 'completed': return 'outline';
      case 'draft': return 'secondary';
      default: return 'secondary';
    }
  };

  const getStatusIcon = (status: Campaign['status']) => {
    switch (status) {
      case 'active': return '🟢';
      case 'paused': return '⏸️';
      case 'completed': return '✅';
      case 'draft': return '📝';
      default: return '❓';
    }
  };

  return (
    <div className="space-y-4">
      <div className="border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Campaign Name</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Leads</TableHead>
              <TableHead>Success Rate</TableHead>
              <TableHead>Progress</TableHead>
              <TableHead>Created</TableHead>
              <TableHead className="w-12">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockCampaigns.map((campaign) => (
              <TableRow key={campaign.id}>
                <TableCell>
                  <div>
                    <p className="font-medium">{campaign.name}</p>
                    {campaign.description && (
                      <p className="text-sm text-muted-foreground truncate max-w-xs">
                        {campaign.description}
                      </p>
                    )}
                  </div>
                </TableCell>
                
                <TableCell>
                  <Badge variant={getStatusColor(campaign.status)} className="capitalize">
                    <span className="mr-1">{getStatusIcon(campaign.status)}</span>
                    {campaign.status}
                  </Badge>
                </TableCell>
                
                <TableCell>
                  <div className="text-sm">
                    <p className="font-medium">{campaign.totalLeads} total</p>
                    <p className="text-muted-foreground">
                      {campaign.successfulLeads} successful
                    </p>
                  </div>
                </TableCell>
                
                <TableCell>
                  <div className="text-sm">
                    <p className="font-medium">{campaign.responseRate}%</p>
                    <p className="text-muted-foreground">response rate</p>
                  </div>
                </TableCell>
                
                <TableCell className="w-32">
                  <div className="space-y-1">
                    <Progress value={campaign.responseRate} className="h-2" />
                    <p className="text-xs text-muted-foreground">
                      {campaign.successfulLeads}/{campaign.totalLeads}
                    </p>
                  </div>
                </TableCell>
                
                <TableCell className="text-sm text-muted-foreground">
                  {new Date(campaign.createdDate).toLocaleDateString()}
                </TableCell>
                
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Edit className="h-4 w-4 mr-2" />
                        Edit
                      </DropdownMenuItem>
                      
                      {campaign.status === 'active' ? (
                        <DropdownMenuItem>
                          <Pause className="h-4 w-4 mr-2" />
                          Pause
                        </DropdownMenuItem>
                      ) : campaign.status === 'paused' ? (
                        <DropdownMenuItem>
                          <Play className="h-4 w-4 mr-2" />
                          Resume
                        </DropdownMenuItem>
                      ) : null}
                      
                      <DropdownMenuItem className="text-red-600">
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}