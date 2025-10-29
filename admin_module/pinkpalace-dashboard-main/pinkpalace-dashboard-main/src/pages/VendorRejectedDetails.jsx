import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Download, FileText } from "lucide-react";
import "../styles/vendor-details.css";

const vendorDatabase = {
  3: {
    id: 3,
    businessName: "Snap Photography",
    personName: "Arun Patel",
    category: "Photography",
    email: "snap@photo.com",
    phoneNumber: "+91 98765 43212",
    city: "Bangalore",
    rejectedAt: "2024-09-20",
    profilePicture: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
    panCard: { name: "pan_card_snap.pdf", url: "#" },
    registrationDoc: { name: "registration_snap.pdf", url: "#" },
    gstCertificate: { name: "gst_certificate_snap.pdf", url: "#" },
  },
  5: {
    id: 5,
    businessName: "Elite Venue Halls",
    personName: "Neha Sharma",
    category: "Venue",
    email: "elite@venue.com",
    phoneNumber: "+91 98765 43214",
    city: "Hyderabad",
    rejectedAt: "2024-09-15",
    profilePicture: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
    panCard: { name: "pan_card_elite.pdf", url: "#" },
    registrationDoc: { name: "registration_elite.pdf", url: "#" },
    gstCertificate: { name: "gst_certificate_elite.pdf", url: "#" },
  },
};

export default function VendorRejectedDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const vendorId = parseInt(id || "3");
  const vendor = vendorDatabase[vendorId];

  if (!vendor) {
    return (
      <div className="vendor-details-container">
        <div className="text-center space-y-4 py-12">
          <h2 className="text-2xl font-bold text-foreground">Vendor Not Found</h2>
          <Button onClick={() => navigate("/vendor")}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Vendor
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="vendor-details-container animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <Button
          variant="ghost"
          className="text-[#2563eb] hover:bg-blue-50"
          onClick={() => navigate("/vendor")}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Vendor
        </Button>
        <Badge className="bg-red-100 text-red-800 border-red-300 border px-3 py-1 text-sm">
          Rejected
        </Badge>
      </div>

      <div className="vendor-details-wrapper">
        <div className="vendor-header rounded-[12px] overflow-hidden shadow-md">
          <div className="bg-gradient-to-r from-[#60a5fa] to-[#3b82f6] text-white p-6 flex items-center gap-4">
            <div className="w-20 h-20 rounded-full overflow-hidden ring-4 ring-white flex-shrink-0">
              <img
                src={vendor.profilePicture}
                alt={vendor.businessName}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h1 className="text-2xl font-bold">{vendor.businessName}</h1>
              <p className="text-sm opacity-90 mt-1">
                Rejected vendor - Complete information and documents
              </p>
              <div className="text-sm opacity-90 mt-2">
                {vendor.city} · {vendor.category}
              </div>
            </div>
          </div>
        </div>

        <div className="vendor-content mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <Card className="p-6 rounded-lg shadow-sm border-border">
              <h2 className="text-lg font-semibold mb-4 text-foreground">
                Vendor Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-xs font-medium text-muted-foreground">
                    Business Name
                  </label>
                  <p className="text-lg font-medium text-foreground mt-2">
                    {vendor.businessName}
                  </p>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground">
                    Contact Person
                  </label>
                  <p className="text-lg font-medium text-foreground mt-2">
                    {vendor.personName}
                  </p>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground">
                    Category
                  </label>
                  <p className="text-lg font-medium text-foreground mt-2">
                    {vendor.category}
                  </p>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground">
                    City
                  </label>
                  <p className="text-lg font-medium text-foreground mt-2">
                    {vendor.city}
                  </p>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground">
                    Email Address
                  </label>
                  <p className="text-lg font-medium text-foreground mt-2">
                    {vendor.email}
                  </p>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground">
                    Phone Number
                  </label>
                  <p className="text-lg font-medium text-foreground mt-2">
                    {vendor.phoneNumber}
                  </p>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground">
                    Rejected At
                  </label>
                  <p className="text-lg font-medium text-foreground mt-2">
                    {vendor.rejectedAt
                      ? new Date(vendor.rejectedAt).toLocaleDateString()
                      : "—"}
                  </p>
                </div>
              </div>
            </Card>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-3 text-foreground">Documents</h3>
            <p className="text-sm text-muted-foreground mb-4">
              View and download vendor documents
            </p>
            <div className="space-y-3">
              {vendor.panCard && (
                <div className="flex items-center justify-between p-3 rounded-lg bg-gradient-to-r from-blue-50 to-white border border-blue-200 hover:shadow-lg transition-shadow duration-150">
                  <div>
                    <div className="text-sm font-medium text-foreground">PAN Card</div>
                    <div className="text-xs text-muted-foreground">
                      {vendor.panCard.name}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => window.open(vendor.panCard.url || "#", "_blank")}
                      aria-label="View PAN"
                    >
                      <FileText className="h-5 w-5 text-[#2563eb]" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => console.log(`Downloading ${vendor.panCard.name}`)}
                      aria-label="Download PAN"
                    >
                      <Download className="h-5 w-5 text-[#2563eb]" />
                    </Button>
                  </div>
                </div>
              )}

              {vendor.registrationDoc && (
                <div className="flex items-center justify-between p-3 rounded-lg bg-gradient-to-r from-blue-50 to-white border border-blue-200 hover:shadow-lg transition-shadow duration-150">
                  <div>
                    <div className="text-sm font-medium text-foreground">
                      Registration/Ownership
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {vendor.registrationDoc.name}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => window.open(vendor.registrationDoc.url || "#", "_blank")}
                      aria-label="View Registration"
                    >
                      <FileText className="h-5 w-5 text-[#2563eb]" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => console.log(`Downloading ${vendor.registrationDoc.name}`)}
                      aria-label="Download Registration"
                    >
                      <Download className="h-5 w-5 text-[#2563eb]" />
                    </Button>
                  </div>
                </div>
              )}

              {vendor.gstCertificate && (
                <div className="flex items-center justify-between p-3 rounded-lg bg-gradient-to-r from-blue-50 to-white border border-blue-200 hover:shadow-lg transition-shadow duration-150">
                  <div>
                    <div className="text-sm font-medium text-foreground">GST/VAT Certificate</div>
                    <div className="text-xs text-muted-foreground">
                      {vendor.gstCertificate.name}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => window.open(vendor.gstCertificate.url || "#", "_blank")}
                      aria-label="View GST"
                    >
                      <FileText className="h-5 w-5 text-[#2563eb]" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => console.log(`Downloading ${vendor.gstCertificate.name}`)}
                      aria-label="Download GST"
                    >
                      <Download className="h-5 w-5 text-[#2563eb]" />
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
