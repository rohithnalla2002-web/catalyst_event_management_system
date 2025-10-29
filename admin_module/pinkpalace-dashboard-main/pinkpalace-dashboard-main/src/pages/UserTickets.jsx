import React, { useState } from "react";
import { AlertCircle, CheckCircle, Paperclip } from "lucide-react";
import "../styles/tickets.css";

const UserTickets = () => {
  const userTicketsData = [
    {
      id: 1,
      ticketId: "UTK001",
      userId: "U001",
      title: "Booking confirmation not received",
      priority: "high",
      attachment: true,
      status: "open",
    },
    {
      id: 2,
      ticketId: "UTK002",
      userId: "U002",
      title: "Payment refund issue",
      priority: "high",
      attachment: false,
      status: "open",
    },
    {
      id: 3,
      ticketId: "UTK003",
      userId: "U003",
      title: "Account profile update",
      priority: "normal",
      attachment: true,
      status: "closed",
    },
    {
      id: 4,
      ticketId: "UTK004",
      userId: "U004",
      title: "Can't reset password",
      priority: "normal",
      attachment: false,
      status: "open",
    },
    {
      id: 5,
      ticketId: "UTK005",
      userId: "U005",
      title: "Event date changed",
      priority: "low",
      attachment: true,
      status: "closed",
    },
  ];

  const [priorityFilter, setPriorityFilter] = useState("all");
  const [tickets, setTickets] = useState(userTicketsData);

  const filteredTickets =
    priorityFilter === "all"
      ? tickets
      : tickets.filter((t) => t.priority === priorityFilter);

  const handleToggleStatus = (ticketId) => {
    setTickets(
      tickets.map((ticket) =>
        ticket.id === ticketId
          ? {
              ...ticket,
              status: ticket.status === "open" ? "closed" : "open",
            }
          : ticket
      )
    );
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
      <AlertCircle className="h-4 w-4 text-red-500" />
    ) : (
      <CheckCircle className="h-4 w-4 text-green-500" />
    );
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">User Tickets</h1>
        <p className="text-gray-500">Manage user support tickets</p>
      </div>

      {/* Priority Filter Buttons */}
      <div className="p-4 border border-gray-200 shadow rounded-lg">
        <div className="flex gap-2">
          <button
            onClick={() => setPriorityFilter("all")}
            className={`px-3 py-1 rounded text-sm font-medium ${
              priorityFilter === "all"
                ? "bg-blue-600 text-white"
                : "border border-gray-300 hover:bg-gray-100"
            }`}
          >
            All
          </button>
          <button
            onClick={() => setPriorityFilter("high")}
            className={`px-3 py-1 rounded text-sm font-medium ${
              priorityFilter === "high"
                ? "bg-red-600 text-white"
                : "border border-gray-300 hover:bg-gray-100"
            }`}
          >
            High
          </button>
          <button
            onClick={() => setPriorityFilter("normal")}
            className={`px-3 py-1 rounded text-sm font-medium ${
              priorityFilter === "normal"
                ? "bg-blue-600 text-white"
                : "border border-gray-300 hover:bg-gray-100"
            }`}
          >
            Normal
          </button>
          <button
            onClick={() => setPriorityFilter("low")}
            className={`px-3 py-1 rounded text-sm font-medium ${
              priorityFilter === "low"
                ? "bg-cyan-600 text-white"
                : "border border-gray-300 hover:bg-gray-100"
            }`}
          >
            Low
          </button>
        </div>
      </div>

      {/* Tickets Table */}
      <div className="border border-gray-200 shadow rounded-lg overflow-hidden">
        <table className="w-full border-collapse">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 text-left font-semibold">Ticket ID</th>
              <th className="px-4 py-2 text-left font-semibold">User ID</th>
              <th className="px-4 py-2 text-left font-semibold">Title</th>
              <th className="px-4 py-2 text-left font-semibold">Priority</th>
              <th className="px-4 py-2 text-center font-semibold">Attachment</th>
              <th className="px-4 py-2 text-center font-semibold">Status</th>
              <th className="px-4 py-2 text-center font-semibold">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredTickets.map((ticket) => (
              <tr
                key={ticket.id}
                className="hover:bg-gray-50 transition-colors border-b"
              >
                <td className="px-4 py-2 font-medium text-blue-600">
                  {ticket.ticketId}
                </td>
                <td className="px-4 py-2 font-medium">{ticket.userId}</td>
                <td className="px-4 py-2">{ticket.title}</td>
                <td className="px-4 py-2">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-sm border ${getPriorityColor(
                      ticket.priority
                    )}`}
                  >
                    {ticket.priority.charAt(0).toUpperCase() +
                      ticket.priority.slice(1)}
                  </span>
                </td>
                <td className="px-4 py-2 text-center">
                  {ticket.attachment ? (
                    <Paperclip className="h-4 w-4 text-blue-500 inline-block" />
                  ) : (
                    <span className="text-gray-400">-</span>
                  )}
                </td>
                <td className="px-4 py-2 text-center">
                  <div className="flex items-center justify-center gap-2">
                    {getStatusIcon(ticket.status)}
                    <span className="capitalize text-sm">
                      {ticket.status === "open" ? "Open" : "Closed"}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-2 text-center">
                  <button
                    onClick={() => handleToggleStatus(ticket.id)}
                    className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                  >
                    {ticket.status === "open" ? "Close" : "Reopen"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserTickets;
