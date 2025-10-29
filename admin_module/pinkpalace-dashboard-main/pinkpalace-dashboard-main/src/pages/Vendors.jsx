import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
import { Eye, Filter, Plus } from "lucide-react";
import "../styles/vendors.css";

const vendorsData = [
  {
    id: 1,
    businessName: "Royal Caterers",
    personName: "Rajesh Kumar",
    category: "Catering",
    email: "royal@caterers.com",
    phoneNumber: "+91 98765 43210",
    city: "Mumbai",
    status: "accepted",
    joinDate: "2024-10-15",
    profilePicture: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
  },
  {
    id: 2,
    businessName: "Dream Decorators",
    personName: "Priya Singh",
    category: "Decoration",
    email: "dream@decorators.com",
    phoneNumber: "+91 98765 43211",
    city: "Delhi",
    status: "accepted",
    joinDate: "2024-10-10",
    profilePicture: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
  },
  {
    id: 3,
    businessName: "Snap Photography",
    personName: "Arun Patel",
    category: "Photography",
    email: "snap@photo.com",
    phoneNumber: "+91 98765 43212",
    city: "Bangalore",
    status: "rejected",
    joinDate: "2024-09-20",
    profilePicture: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
  },
  {
    id: 4,
    businessName: "Melody Music Events",
    personName: "Vikram Singh",
    category: "Music",
    email: "melody@music.com",
    phoneNumber: "+91 98765 43213",
    city: "Pune",
    status: "accepted",
    joinDate: "2024-10-05",
    profilePicture: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
  },
  {
    id: 5,
    businessName: "Elite Venue Halls",
    personName: "Neha Sharma",
    category: "Venue",
    email: "elite@venue.com",
    phoneNumber: "+91 98765 43214",
    city: "Hyderabad",
    status: "rejected",
    joinDate: "2024-09-15",
    profilePicture: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
  },
];

export default function Vendors() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("accepted");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [timeFilter, setTimeFilter] = useState("all");

  const handleCreateVendor = () => {
    navigate("/vendor/create");
  };

  const filteredVendors = vendorsData
    .filter((vendor) => vendor.status === activeTab)
    .filter((vendor) => {
      const matchesSearch =
        vendor.businessName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        vendor.personName.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory =
        selectedCategory === "all" || vendor.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });

  const handleViewDetails = (vendor) => {
    if (vendor.status === "accepted") {
      navigate(`/vendor/accepted/${vendor.id}`);
    } else if (vendor.status === "rejected") {
      navigate(`/vendor/rejected/${vendor.id}`);
    }
  };

  return (
    <div className="vendors-container space-y-6 animate-fade-in">
      <div className="vendors-header">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Vendor</h1>
          <p className="text-muted-foreground">Manage and view all vendor accounts</p>
        </div>
        <Button className="shadow-pink" onClick={handleCreateVendor}>
          <Plus className="h-4 w-4 mr-2" />
          Create Vendor
        </Button>
      </div>

      <Card className="p-4 border-border shadow-soft">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="flex-1">
              <label className="text-sm font-medium text-foreground mb-2 block">
                Category
              </label>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Select Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="Catering">Catering</SelectItem>
                  <SelectItem value="Decoration">Decoration</SelectItem>
                  <SelectItem value="Photography">Photography</SelectItem>
                  <SelectItem value="Music">Music</SelectItem>
                  <SelectItem value="Venue">Venue</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex-1">
              <label className="text-sm font-medium text-foreground mb-2 block">
                Time Filter
              </label>
              <Select value={timeFilter} onValueChange={setTimeFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Select Time Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Time</SelectItem>
                  <SelectItem value="week">This Week</SelectItem>
                  <SelectItem value="month">This Month</SelectItem>
                  <SelectItem value="year">This Year</SelectItem>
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
        </div>
      </Card>

      <div className="vendors-tabs">
        <button
          className={`tab ${activeTab === "accepted" ? "active" : ""}`}
          onClick={() => setActiveTab("accepted")}
        >
          <span className="tab-label">Accepted Vendor</span>
        </button>
        <button
          className={`tab ${activeTab === "rejected" ? "active" : ""}`}
          onClick={() => setActiveTab("rejected")}
        >
          <span className="tab-label">Rejected Vendor</span>
        </button>
      </div>

      <Card className="border-border shadow-soft overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="font-semibold">Business Name</TableHead>
              <TableHead className="font-semibold">Category</TableHead>
              <TableHead className="font-semibold">Email</TableHead>
              <TableHead className="font-semibold">Phone Number</TableHead>
              <TableHead className="text-center font-semibold">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredVendors.length > 0 ? (
              filteredVendors.map((vendor) => (
                <TableRow key={vendor.id} className="hover:bg-accent/50 transition-colors">
                  <TableCell className="font-medium">{vendor.businessName}</TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="bg-primary/10 text-primary border-0">
                      {vendor.category}
                    </Badge>
                  </TableCell>
                  <TableCell>{vendor.email}</TableCell>
                  <TableCell>{vendor.phoneNumber}</TableCell>
                  <TableCell>
                    <div className="flex items-center justify-center">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="hover:bg-accent"
                        onClick={() => handleViewDetails(vendor)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                  No vendor found matching your criteria
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
