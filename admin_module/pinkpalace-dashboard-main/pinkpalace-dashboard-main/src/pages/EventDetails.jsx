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
  6: {
    id: 6,
    eventName: "Annual Gala Dinner",
    vendor: {
      name: "Luxury Catering Co",
      location: "Premium Plaza, Bangalore",
      mobile: "+91 98765 99999",
      email: "luxury@catering.co",
    },
    client: {
      name: "Sarah Williams",
      location: "Prestige Towers, Bangalore",
      mobile: "+91 98765 11111",
      email: "sarah@example.com",
    },
    event: {
      place: "Taj Hotel Ballroom, Bangalore",
      date: "2025-10-25",
      price: 600000,
    },
  },
  7: {
    id: 7,
    eventName: "Music Festival",
    vendor: {
      name: "Harmony Band & Orchestra",
      location: "Cultural Center, Pune",
      mobile: "+91 98765 22222",
      email: "harmony@music.com",
    },
    client: {
      name: "Event Organizers Ltd",
      location: "Event Plaza, Pune",
      mobile: "+91 98765 33333",
      email: "contact@eventorg.com",
    },
    event: {
      place: "Open Air Amphitheater, Pune",
      date: "2025-10-25",
      price: 800000,
    },
  },
  8: {
    id: 8,
    eventName: "Charity Auction",
    vendor: {
      name: "Grand Venue Rentals",
      location: "Luxury District, Hyderabad",
      mobile: "+91 98765 44444",
      email: "grand@venues.com",
    },
    client: {
      name: "Social Foundation",
      location: "Community Center, Hyderabad",
      mobile: "+91 98765 55555",
      email: "foundation@social.org",
    },
    event: {
      place: "Five Star Hotel Grand Ballroom",
      date: "2025-10-25",
      price: 450000,
    },
  },
  9: {
    id: 9,
    eventName: "Wedding Reception",
    vendor: {
      name: "Premium Catering",
      location: "Catering Hub, Chennai",
      mobile: "+91 98765 66666",
      email: "premium@catering.com",
    },
    client: {
      name: "Robert Brown",
      location: "Residential Complex, Chennai",
      mobile: "+91 98765 77777",
      email: "robert@example.com",
    },
    event: {
      place: "Marina Beach Resort Banquet Hall",
      date: "2025-10-24",
      price: 550000,
    },
  },
  10: {
    id: 10,
    eventName: "Tech Meetup",
    vendor: {
      name: "Startup Hub",
      location: "Tech Park, Bangalore",
      mobile: "+91 98765 88888",
      email: "hub@startup.io",
    },
    client: {
      name: "Dev Community",
      location: "Community Office, Bangalore",
      mobile: "+91 98765 99888",
      email: "contact@devcommunity.in",
    },
    event: {
      place: "Innovation Center Conference Room",
      date: "2025-10-24",
      price: 150000,
    },
  },
  11: {
    id: 11,
    eventName: "Summer Wedding",
    vendor: {
      name: "Elite Events Catering",
      location: "123 Event Street, Mumbai",
      mobile: "+91 98765 43210",
      email: "elite@catering.com",
    },
    client: {
      name: "Emily Davis",
      location: "Ocean View Apartments, Mumbai",
      mobile: "+91 98765 11122",
      email: "emily@example.com",
    },
    event: {
      place: "Beachfront Wedding Venue",
      date: "2025-08-15",
      price: 650000,
    },
  },
  12: {
    id: 12,
    eventName: "Corporate Training",
    vendor: {
      name: "Convention Center",
      location: "Business District, Delhi",
      mobile: "+91 98765 54321",
      email: "info@convention.com",
    },
    client: {
      name: "Global Tech Inc",
      location: "Corporate Tower, Delhi",
      mobile: "+91 98765 22233",
      email: "training@globaltech.com",
    },
    event: {
      place: "Convention Center Training Hall",
      date: "2025-09-20",
      price: 400000,
    },
  },
  13: {
    id: 13,
    eventName: "Family Reunion",
    vendor: {
      name: "Park Pavilion",
      location: "Green Gardens, Kolkata",
      mobile: "+91 98765 33344",
      email: "pavilion@parks.com",
    },
    client: {
      name: "Wilson Family",
      location: "Residential Area, Kolkata",
      mobile: "+91 98765 44455",
      email: "wilson.family@example.com",
    },
    event: {
      place: "Central Park Pavilion Area",
      date: "2025-08-10",
      price: 80000,
    },
  },
  14: {
    id: 14,
    eventName: "School Graduation",
    vendor: {
      name: "Auditorium Plus",
      location: "Education Hub, Ahmedabad",
      mobile: "+91 98765 55566",
      email: "auditorium@plus.com",
    },
    client: {
      name: "Riverside High School",
      location: "School Campus, Ahmedabad",
      mobile: "+91 98765 66677",
      email: "info@riversidehigh.edu",
    },
    event: {
      place: "Main Auditorium Hall",
      date: "2025-06-15",
      price: 120000,
    },
  },
  15: {
    id: 15,
    eventName: "Trade Show",
    vendor: {
      name: "Exhibition Hall",
      location: "Exhibition Complex, Gurgaon",
      mobile: "+91 98765 77788",
      email: "hall@exhibition.com",
    },
    client: {
      name: "Industrial Association",
      location: "Industry Center, Gurgaon",
      mobile: "+91 98765 88899",
      email: "contact@industrya.org",
    },
    event: {
      place: "Central Exhibition Hall Complex",
      date: "2025-07-22",
      price: 900000,
    },
  },
};

export default function EventDetails() {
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
          Back to Events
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
        Back to Events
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
