import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Download, FileText } from "lucide-react";
import "../styles/vendor-details.css";

const vendorDatabase = {
  1: {
    id: 1,
    businessName: "Royal Caterers",
    personName: "Rajesh Kumar",
    category: "Catering",
    email: "royal@caterers.com",
    phoneNumber: "+91 98765 43210",
    city: "Mumbai",
    memberSince: "2019-04-12",
    profilePicture: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    panCard: { name: "pan_card_royal.pdf", url: "#" },
    registrationDoc: { name: "registration_royal.pdf", url: "#" },
    gstCertificate: { name: "gst_certificate_royal.pdf", url: "#" },
  },
  2: {
    id: 2,
    businessName: "Dream Decorators",
    personName: "Priya Singh",
    category: "Decoration",
    email: "dream@decorators.com",
    phoneNumber: "+91 98765 43211",
    city: "Delhi",
    memberSince: "2020-08-05",
    profilePicture: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
    panCard: { name: "pan_card_dream.pdf", url: "#" },
    registrationDoc: { name: "registration_dream.pdf", url: "#" },
    gstCertificate: { name: "gst_certificate_dream.pdf", url: "#" },
  },
  3: {
    id: 3,
    businessName: "Snap Photography",
    personName: "Arun Patel",
    category: "Photography",
    email: "snap@photo.com",
    phoneNumber: "+91 98765 43212",
    city: "Bangalore",
    memberSince: "2021-01-20",
    profilePicture: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
    panCard: { name: "pan_card_snap.pdf", url: "#" },
    registrationDoc: { name: "registration_snap.pdf", url: "#" },
    gstCertificate: { name: "gst_certificate_snap.pdf", url: "#" },
  },
  4: {
    id: 4,
    businessName: "Melody Music Events",
    personName: "Vikram Singh",
    category: "Music",
    email: "melody@music.com",
    phoneNumber: "+91 98765 43213",
    city: "Pune",
    memberSince: "2018-11-02",
    profilePicture: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    panCard: { name: "pan_card_melody.pdf", url: "#" },
    registrationDoc: { name: "registration_melody.pdf", url: "#" },
    gstCertificate: { name: "gst_certificate_melody.pdf", url: "#" },
  },
  5: {
    id: 5,
    businessName: "Elite Venue Halls",
    personName: "Neha Sharma",
    category: "Venue",
    email: "elite@venue.com",
    phoneNumber: "+91 98765 43214",
    city: "Hyderabad",
    memberSince: "2022-06-18",
    profilePicture: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
    panCard: { name: "pan_card_elite.pdf", url: "#" },
    registrationDoc: { name: "registration_elite.pdf", url: "#" },
    gstCertificate: { name: "gst_certificate_elite.pdf", url: "#" },
  },
};

export default function VendorDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const vendorId = parseInt(id || "1");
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
      <Button
        variant="ghost"
        className="mb-6 text-[#2563eb] hover:bg-blue-50"
        onClick={() => navigate("/vendor")}
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Vendor
      </Button>

      <div className="vendor-details-wrapper">
        {/* Header */}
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
              <p className="text-sm opacity-90 mt-1">Complete vendor information and documents</p>
              <div className="text-sm opacity-90 mt-2">
                {vendor.city} · {vendor.category}
              </div>
            </div>
          </div>
        </div>

        <div className="vendor-content mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <Card className="p-6 rounded-lg shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-muted-foreground">Business Name</label>
                  <p className="text-lg font-medium text-slate-800">{vendor.businessName}</p>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground">Contact Person</label>
                  <p className="text-lg font-medium text-slate-800">{vendor.personName}</p>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground">Category</label>
                  <p className="text-lg font-medium text-slate-800">{vendor.category}</p>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground">City</label>
                  <p className="text-lg font-medium text-slate-800">{vendor.city}</p>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground">Member Since</label>
                  <p className="text-lg font-medium text-slate-800">
                    {vendor.memberSince
                      ? new Date(vendor.memberSince).toLocaleDateString()
                      : "—"}
                  </p>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground">Email Address</label>
                  <p className="text-lg font-medium text-slate-800">{vendor.email}</p>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground">Phone Number</label>
                  <p className="text-lg font-medium text-slate-800">{vendor.phoneNumber}</p>
                </div>
              </div>
            </Card>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-3">Documents</h3>
            <p className="text-sm text-muted-foreground mb-4">
              View and download vendor documents for verification
            </p>
            <div className="space-y-4">
              {["panCard", "registrationDoc", "gstCertificate"].map((key) => {
                const doc = vendor[key];
                if (!doc) return null;
                const labelMap = {
                  panCard: "PAN Card",
                  registrationDoc: "Registration/Ownership Document",
                  gstCertificate: "GST/VAT Registration Certificate",
                };
                return (
                  <div
                    key={key}
                    className="flex items-center justify-between p-3 rounded-lg bg-gradient-to-r from-blue-50 to-white border-l-4 border-l-[#bfdbfe] hover:shadow-lg transition-shadow duration-150"
                  >
                    <div>
                      <div className="text-sm font-medium text-slate-800">
                        {labelMap[key]}
                      </div>
                      <div className="text-xs text-muted-foreground">{doc.name}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => window.open(doc.url || "#", "_blank")}
                      >
                        <FileText className="h-5 w-5 text-[#2563eb]" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => console.log(`Downloading ${doc.name}`)}
                      >
                        <Download className="h-5 w-5 text-[#2563eb]" />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
