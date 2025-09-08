import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { useUIStore } from '../../store/useUIStore';
import { Lead } from '../../types';
import { Mail, Phone, Building, Calendar, MessageSquare, X } from 'lucide-react';

export default function LeadDetailSheet() {
  const { selectedLead, leadDetailOpen, closeLeadDetail } = useUIStore();

  if (!selectedLead) return null;

  const getStatusColor = (status: Lead['status']) => {
    switch (status) {
      case 'converted': return 'default';
      case 'responded': return 'secondary';
      case 'contacted': return 'outline';
      case 'pending': return 'secondary';
      default: return 'secondary';
    }
  };

  const getStatusDescription = (status: Lead['status']) => {
    switch (status) {
      case 'converted': return 'Successfully converted to customer';
      case 'responded': return 'Lead has responded to outreach';
      case 'contacted': return 'Initial contact has been made';
      case 'pending': return 'Awaiting initial contact';
      default: return 'Unknown status';
    }
  };

  return (
    <Sheet open={leadDetailOpen} onOpenChange={closeLeadDetail}>
      <SheetContent className="w-full sm:max-w-md">
        <SheetHeader>
          <div className="flex items-center justify-between">
            <div>
              <SheetTitle className="text-xl">{selectedLead.name}</SheetTitle>
              <SheetDescription>{selectedLead.company}</SheetDescription>
            </div>
            <Button variant="ghost" size="sm" onClick={closeLeadDetail}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </SheetHeader>

        <div className="mt-6 space-y-6">
          {/* Status */}
          <div>
            <h3 className="text-sm font-medium text-gray-900 mb-2">Status</h3>
            <div className="space-y-2">
              <Badge variant={getStatusColor(selectedLead.status)} className="capitalize">
                {selectedLead.status}
              </Badge>
              <p className="text-sm text-muted-foreground">
                {getStatusDescription(selectedLead.status)}
              </p>
            </div>
          </div>

          <Separator />

          {/* Contact Information */}
          <div>
            <h3 className="text-sm font-medium text-gray-900 mb-3">Contact Information</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">{selectedLead.email}</p>
                  <p className="text-xs text-muted-foreground">Email</p>
                </div>
              </div>
              
              {selectedLead.phone && (
                <div className="flex items-center space-x-3">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">{selectedLead.phone}</p>
                    <p className="text-xs text-muted-foreground">Phone</p>
                  </div>
                </div>
              )}
              
              <div className="flex items-center space-x-3">
                <Building className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">{selectedLead.company}</p>
                  <p className="text-xs text-muted-foreground">Company</p>
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Campaign Information */}
          <div>
            <h3 className="text-sm font-medium text-gray-900 mb-3">Campaign</h3>
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-sm font-medium">{selectedLead.campaignName}</p>
              <p className="text-xs text-muted-foreground mt-1">
                Lead source campaign
              </p>
            </div>
          </div>

          <Separator />

          {/* Timeline */}
          <div>
            <h3 className="text-sm font-medium text-gray-900 mb-3">Timeline</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Last Contact</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(selectedLead.lastContactDate).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Created</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(selectedLead.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Notes */}
          {selectedLead.notes && (
            <>
              <Separator />
              <div>
                <h3 className="text-sm font-medium text-gray-900 mb-3">Notes</h3>
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="flex items-start space-x-2">
                    <MessageSquare className="h-4 w-4 text-muted-foreground mt-0.5" />
                    <p className="text-sm text-gray-700">{selectedLead.notes}</p>
                  </div>
                </div>
              </div>
            </>
          )}

          <Separator />

          {/* Actions */}
          <div className="space-y-3">
            <Button className="w-full" size="sm">
              <Mail className="h-4 w-4 mr-2" />
              Send Email
            </Button>
            
            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" size="sm">
                Update Status
              </Button>
              <Button variant="outline" size="sm">
                Add Note
              </Button>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}