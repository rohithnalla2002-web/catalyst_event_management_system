import React from "react";
import { useNavigate } from "react-router-dom";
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
import { Eye } from "lucide-react";

export default function OngoingEvents() {
  const navigate = useNavigate();

  const ongoingEventsData = [
    {
      id: 6,
      eventName: "Annual Gala Dinner",
      clientName: "Sarah Williams",
      vendorName: "Luxury Catering Co",
      date: "2025-10-25",
    },
    {
      id: 7,
      eventName: "Music Festival",
      clientName: "Event Organizers Ltd",
      vendorName: "Harmony Band & Orchestra",
      date: "2025-10-25",
    },
    {
      id: 8,
      eventName: "Charity Auction",
      clientName: "Social Foundation",
      vendorName: "Grand Venue Rentals",
      date: "2025-10-25",
    },
    {
      id: 9,
      eventName: "Wedding Reception",
      clientName: "Robert Brown",
      vendorName: "Premium Catering",
      date: "2025-10-24",
    },
    {
      id: 10,
      eventName: "Tech Meetup",
      clientName: "Dev Community",
      vendorName: "Startup Hub",
      date: "2025-10-24",
    },
  ];

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Ongoing Events</h1>
        <p className="text-muted-foreground">View events currently in progress</p>
      </div>

      <Card className="border-border shadow-soft overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="font-semibold">Event Name</TableHead>
              <TableHead className="font-semibold">Client Name</TableHead>
              <TableHead className="font-semibold">Vendor Name</TableHead>
              <TableHead className="font-semibold">Date</TableHead>
              <TableHead className="text-center font-semibold">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {ongoingEventsData.map((event) => (
              <TableRow key={event.id} className="hover:bg-accent/50 transition-colors">
                <TableCell className="font-medium">{event.eventName}</TableCell>
                <TableCell>{event.clientName}</TableCell>
                <TableCell>{event.vendorName}</TableCell>
                <TableCell>{formatDate(event.date)}</TableCell>
                <TableCell className="text-center">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="hover:bg-blue-100 hover:text-blue-600 text-blue-600"
                    onClick={() => navigate(`/events/ongoing/${event.id}`)}
                  >
                    <Eye className="h-4 w-4 mr-2" />
                    View Details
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
