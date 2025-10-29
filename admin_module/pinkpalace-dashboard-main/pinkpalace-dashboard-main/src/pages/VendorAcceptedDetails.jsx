import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Download, FileText } from "lucide-react";
import "../styles/vendor-details.css";

export default function VendorAcceptedDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const vendorId = parseInt(id || "1");

  const vendorDatabase = {
    1: {
      id: 1,
      businessName: "Royal Caterers",
      personName: "Rajesh Kumar",
      category: "Catering",
      email: "royal@caterers.com",
      phoneNumber: "+91 98765 43210",
      city: "Mumbai",
      acceptedAt: "2024-10-15",
      profilePicture:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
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
      acceptedAt: "2024-10-10",
      profilePicture:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
      panCard: { name: "pan_card_dream.pdf", url: "#" },
      registrationDoc: { name: "registration_dream.pdf", url: "#" },
      gstCertificate: { name: "gst_certificate_dream.pdf", url: "#" },
    },
    4: {
      id: 4,
      businessName: "Melody Music Events",
      personName: "Vikram Singh",
      category: "Music",
      email: "melody@music.com",
      phoneNumber: "+91 98765 43213",
      city: "Pune",
      acceptedAt: "2024-10-05",
      profilePicture:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
      panCard: { name: "pan_card_melody.pdf", url: "#" },
      registrationDoc: { name: "registration_melody.pdf", url: "#" },
      gstCertificate: { name: "gst_certificate_melody.pdf", url: "#" },
    },
  };

  const vendor = vendorDatabase[vendorId];

  if (!vendor) {
    return (
      <div className="vendor-details-container">
        <div className="text-center space-y-4 py-12">
          <h2 className="text-2xl font-bold text-foreground">Vendor Not Found</h2>
          <button
            className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
            onClick={() => navigate("/vendor")}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Vendor
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="vendor-details-container animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <button
          className="flex items-center text-[#2563eb] hover:bg-blue-50 px-3 py-2 rounded-md"
          onClick={() => navigate("/vendor")}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Vendor
        </button>
        <span className="bg-green-100 text-green-800 border border-green-300 px-3 py-1 rounded text-sm font-medium">
          Accepted
        </span>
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
                Accepted vendor - Complete information and documents
              </p>
              <div className="text-sm opacity-90 mt-2">
                {vendor.city} · {vendor.category}
              </div>
            </div>
          </div>
        </div>

        <div className="vendor-content mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <div className="p-6 rounded-lg shadow-sm border">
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
                    Accepted At
                  </label>
                  <p className="text-lg font-medium text-foreground mt-2">
                    {vendor.acceptedAt
                      ? new Date(vendor.acceptedAt).toLocaleDateString()
                      : "—"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-3 text-foreground">
              Documents
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              View and download vendor documents
            </p>

            <div className="space-y-3">
              {vendor.panCard && (
                <div className="flex items-center justify-between p-3 rounded-lg bg-gradient-to-r from-blue-50 to-white border border-blue-200 hover:shadow-lg transition-shadow duration-150">
                  <div>
                    <div className="text-sm font-medium text-foreground">
                      PAN Card
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {vendor.panCard.name}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      className="p-2 rounded-md hover:bg-blue-100"
                      onClick={() => window.open(vendor.panCard.url, "_blank")}
                    >
                      <FileText className="h-5 w-5 text-[#2563eb]" />
                    </button>
                    <button
                      className="p-2 rounded-md hover:bg-blue-100"
                      onClick={() =>
                        console.log(`Downloading ${vendor.panCard.name}`)
                      }
                    >
                      <Download className="h-5 w-5 text-[#2563eb]" />
                    </button>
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
                    <button
                      className="p-2 rounded-md hover:bg-blue-100"
                      onClick={() =>
                        window.open(vendor.registrationDoc.url, "_blank")
                      }
                    >
                      <FileText className="h-5 w-5 text-[#2563eb]" />
                    </button>
                    <button
                      className="p-2 rounded-md hover:bg-blue-100"
                      onClick={() =>
                        console.log(`Downloading ${vendor.registrationDoc.name}`)
                      }
                    >
                      <Download className="h-5 w-5 text-[#2563eb]" />
                    </button>
                  </div>
                </div>
              )}

              {vendor.gstCertificate && (
                <div className="flex items-center justify-between p-3 rounded-lg bg-gradient-to-r from-blue-50 to-white border border-blue-200 hover:shadow-lg transition-shadow duration-150">
                  <div>
                    <div className="text-sm font-medium text-foreground">
                      GST/VAT Certificate
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {vendor.gstCertificate.name}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      className="p-2 rounded-md hover:bg-blue-100"
                      onClick={() =>
                        window.open(vendor.gstCertificate.url, "_blank")
                      }
                    >
                      <FileText className="h-5 w-5 text-[#2563eb]" />
                    </button>
                    <button
                      className="p-2 rounded-md hover:bg-blue-100"
                      onClick={() =>
                        console.log(
                          `Downloading ${vendor.gstCertificate.name}`
                        )
                      }
                    >
                      <Download className="h-5 w-5 text-[#2563eb]" />
                    </button>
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
