import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileText } from "lucide-react";
import "../styles/tickets.css";

export default function Tickets() {
  const sampleTickets = [
    { id: 1, vendorId: 5, title: "Venue booking overlap", priority: "High", attachment: "conflict_screenshot.png", status: "Open" },
    { id: 2, vendorId: 2, title: "Document upload failed", priority: "Normal", attachment: "error_log.txt", status: "Closed" },
    { id: 3, vendorId: 3, title: "GST number mismatch", priority: "Low", attachment: "gst_certificate.pdf", status: "Open" },
    { id: 4, vendorId: 1, title: "Profile picture not updating", priority: "Normal", status: "Open" },
  ];

  const [tickets, setTickets] = useState(sampleTickets);
  const [priorityFilter, setPriorityFilter] = useState("All");

  const toggleStatus = (id) => {
    setTickets((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, status: t.status === "Open" ? "Closed" : "Open" } : t
      )
    );
  };

  const filteredTickets =
    priorityFilter === "All"
      ? tickets
      : tickets.filter((t) => t.priority === priorityFilter);

  return (
    <div className="tickets-container">
      <div className="tickets-wrapper">
        <div className="tickets-header">
          <div className="header-content">
            <h2>Tickets</h2>
            <p>Manage support tickets submitted by vendors</p>
          </div>
        </div>

        <div className="tickets-content">
          <div className="filter-section">
            <h3 className="filter-title">Filter by Priority</h3>
            <div className="filter-buttons">
              <button
                className={`filter-btn ${priorityFilter === "All" ? "active" : ""}`}
                onClick={() => setPriorityFilter("All")}
              >
                All
              </button>
              <button
                className={`filter-btn priority-high ${
                  priorityFilter === "High" ? "active" : ""
                }`}
                onClick={() => setPriorityFilter("High")}
              >
                High
              </button>
              <button
                className={`filter-btn priority-normal ${
                  priorityFilter === "Normal" ? "active" : ""
                }`}
                onClick={() => setPriorityFilter("Normal")}
              >
                Normal
              </button>
              <button
                className={`filter-btn priority-low ${
                  priorityFilter === "Low" ? "active" : ""
                }`}
                onClick={() => setPriorityFilter("Low")}
              >
                Low
              </button>
            </div>
          </div>

          <Card className="p-4 tickets-table-card">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Vendor ID</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Attachment</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Action</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {filteredTickets.map((t) => (
                  <TableRow key={t.id}>
                    <TableCell className="font-medium text-slate-800">
                      {t.vendorId}
                    </TableCell>
                    <TableCell>{t.title}</TableCell>
                    <TableCell>
                      {t.priority === "High" ? (
                        <Badge className="bg-red-100 text-red-700">High</Badge>
                      ) : t.priority === "Normal" ? (
                        <Badge className="bg-blue-100 text-blue-700">Normal</Badge>
                      ) : (
                        <Badge className="bg-sky-100 text-sky-700">Low</Badge>
                      )}
                    </TableCell>
                    <TableCell>
                      {t.attachment ? (
                        <Button variant="ghost" size="sm" asChild>
                          <a
                            href="#"
                            onClick={(e) => e.preventDefault()}
                            className="flex items-center gap-2 text-[#2563eb]"
                          >
                            <FileText className="h-4 w-4" />
                            <span className="text-sm">{t.attachment}</span>
                          </a>
                        </Button>
                      ) : (
                        <span className="text-sm text-muted-foreground">—</span>
                      )}
                    </TableCell>
                    <TableCell>
                      {t.status === "Open" ? (
                        <Badge className="bg-white/10 text-[#2563eb] border border-[#bfdbfe]">
                          Open
                        </Badge>
                      ) : (
                        <Badge className="bg-gray-100 text-gray-700">Closed</Badge>
                      )}
                    </TableCell>
                    <TableCell>
                      {t.status === "Open" ? (
                        <Button
                          size="sm"
                          className="bg-gradient-to-br from-[#60a5fa] to-[#3b82f6] text-white hover:opacity-95"
                          onClick={() => toggleStatus(t.id)}
                        >
                          Close
                        </Button>
                      ) : (
                        <Button
                          size="sm"
                          className="bg-gradient-to-br from-[#60a5fa] to-[#3b82f6] text-white hover:opacity-95"
                          onClick={() => toggleStatus(t.id)}
                        >
                          Reopen
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </div>
      </div>
    </div>
  );
}
