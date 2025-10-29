import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, AlertCircle, CheckCircle, Paperclip, Clock } from "lucide-react";

export default function VendorTicketDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const ticketsDatabase = {
    1: {
      id: 1,
      vendorId: "V001",
      title: "Service registration issue",
      description: "Unable to register new service. The form submission fails with error code 500.",
      priority: "high",
      attachment: true,
      status: "open",
      createdDate: "2025-10-20",
      lastUpdated: "2025-10-22",
    },
    2: {
      id: 2,
      vendorId: "V002",
      title: "Payment not processed",
      description: "Payment transaction was initiated but not completed. Amount still charged from account.",
      priority: "high",
      attachment: false,
      status: "open",
      createdDate: "2025-10-21",
      lastUpdated: "2025-10-22",
    },
    3: {
      id: 3,
      vendorId: "V003",
      title: "Update service details",
      description: "Need to update service information and pricing details.",
      priority: "normal",
      attachment: true,
      status: "closed",
      createdDate: "2025-10-15",
      lastUpdated: "2025-10-18",
    },
    4: {
      id: 4,
      vendorId: "V004",
      title: "Profile picture not updating",
      description: "Profile picture upload fails. Tried multiple formats but none work.",
      priority: "low",
      attachment: false,
      status: "closed",
      createdDate: "2025-10-10",
      lastUpdated: "2025-10-14",
    },
    5: {
      id: 5,
      vendorId: "V005",
      title: "Service verification delay",
      description: "Service verification process is taking longer than expected. Waiting for approval.",
      priority: "normal",
      attachment: true,
      status: "open",
      createdDate: "2025-10-19",
      lastUpdated: "2025-10-21",
    },
  };

  const ticketId = parseInt(id || "0");
  const ticket = ticketsDatabase[ticketId];

  if (!ticket) {
    return (
      <div className="space-y-6 animate-fade-in">
        <button
          onClick={() => navigate("/tickets/vendor")}
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Tickets
        </button>
        <Card className="p-8 text-center">
          <p className="text-muted-foreground">Ticket not found</p>
        </Card>
      </div>
    );
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800 border-red-300";
      case "normal":
        return "bg-blue-100 text-blue-800 border-blue-300";
      case "low":
        return "bg-cyan-100 text-cyan-800 border-cyan-300";
      default:
        return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  const getStatusIcon = (status) => {
    return status === "open" ? (
      <AlertCircle className="h-5 w-5 text-red-500" />
    ) : (
      <CheckCircle className="h-5 w-5 text-green-500" />
    );
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <button
        onClick={() => navigate("/tickets/vendor")}
        className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium mb-4"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Vendor Tickets
      </button>

      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">{ticket.title}</h1>
        <p className="text-muted-foreground">
          Ticket ID: {ticket.id} | Vendor ID: {ticket.vendorId}
        </p>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <Card className="border-border shadow-soft p-6 bg-gradient-to-br from-blue-50 to-white">
          <h3 className="text-sm font-medium text-muted-foreground mb-2">Priority</h3>
          <Badge className={`${getPriorityColor(ticket.priority)} border text-lg py-2 px-3`}>
            {ticket.priority.charAt(0).toUpperCase() + ticket.priority.slice(1)}
          </Badge>
        </Card>

        <Card className="border-border shadow-soft p-6 bg-gradient-to-br from-blue-50 to-white">
          <h3 className="text-sm font-medium text-muted-foreground mb-2">Status</h3>
          <div className="flex items-center gap-2 text-lg font-semibold">
            {getStatusIcon(ticket.status)}
            <span className="capitalize">{ticket.status === "open" ? "Open" : "Closed"}</span>
          </div>
        </Card>

        <Card className="border-border shadow-soft p-6 bg-gradient-to-br from-blue-50 to-white">
          <h3 className="text-sm font-medium text-muted-foreground mb-2">Attachment</h3>
          <div className="flex items-center gap-2 text-lg font-semibold">
            {ticket.attachment ? (
              <>
                <Paperclip className="h-5 w-5 text-blue-600" />
                <span>Available</span>
              </>
            ) : (
              <span className="text-muted-foreground">None</span>
            )}
          </div>
        </Card>
      </div>

      <Card className="border-border shadow-soft p-6 bg-gradient-to-br from-blue-50 to-white">
        <h2 className="text-xl font-bold text-foreground mb-4">Description</h2>
        <p className="text-foreground leading-relaxed">{ticket.description}</p>
      </Card>

      <div className="grid grid-cols-2 gap-6">
        <Card className="border-border shadow-soft p-6 bg-gradient-to-br from-blue-50 to-white">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="h-5 w-5 text-blue-600" />
            <h3 className="font-semibold text-foreground">Created</h3>
          </div>
          <p className="text-muted-foreground">{formatDate(ticket.createdDate)}</p>
        </Card>

        <Card className="border-border shadow-soft p-6 bg-gradient-to-br from-blue-50 to-white">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="h-5 w-5 text-blue-600" />
            <h3 className="font-semibold text-foreground">Last Updated</h3>
          </div>
          <p className="text-muted-foreground">{formatDate(ticket.lastUpdated)}</p>
        </Card>
      </div>

      <div className="flex gap-3">
        <Button className="bg-gradient-to-br from-[#3b82f6] to-[#1d4ed8] hover:from-[#3b82f6] hover:to-[#1e40af] text-white">
          {ticket.status === "open" ? "Close Ticket" : "Reopen Ticket"}
        </Button>
        <Button variant="outline" className="border-border hover:bg-blue-50">
          Add Comment
        </Button>
      </div>
    </div>
  );
}
