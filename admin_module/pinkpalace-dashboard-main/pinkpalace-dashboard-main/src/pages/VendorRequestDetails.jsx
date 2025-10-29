import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Eye, Download } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

const sampleRequests = [
  {
    id: 1,
    businessName: "Royal Caterers",
    personName: "Rajesh Kumar",
    category: "Catering",
    email: "royal@caterers.com",
    phoneNumber: "+91 98765 43210",
    city: "Mumbai",
    memberSince: "2021-06-15",
    profilePicture:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80",
    panCard: { name: "pan_card_royal.pdf", url: "#" },
    registrationDoc: { name: "registration_royal.pdf", url: "#" },
    gstCertificate: { name: "gst_certificate_royal.pdf", url: "#" },
  },
  {
    id: 2,
    businessName: "Dream Decorators",
    personName: "Priya Singh",
    category: "Decoration",
    email: "dream@decorators.com",
    phoneNumber: "+91 98765 43211",
    city: "Delhi",
    memberSince: "2023-01-10",
    profilePicture:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop&q=80",
    panCard: { name: "pan_card_dream.pdf", url: "#" },
    registrationDoc: { name: "registration_dream.pdf", url: "#" },
    gstCertificate: { name: "gst_certificate_dream.pdf", url: "#" },
  },
];

export default function VendorRequestDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const formatMemberSince = (dateStr) => {
    if (!dateStr) return "—";
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString(undefined, { year: "numeric", month: "long" });
    } catch {
      return dateStr;
    }
  };

  const vendorId = parseInt(id || "0");
  const vendor = sampleRequests.find((v) => v.id === vendorId) || sampleRequests[0];

  const handleAccept = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    setLoading(false);
    toast({ title: "Vendor request accepted", description: "Vendor has been moved to approved vendors." });
    navigate("/vendor/requests");
  };

  const handleReject = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    setLoading(false);
    toast({ title: "Vendor request rejected", description: "Vendor request was rejected.", variant: "destructive" });
    navigate("/vendor/requests");
  };

  const handleViewDoc = (url) => {
    window.open(url || "#", "_blank");
  };

  const handleDownload = (name) => {
    console.log("Download", name);
    toast({ title: "Download started", description: name });
  };

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-blue-50 via-blue-100 to-blue-200">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <div className="flex justify-end items-center gap-3">
            <Button
              className="h-10 px-5 rounded-lg bg-gradient-to-br from-[#1a237e] to-[#283593] text-white shadow-md hover:scale-[1.02] transform transition duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1a237e]"
              onClick={handleAccept}
              disabled={loading}
            >
              {loading ? "Processing..." : "Accept"}
            </Button>

            <Button
              className="h-10 px-4 rounded-lg bg-gradient-to-br from-red-600 to-red-500 text-white shadow-md hover:scale-[1.02] transform transition duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
              onClick={handleReject}
              disabled={loading}
            >
              Reject
            </Button>
          </div>

          <div className="mt-4">
            <Button variant="ghost" className="text-[#1a237e] hover:bg-blue-50" onClick={() => navigate("/vendor/requests")}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Vendor Request
            </Button>
          </div>
        </div>

        <Card className="p-6 rounded-[16px] shadow-lg bg-white/95 border border-transparent">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-20 h-20 rounded-full overflow-hidden bg-gray-100 ring-2 ring-blue-50">
                  <img src={vendor.profilePicture} alt={vendor.businessName} className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-xl font-semibold">{vendor.businessName}</h2>
                    <Badge variant="secondary">{vendor.category}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">Submitted Vendor Request</p>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="text-xs text-muted-foreground">Contact Person</div>
                  <div className="font-medium">{vendor.personName}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Category</div>
                  <div className="font-medium">{vendor.category}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Email</div>
                  <div className="font-medium">{vendor.email}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Phone</div>
                  <div className="font-medium">{vendor.phoneNumber}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">City</div>
                  <div className="font-medium">{vendor.city}</div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-3">Documents</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-md bg-white border hover:shadow-md transition-shadow duration-150">
                  <div>
                    <div className="text-sm font-medium">PAN Card</div>
                    <div className="text-xs text-muted-foreground">{vendor.panCard?.name}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" onClick={() => handleViewDoc(vendor.panCard?.url || "#")}>
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => handleDownload(vendor.panCard?.name || "pan.pdf")}>
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 rounded-md bg-white border hover:shadow-md transition-shadow duration-150">
                  <div>
                    <div className="text-sm font-medium">Registration / Ownership Document</div>
                    <div className="text-xs text-muted-foreground">{vendor.registrationDoc?.name}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" onClick={() => handleViewDoc(vendor.registrationDoc?.url || "#")}>
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => handleDownload(vendor.registrationDoc?.name || "registration.pdf")}>
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 rounded-md bg-white border hover:shadow-md transition-shadow duration-150">
                  <div>
                    <div className="text-sm font-medium">GST / VAT Certificate</div>
                    <div className="text-xs text-muted-foreground">{vendor.gstCertificate?.name}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" onClick={() => handleViewDoc(vendor.gstCertificate?.url || "#")}>
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => handleDownload(vendor.gstCertificate?.name || "gst.pdf")}>
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
