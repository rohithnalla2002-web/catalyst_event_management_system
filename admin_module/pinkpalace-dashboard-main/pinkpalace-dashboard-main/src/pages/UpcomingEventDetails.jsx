import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, MapPin, Phone, Mail, Calendar, DollarSign } from "lucide-react";

const eventsDatabase = {
  1: {
    id: 1,
    eventName: "Wedding Ceremony",
    vendor: {
      name: "Elite Events Catering",
      location: "123 Event Street, Mumbai",
      mobile: "+91 98765 43210",
      email: "elite@catering.com",
    },
    client: {
      name: "John Doe",
      location: "456 Main Street, Mumbai",
      mobile: "+91 98765 12345",
      email: "john@example.com",
    },
    event: {
      place: "Grand Ballroom, The Metropolitan",
      date: "2025-12-15",
      price: 500000,
    },
  },
  2: {
    id: 2,
    eventName: "Corporate Conference",
    vendor: {
      name: "Grand Ballroom",
      location: "789 Business Ave, Delhi",
      mobile: "+91 98765 54321",
      email: "info@grandbellroom.com",
    },
    client: {
      name: "ABC Corporation",
      location: "Business Park, Delhi",
      mobile: "+91 98765 56789",
      email: "events@abccorp.com",
    },
    event: {
      place: "Convention Center, Delhi",
      date: "2025-11-20",
      price: 750000,
    },
  },
  3: {
    id: 3,
    eventName: "Birthday Party",
    vendor: {
      name: "Party Perfect",
      location: "Entertainment District, Mumbai",
      mobile: "+91 98765 67890",
      email: "contact@partyperfect.com",
    },
    client: {
      name: "Alice Johnson",
      location: "Residential Towers, Mumbai",
      mobile: "+91 98765 23456",
      email: "alice@example.com",
    },
    event: {
      place: "Riverside Resort Lawns",
      date: "2025-11-10",
      price: 250000,
    },
  },
  4: {
    id: 4,
    eventName: "Product Launch",
    vendor: {
      name: "Event Management Pro",
      location: "Tech Hub, Bangalore",
      mobile: "+91 98765 78901",
      email: "launch@eventpro.com",
    },
    client: {
      name: "Tech Innovations Ltd",
      location: "Corporate Office, Bangalore",
      mobile: "+91 98765 34567",
      email: "events@techinnovations.com",
    },
    event: {
      place: "Hilton Convention Center",
      date: "2025-11-05",
      price: 600000,
    },
  },
  5: {
    id: 5,
    eventName: "Annual Gala",
    vendor: {
      name: "Elegance Events",
      location: "Luxury Zone, Delhi",
      mobile: "+91 98765 89012",
      email: "gala@elegance.com",
    },
    client: {
      name: "Charity Foundation",
      location: "Community Center, Delhi",
      mobile: "+91 98765 45678",
      email: "events@charity.org",
    },
    event: {
      place: "Palace Hotel Grand Ballroom",
      date: "2025-10-30",
      price: 800000,
    },
  },
};

export default function UpcomingEventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const eventId = parseInt(id || "0");
  const event = eventsDatabase[eventId];

  if (!event) {
    return (
      <div className="space-y-6 animate-fade-in">
        <button
          onClick={() => navigate("/events/upcoming")}
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Upcoming Events
        </button>
        <Card className="p-8 text-center">
          <p className="text-muted-foreground">Event not found</p>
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

  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(price);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <button
        onClick={() => navigate("/events/upcoming")}
        className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium mb-4"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Upcoming Events
      </button>

      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">{event.eventName}</h1>
        <p className="text-muted-foreground">Complete event details and information</p>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <Card className="border-border shadow-soft p-6 bg-gradient-to-br from-blue-50 to-white">
          <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
            <MapPin className="h-5 w-5 text-blue-600" />
            Vendor Details
          </h2>
          <div className="space-y-3">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Vendor Name</p>
              <p className="text-foreground font-semibold">{event.vendor.name}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Location</p>
              <div className="flex items-start gap-2 text-foreground">
                <MapPin className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                <p>{event.vendor.location}</p>
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Mobile Number</p>
              <div className="flex items-center gap-2 text-foreground">
                <Phone className="h-4 w-4 text-blue-600" />
                <p>{event.vendor.mobile}</p>
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Email</p>
              <div className="flex items-center gap-2 text-foreground">
                <Mail className="h-4 w-4 text-blue-600" />
                <p>{event.vendor.email}</p>
              </div>
            </div>
          </div>
        </Card>

        <Card className="border-border shadow-soft p-6 bg-gradient-to-br from-blue-50 to-white">
          <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
            <Phone className="h-5 w-5 text-blue-600" />
            Client Details
          </h2>
          <div className="space-y-3">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Client Name</p>
              <p className="text-foreground font-semibold">{event.client.name}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Location</p>
              <div className="flex items-start gap-2 text-foreground">
                <MapPin className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                <p>{event.client.location}</p>
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Mobile Number</p>
              <div className="flex items-center gap-2 text-foreground">
                <Phone className="h-4 w-4 text-blue-600" />
                <p>{event.client.mobile}</p>
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Email</p>
              <div className="flex items-center gap-2 text-foreground">
                <Mail className="h-4 w-4 text-blue-600" />
                <p>{event.client.email}</p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      <Card className="border-border shadow-soft p-6 bg-gradient-to-br from-blue-50 to-white">
        <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
          <Calendar className="h-5 w-5 text-blue-600" />
          Event Details
        </h2>
        <div className="grid grid-cols-3 gap-6">
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-2">Event Place</p>
            <div className="flex items-start gap-2">
              <MapPin className="h-4 w-4 text-blue-600 mt-1 flex-shrink-0" />
              <p className="text-foreground font-semibold">{event.event.place}</p>
            </div>
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-2">Event Date</p>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-blue-600" />
              <p className="text-foreground font-semibold">{formatDate(event.event.date)}</p>
            </div>
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-2">Event Price</p>
            <div className="flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-blue-600" />
              <p className="text-foreground font-semibold">{formatPrice(event.event.price)}</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
