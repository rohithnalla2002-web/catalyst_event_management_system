import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Eye, Filter, Check, X, Plus } from "lucide-react";
import "../styles/services.css";

const servicesData = [
  {
    id: 1,
    type: "Wedding Venues",
    subcategoryName: "Grand Ballroom",
    city: "Mumbai",
    location: "Bandra",
    capacity: 500,
    rooms: 12,
    rentalCost: 150000,
    venueTypes: "Indoor, Outdoor, Banquet Hall",
    features: "AC, Parking, WiFi, Catering",
    notes: "Premium wedding venue with full facilities",
    status: "accepted",
  },
  {
    id: 2,
    type: "Catering",
    subcategoryName: "Royal Caterers",
    city: "Delhi",
    location: "Central Delhi",
    vegPrice: 800,
    nonVegPrice: 1200,
    notes: "Multi-cuisine catering with professional chefs",
    status: "pending",
  },
  {
    id: 3,
    type: "Photography",
    subcategoryName: "Snap Studio",
    city: "Bangalore",
    location: "Koramangala",
    rentalCost: 50000,
    notes: "Professional photography with drone coverage",
    status: "accepted",
  },
  {
    id: 4,
    type: "Decoration",
    subcategoryName: "Dream Decorators",
    city: "Pune",
    location: "Viman Nagar",
    rentalCost: 30000,
    features: "Floral, Lighting, Themes",
    notes: "Creative decoration for all events",
    status: "rejected",
  },
  {
    id: 5,
    type: "Music & DJ",
    subcategoryName: "Melody Events",
    city: "Hyderabad",
    location: "HITEC City",
    rentalCost: 25000,
    features: "Sound System, DJ Equipment, Live Band",
    notes: "Professional audio and entertainment services",
    status: "pending",
  },
];

export default function Services() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("pending");
  const [selectedType, setSelectedType] = useState("all");
  const [selectedCity, setSelectedCity] = useState("all");
  const [selectedService, setSelectedService] = useState(null);
  const [showApproveDialog, setShowApproveDialog] = useState(false);
  const [showRejectDialog, setShowRejectDialog] = useState(false);
  const [rejectReason, setRejectReason] = useState("");

  const filteredServices = servicesData
    .filter((service) => service.status === activeTab)
    .filter((service) => selectedType === "all" || service.type === selectedType)
    .filter((service) => selectedCity === "all" || service.city === selectedCity);

  const serviceTypes = ["all", ...new Set(servicesData.map((s) => s.type))];
  const cities = ["all", ...new Set(servicesData.map((s) => s.city))];

  const handleViewDetails = (service) => {
    navigate(`/services/${service.id}`);
  };

  const handleApprove = (service) => {
    setSelectedService(service);
    setShowApproveDialog(true);
  };

  const handleReject = (service) => {
    setSelectedService(service);
    setShowRejectDialog(true);
  };

  const confirmApprove = () => {
    setShowApproveDialog(false);
    setSelectedService(null);
  };

  const confirmReject = () => {
    setShowRejectDialog(false);
    setRejectReason("");
    setSelectedService(null);
  };

  return (
    <div className="services-container space-y-6 animate-fade-in">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Services</h1>
          <p className="text-muted-foreground">Manage and review vendor services</p>
        </div>
        <div>
          <Button
            className="h-10 px-4 rounded-md bg-gradient-to-br from-[#3b82f6] to-[#1d4ed8] hover:from-[#1d4ed8] hover:to-[#1e40af] text-white shadow-md transform transition duration-150 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#3b82f6]"
            onClick={() => navigate("/services/create")}
          >
            <Plus className="h-4 w-4 mr-2" />
            Create Service
          </Button>
        </div>
      </div>

      <Card className="p-4 border-border shadow-soft">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="flex-1">
            <label className="text-sm font-medium text-foreground mb-2 block">Type</label>
            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger>
                <SelectValue placeholder="Select Type" />
              </SelectTrigger>
              <SelectContent>
                {serviceTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type === "all" ? "All Types" : type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex-1">
            <label className="text-sm font-medium text-foreground mb-2 block">City</label>
            <Select value={selectedCity} onValueChange={setSelectedCity}>
              <SelectTrigger>
                <SelectValue placeholder="Select City" />
              </SelectTrigger>
              <SelectContent>
                {cities.map((city) => (
                  <SelectItem key={city} value={city}>
                    {city === "all" ? "All Cities" : city}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-end">
            <Button variant="outline" className="w-full">
              <Filter className="h-4 w-4 mr-2" />
              Apply Filters
            </Button>
          </div>
        </div>
      </Card>

      <div className="services-tabs">
        <button
          className={`tab ${activeTab === "pending" ? "active" : ""}`}
          onClick={() => setActiveTab("pending")}
        >
          <span className="tab-label">Pending Services</span>
        </button>
        <button
          className={`tab ${activeTab === "accepted" ? "active" : ""}`}
          onClick={() => setActiveTab("accepted")}
        >
          <span className="tab-label">Accepted Services</span>
        </button>
        <button
          className={`tab ${activeTab === "rejected" ? "active" : ""}`}
          onClick={() => setActiveTab("rejected")}
        >
          <span className="tab-label">Rejected Services</span>
        </button>
      </div>

      <Card className="border-border shadow-soft overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="font-semibold">Type</TableHead>
              <TableHead className="font-semibold">Subcategory Name</TableHead>
              <TableHead className="font-semibold">City</TableHead>
              <TableHead className="text-center font-semibold">Details</TableHead>
              {activeTab === "pending" && (
                <TableHead className="text-center font-semibold">Actions</TableHead>
              )}
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredServices.length > 0 ? (
              filteredServices.map((service) => (
                <TableRow
                  key={service.id}
                  className="hover:bg-accent/50 transition-colors"
                >
                  <TableCell className="font-medium">
                    <Badge
                      variant="secondary"
                      className="bg-primary/10 text-primary border-0"
                    >
                      {service.type}
                    </Badge>
                  </TableCell>
                  <TableCell>{service.subcategoryName}</TableCell>
                  <TableCell>{service.city}</TableCell>
                  <TableCell>
                    <div className="flex items-center justify-center">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="hover:bg-accent"
                        onClick={() => handleViewDetails(service)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                  {activeTab === "pending" && (
                    <TableCell>
                      <div className="flex items-center justify-center gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="hover:bg-success/10 hover:text-success"
                          onClick={() => handleApprove(service)}
                        >
                          <Check className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="hover:bg-destructive/10 hover:text-destructive"
                          onClick={() => handleReject(service)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  )}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={activeTab === "pending" ? 5 : 4}
                  className="text-center py-8 text-muted-foreground"
                >
                  No services found matching your criteria
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Card>

      <Dialog open={showApproveDialog} onOpenChange={setShowApproveDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Approve Service Request</DialogTitle>
            <DialogDescription>
              Are you sure you want to approve this service request?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowApproveDialog(false)}>
              Cancel
            </Button>
            <Button onClick={confirmApprove}>Confirm</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showRejectDialog} onOpenChange={setShowRejectDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reject Service Request</DialogTitle>
            <DialogDescription>
              Are you sure you want to reject this service request?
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
              onClick={confirmReject}
              disabled={!rejectReason.trim()}
            >
              Confirm Rejection
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
