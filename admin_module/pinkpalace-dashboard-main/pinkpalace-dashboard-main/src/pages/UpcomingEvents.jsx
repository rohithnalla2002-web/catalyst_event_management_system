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

const upcomingEventsData = [
  {
    id: 1,
    eventName: "Wedding Ceremony",
    clientName: "John Doe",
    vendorName: "Elite Events Catering",
    date: "2025-12-15",
  },
  {
    id: 2,
    eventName: "Corporate Conference",
    clientName: "ABC Corporation",
    vendorName: "Grand Ballroom",
    date: "2025-11-20",
  },
  {
    id: 3,
    eventName: "Birthday Celebration",
    clientName: "Jane Smith",
    vendorName: "Royal Decorations",
    date: "2025-11-10",
  },
  {
    id: 4,
    eventName: "Engagement Party",
    clientName: "Mike Johnson",
    vendorName: "DJ Masters Entertainment",
    date: "2025-12-01",
  },
  {
    id: 5,
    eventName: "Product Launch",
    clientName: "Tech Startup Inc",
    vendorName: "Premium Venue Rentals",
    date: "2025-11-25",
  },
];

export default function UpcomingEvents() {
  const navigate = useNavigate();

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
        <h1 className="text-3xl font-bold text-foreground mb-2">Upcoming Events</h1>
        <p className="text-muted-foreground">View upcoming scheduled events</p>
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
            {upcomingEventsData.map((event) => (
              <TableRow
                key={event.id}
                className="hover:bg-accent/50 transition-colors"
              >
                <TableCell className="font-medium">{event.eventName}</TableCell>
                <TableCell>{event.clientName}</TableCell>
                <TableCell>{event.vendorName}</TableCell>
                <TableCell>{formatDate(event.date)}</TableCell>
                <TableCell className="text-center">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="hover:bg-blue-100 hover:text-blue-600 text-blue-600"
                    onClick={() => navigate(`/events/upcoming/${event.id}`)}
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
