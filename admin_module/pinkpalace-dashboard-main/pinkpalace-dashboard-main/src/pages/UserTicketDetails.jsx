import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, AlertCircle, CheckCircle, Paperclip, Clock } from "lucide-react";

const UserTicketDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const ticketsDatabase = {
    1: {
      id: 1,
      userId: "U001",
      title: "Booking confirmation not received",
      description:
        "I made a booking but didn't receive the confirmation email. Transaction was debited from my account.",
      priority: "high",
      attachment: true,
      status: "open",
      createdDate: "2025-10-20",
      lastUpdated: "2025-10-22",
    },
    2: {
      id: 2,
      userId: "U002",
      title: "Payment refund issue",
      description:
        "Requested refund 5 days ago but it hasn't been processed. Need urgent assistance.",
      priority: "high",
      attachment: false,
      status: "open",
      createdDate: "2025-10-21",
      lastUpdated: "2025-10-22",
    },
    3: {
      id: 3,
      userId: "U003",
      title: "Account profile update",
      description:
        "Updated profile information but changes are not reflecting in the app.",
      priority: "normal",
      attachment: true,
      status: "closed",
      createdDate: "2025-10-15",
      lastUpdated: "2025-10-18",
    },
    4: {
      id: 4,
      userId: "U004",
      title: "Can't reset password",
      description:
        "Password reset link not working. Tried multiple times but no email received.",
      priority: "normal",
      attachment: false,
      status: "open",
      createdDate: "2025-10-19",
      lastUpdated: "2025-10-21",
    },
    5: {
      id: 5,
      userId: "U005",
      title: "Event date changed",
      description:
        "Event date has been changed but the new date is not reflected in my bookings.",
      priority: "low",
      attachment: true,
      status: "closed",
      createdDate: "2025-10-10",
      lastUpdated: "2025-10-14",
    },
  };

  const ticketId = parseInt(id || "0");
  const ticket = ticketsDatabase[ticketId];

  if (!ticket) {
    return (
      <div className="space-y-6 animate-fade-in">
        <button
          onClick={() => navigate("/tickets/user")}
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Tickets
        </button>
        <div className="p-8 text-center border rounded-lg bg-white shadow">
          <p className="text-gray-500">Ticket not found</p>
        </div>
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
        onClick={() => navigate("/tickets/user")}
        className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium mb-4"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to User Tickets
      </button>

      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{ticket.title}</h1>
        <p className="text-gray-500">
          Ticket ID: {ticket.id} | User ID: {ticket.userId}
        </p>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="border border-gray-200 shadow rounded-lg p-6 bg-gradient-to-br from-blue-50 to-white">
          <h3 className="text-sm font-medium text-gray-500 mb-2">Priority</h3>
          <span
            className={`border px-3 py-2 text-lg rounded-full ${getPriorityColor(
              ticket.priority
            )}`}
          >
            {ticket.priority.charAt(0).toUpperCase() + ticket.priority.slice(1)}
          </span>
        </div>

        <div className="border border-gray-200 shadow rounded-lg p-6 bg-gradient-to-br from-blue-50 to-white">
          <h3 className="text-sm font-medium text-gray-500 mb-2">Status</h3>
          <div className="flex items-center gap-2 text-lg font-semibold">
            {getStatusIcon(ticket.status)}
            <span className="capitalize">
              {ticket.status === "open" ? "Open" : "Closed"}
            </span>
          </div>
        </div>

        <div className="border border-gray-200 shadow rounded-lg p-6 bg-gradient-to-br from-blue-50 to-white">
          <h3 className="text-sm font-medium text-gray-500 mb-2">Attachment</h3>
          <div className="flex items-center gap-2 text-lg font-semibold">
            {ticket.attachment ? (
              <>
                <Paperclip className="h-5 w-5 text-blue-600" />
                <span>Available</span>
              </>
            ) : (
              <span className="text-gray-400">None</span>
            )}
          </div>
        </div>
      </div>

      <div className="border border-gray-200 shadow rounded-lg p-6 bg-gradient-to-br from-blue-50 to-white">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Description</h2>
        <p className="text-gray-800 leading-relaxed">{ticket.description}</p>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="border border-gray-200 shadow rounded-lg p-6 bg-gradient-to-br from-blue-50 to-white">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="h-5 w-5 text-blue-600" />
            <h3 className="font-semibold text-gray-900">Created</h3>
          </div>
          <p className="text-gray-500">{formatDate(ticket.createdDate)}</p>
        </div>

        <div className="border border-gray-200 shadow rounded-lg p-6 bg-gradient-to-br from-blue-50 to-white">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="h-5 w-5 text-blue-600" />
            <h3 className="font-semibold text-gray-900">Last Updated</h3>
          </div>
          <p className="text-gray-500">{formatDate(ticket.lastUpdated)}</p>
        </div>
      </div>

      <div className="flex gap-3">
        <button className="bg-gradient-to-br from-blue-500 to-blue-800 hover:from-blue-600 hover:to-blue-900 text-white px-4 py-2 rounded-md">
          {ticket.status === "open" ? "Close Ticket" : "Reopen Ticket"}
        </button>
        <button className="border border-gray-300 hover:bg-blue-50 px-4 py-2 rounded-md">
          Add Comment
        </button>
      </div>
    </div>
  );
};

export default UserTicketDetails;
