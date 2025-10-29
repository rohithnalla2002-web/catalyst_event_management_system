import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Check, X, Eye, Filter, Plus } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const vendorRequests = [
  {
    id: 1,
    businessName: "Royal Caterers",
    category: "Catering",
    email: "royal@caterers.com",
    phone: "+91 98765 43210",
    city: "Mumbai",
    status: "pending",
  },
  {
    id: 2,
    businessName: "Dream Decorators",
    category: "Decoration",
    email: "dream@decorators.com",
    phone: "+91 98765 43211",
    city: "Delhi",
    status: "pending",
  },
  {
    id: 3,
    businessName: "Snap Photography",
    category: "Photography",
    email: "snap@photo.com",
    phone: "+91 98765 43212",
    city: "Bangalore",
    status: "pending",
  },
];

export default function VendorsRequest() {
  const navigate = useNavigate();
  const [selectedVendor, setSelectedVendor] = useState(null);
  const [showApproveDialog, setShowApproveDialog] = useState(false);
  const [showRejectDialog, setShowRejectDialog] = useState(false);
  const [rejectReason, setRejectReason] = useState("");

  const handleApprove = (vendor) => {
    setSelectedVendor(vendor);
    setShowApproveDialog(true);
  };

  const handleReject = (vendor) => {
    setSelectedVendor(vendor);
    setShowRejectDialog(true);
  };

  const handleCreateVendor = () => {
    navigate("/vendor/create");
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Vendor Request</h1>
          <p className="text-muted-foreground">
            Review and manage pending vendor applications
          </p>
        </div>
        <Button className="shadow-pink" onClick={handleCreateVendor}>
          <Plus className="h-4 w-4 mr-2" />
          Create Vendor
        </Button>
      </div>

      {/* Filters */}
      <Card className="p-4 border-border shadow-soft">
        <div className="flex flex-col md:flex-row gap-4">
          <Input placeholder="Search by business name..." className="md:w-80" />
          <Select>
            <SelectTrigger className="md:w-48">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="catering">Catering</SelectItem>
              <SelectItem value="decoration">Decoration</SelectItem>
              <SelectItem value="photography">Photography</SelectItem>
              <SelectItem value="venue">Venue</SelectItem>
            </SelectContent>
          </Select>
          <Button>
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
        </div>
      </Card>

      {/* Requests Table */}
      <Card className="border-border shadow-soft overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="font-semibold">Business Name</TableHead>
              <TableHead className="font-semibold">Category</TableHead>
              <TableHead className="font-semibold">Email</TableHead>
              <TableHead className="font-semibold">Phone Number</TableHead>
              <TableHead className="font-semibold">City</TableHead>
              <TableHead className="text-center font-semibold">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {vendorRequests.map((vendor) => (
              <TableRow
                key={vendor.id}
                className="hover:bg-accent/50 transition-colors"
              >
                <TableCell className="font-medium">{vendor.businessName}</TableCell>
                <TableCell>
                  <Badge
                    variant="secondary"
                    className="bg-primary/10 text-primary border-0"
                  >
                    {vendor.category}
                  </Badge>
                </TableCell>
                <TableCell>{vendor.email}</TableCell>
                <TableCell>{vendor.phone}</TableCell>
                <TableCell>{vendor.city}</TableCell>
                <TableCell>
                  <div className="flex items-center justify-center gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="hover:bg-accent"
                      onClick={() => navigate(`/vendor/request/${vendor.id}`)}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="hover:bg-success/10 hover:text-success"
                      onClick={() => handleApprove(vendor)}
                    >
                      <Check className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="hover:bg-destructive/10 hover:text-destructive"
                      onClick={() => handleReject(vendor)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      {/* Approve Dialog */}
      <Dialog open={showApproveDialog} onOpenChange={setShowApproveDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Approve Vendor Request</DialogTitle>
            <DialogDescription>
              Are you sure you want to approve this vendor's request?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowApproveDialog(false)}>
              Cancel
            </Button>
            <Button onClick={() => setShowApproveDialog(false)}>Confirm</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Reject Dialog */}
      <Dialog open={showRejectDialog} onOpenChange={setShowRejectDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reject Vendor Request</DialogTitle>
            <DialogDescription>
              Are you sure you want to reject this vendor's request?
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              Reason for Rejection <span className="text-destructive">*</span>
            </label>
            <Textarea
              placeholder="Enter rejection reason..."
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              className="min-h-[100px]"
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowRejectDialog(false)}>
              Cancel
            </Button>
            <Button
              variant="outline"
              className="border-primary text-primary hover:bg-primary/10"
            >
              Request Modification
            </Button>
            <Button
              variant="destructive"
              onClick={() => setShowRejectDialog(false)}
            >
              Confirm Rejection
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
