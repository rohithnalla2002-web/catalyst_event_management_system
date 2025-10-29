import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, CheckCircle, Paperclip } from "lucide-react";
import "../styles/tickets.css";

export default function VendorTickets() {
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [tickets, setTickets] = useState([
    {
      id: 1,
      ticketId: "VTK001",
      vendorId: "V001",
      title: "Service registration issue",
      priority: "high",
      attachment: true,
      status: "open",
    },
    {
      id: 2,
      ticketId: "VTK002",
      vendorId: "V002",
      title: "Payment not processed",
      priority: "high",
      attachment: false,
      status: "open",
    },
    {
      id: 3,
      ticketId: "VTK003",
      vendorId: "V003",
      title: "Update service details",
      priority: "normal",
      attachment: true,
      status: "closed",
    },
    {
      id: 4,
      ticketId: "VTK004",
      vendorId: "V004",
      title: "Profile picture not updating",
      priority: "low",
      attachment: false,
      status: "closed",
    },
    {
      id: 5,
      ticketId: "VTK005",
      vendorId: "V005",
      title: "Service verification delay",
      priority: "normal",
      attachment: true,
      status: "open",
    },
  ]);

  const filteredTickets =
    priorityFilter === "all"
      ? tickets
      : tickets.filter((t) => t.priority === priorityFilter);

  const handleToggleStatus = (ticketId) => {
    setTickets(
      tickets.map((ticket) =>
        ticket.id === ticketId
          ? { ...ticket, status: ticket.status === "open" ? "closed" : "open" }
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
        <h1 className="text-3xl font-bold text-foreground mb-2">
          Vendor Tickets
        </h1>
        <p className="text-muted-foreground">
          Manage vendor support tickets
        </p>
      </div>

      <Card className="p-4 border-border shadow-soft">
        <div className="flex gap-2">
          <Button
            variant={priorityFilter === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => setPriorityFilter("all")}
            className={
              priorityFilter === "all"
                ? "bg-gradient-to-br from-[#3b82f6] to-[#1d4ed8]"
                : ""
            }
          >
            All
          </Button>
          <Button
            variant={priorityFilter === "high" ? "default" : "outline"}
            size="sm"
            onClick={() => setPriorityFilter("high")}
            className={
              priorityFilter === "high"
                ? "bg-red-600 hover:bg-red-700"
                : ""
            }
          >
            High
          </Button>
          <Button
            variant={priorityFilter === "normal" ? "default" : "outline"}
            size="sm"
            onClick={() => setPriorityFilter("normal")}
            className={
              priorityFilter === "normal"
                ? "bg-gradient-to-br from-[#3b82f6] to-[#1d4ed8]"
                : ""
            }
          >
            Normal
          </Button>
          <Button
            variant={priorityFilter === "low" ? "default" : "outline"}
            size="sm"
            onClick={() => setPriorityFilter("low")}
            className={
              priorityFilter === "low"
                ? "bg-cyan-600 hover:bg-cyan-700"
                : ""
            }
          >
            Low
          </Button>
        </div>
      </Card>

      <Card className="border-border shadow-soft overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="font-semibold">Ticket ID</TableHead>
              <TableHead className="font-semibold">Vendor ID</TableHead>
              <TableHead className="font-semibold">Title</TableHead>
              <TableHead className="font-semibold">Priority</TableHead>
              <TableHead className="font-semibold text-center">
                Attachment
              </TableHead>
              <TableHead className="font-semibold text-center">Status</TableHead>
              <TableHead className="font-semibold text-center">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredTickets.map((ticket) => (
              <TableRow
                key={ticket.id}
                className="hover:bg-accent/50 transition-colors"
              >
                <TableCell className="font-medium text-primary">
                  {ticket.ticketId}
                </TableCell>
                <TableCell className="font-medium">
                  {ticket.vendorId}
                </TableCell>
                <TableCell>{ticket.title}</TableCell>
                <TableCell>
                  <Badge
                    className={`${getPriorityColor(ticket.priority)} border`}
                  >
                    {ticket.priority.charAt(0).toUpperCase() +
                      ticket.priority.slice(1)}
                  </Badge>
                </TableCell>
                <TableCell className="text-center">
                  {ticket.attachment ? (
                    <Paperclip className="h-4 w-4 text-blue-500 mx-auto" />
                  ) : (
                    <span className="text-muted-foreground">-</span>
                  )}
                </TableCell>
                <TableCell className="text-center">
                  <div className="flex items-center justify-center gap-2">
                    {getStatusIcon(ticket.status)}
                    <span className="capitalize text-sm">
                      {ticket.status === "open" ? "Open" : "Closed"}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="text-center">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="hover:bg-blue-100 hover:text-blue-600 text-blue-600"
                    onClick={() => handleToggleStatus(ticket.id)}
                  >
                    {ticket.status === "open" ? "Close" : "Reopen"}
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
