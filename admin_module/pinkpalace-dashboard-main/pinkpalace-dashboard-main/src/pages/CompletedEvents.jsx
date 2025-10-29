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

const completedEventsData = [
  {
    id: 11,
    eventName: "Summer Wedding",
    clientName: "Emily Davis",
    vendorName: "Elite Events Catering",
    date: "2025-08-15",
  },
  {
    id: 12,
    eventName: "Corporate Training",
    clientName: "Global Tech Inc",
    vendorName: "Convention Center",
    date: "2025-09-20",
  },
  {
    id: 13,
    eventName: "Family Reunion",
    clientName: "Wilson Family",
    vendorName: "Park Pavilion",
    date: "2025-08-10",
  },
  {
    id: 14,
    eventName: "School Graduation",
    clientName: "Riverside High School",
    vendorName: "Auditorium Plus",
    date: "2025-06-15",
  },
  {
    id: 15,
    eventName: "Trade Show",
    clientName: "Industrial Association",
    vendorName: "Exhibition Hall",
    date: "2025-07-22",
  },
];

export default function CompletedEvents() {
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
        <h1 className="text-3xl font-bold text-foreground mb-2">Completed Events</h1>
        <p className="text-muted-foreground">View past completed events</p>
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
            {completedEventsData.map((event) => (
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
                    onClick={() => navigate(`/events/completed/${event.id}`)}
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
