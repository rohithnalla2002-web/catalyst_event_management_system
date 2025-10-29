import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, MapPin, Phone, Mail, Calendar, DollarSign } from "lucide-react";

const eventsDatabase = {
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
};

function OngoingEventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const eventId = parseInt(id || "0");
  const event = eventsDatabase[eventId];

  if (!event) {
    return (
      <div className="space-y-6 animate-fade-in">
        <button
          onClick={() => navigate("/events/ongoing")}
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Ongoing Events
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
        onClick={() => navigate("/events/ongoing")}
        className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium mb-4"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Ongoing Events
      </button>

      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">{event.eventName}</h1>
        <p className="text-muted-foreground">Complete event details and information</p>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Vendor Details */}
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

        {/* Client Details */}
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

      {/* Event Details */}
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

export default OngoingEventDetails;
