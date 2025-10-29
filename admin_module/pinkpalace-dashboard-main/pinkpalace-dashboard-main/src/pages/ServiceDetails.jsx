import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft } from "lucide-react";
import "../styles/service-details.css";

export default function ServiceDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const serviceId = parseInt(id || "1");

  const servicesDatabase = {
    1: {
      id: 1,
      type: "Wedding Venues",
      subcategoryName: "Grand Ballroom",
      city: "Mumbai",
      location: "Bandra",
      capacity: 500,
      rooms: 12,
      rentalCost: 150000,
      venueTypes: "Indoor, Outdoor, Banquet Hall",
      features: "AC, Parking, WiFi, Catering",
      notes: "Premium wedding venue with full facilities",
      status: "accepted",
    },
    2: {
      id: 2,
      type: "Catering",
      subcategoryName: "Royal Caterers",
      city: "Delhi",
      location: "Central Delhi",
      vegPrice: 800,
      nonVegPrice: 1200,
      notes: "Multi-cuisine catering with professional chefs",
      status: "pending",
    },
    3: {
      id: 3,
      type: "Photography",
      subcategoryName: "Snap Studio",
      city: "Bangalore",
      location: "Koramangala",
      rentalCost: 50000,
      notes: "Professional photography with drone coverage",
      status: "accepted",
    },
    4: {
      id: 4,
      type: "Decoration",
      subcategoryName: "Dream Decorators",
      city: "Pune",
      location: "Viman Nagar",
      rentalCost: 30000,
      features: "Floral, Lighting, Themes",
      notes: "Creative decoration for all events",
      status: "rejected",
    },
    5: {
      id: 5,
      type: "Music & DJ",
      subcategoryName: "Melody Events",
      city: "Hyderabad",
      location: "HITEC City",
      rentalCost: 25000,
      features: "Sound System, DJ Equipment, Live Band",
      notes: "Professional audio and entertainment services",
      status: "pending",
    },
  };

  const service = servicesDatabase[serviceId];

  if (!service) {
    return (
      <div className="service-details-container">
        <div className="text-center space-y-4 py-12">
          <h2 className="text-2xl font-bold text-foreground">Service Not Found</h2>
          <Button onClick={() => navigate("/services")}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Services
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="service-details-container animate-fade-in">
      <Button
        variant="ghost"
        className="mb-6 text-[#1a237e] hover:bg-blue-50"
        onClick={() => navigate("/services")}
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Services
      </Button>

      <div className="service-details-wrapper">
        <div className="service-header">
          <div className="header-content">
            <h1 className="text-3xl font-bold text-foreground">Service Details</h1>
            <p className="text-muted-foreground">Complete service information</p>
          </div>
          <Badge
            className={`${
              service.status === "accepted"
                ? "bg-success text-white"
                : service.status === "rejected"
                ? "bg-destructive text-white"
                : "bg-[#1a237e] text-white"
            } border-0`}
          >
            {service.status.charAt(0).toUpperCase() + service.status.slice(1)}
          </Badge>
        </div>

        <div className="service-content">
          <div className="details-section">
            <h2 className="section-title">Service Information</h2>

            <div className="details-grid">
              <div className="detail-item">
                <label className="detail-label">Service Type</label>
                <p className="detail-value">{service.type}</p>
              </div>
              <div className="detail-item">
                <label className="detail-label">Subcategory Name</label>
                <p className="detail-value">{service.subcategoryName}</p>
              </div>
              <div className="detail-item">
                <label className="detail-label">City</label>
                <p className="detail-value">{service.city}</p>
              </div>
              <div className="detail-item">
                <label className="detail-label">Location</label>
                <p className="detail-value">{service.location}</p>
              </div>
            </div>
          </div>

          <div className="pricing-section">
            <h2 className="section-title">Pricing & Details</h2>

            <div className="details-grid">
              {service.vegPrice !== undefined && (
                <div className="detail-item">
                  <label className="detail-label">Veg Price (per plate)</label>
                  <p className="detail-value">₹{service.vegPrice}</p>
                </div>
              )}
              {service.nonVegPrice !== undefined && (
                <div className="detail-item">
                  <label className="detail-label">Non-Veg Price (per plate)</label>
                  <p className="detail-value">₹{service.nonVegPrice}</p>
                </div>
              )}
              {service.capacity !== undefined && (
                <div className="detail-item">
                  <label className="detail-label">Capacity</label>
                  <p className="detail-value">{service.capacity} guests</p>
                </div>
              )}
              {service.rooms !== undefined && (
                <div className="detail-item">
                  <label className="detail-label">Rooms</label>
                  <p className="detail-value">{service.rooms}</p>
                </div>
              )}
              {service.rentalCost !== undefined && (
                <div className="detail-item">
                  <label className="detail-label">Rental Cost</label>
                  <p className="detail-value">₹{service.rentalCost}</p>
                </div>
              )}
            </div>
          </div>

          {service.venueTypes && (
            <div className="venue-section">
              <h2 className="section-title">Venue Types</h2>
              <p className="detail-value">{service.venueTypes}</p>
            </div>
          )}

          {service.features && (
            <div className="features-section">
              <h2 className="section-title">Features</h2>
              <p className="detail-value">{service.features}</p>
            </div>
          )}

          {service.notes && (
            <div className="notes-section">
              <h2 className="section-title">Notes & Services</h2>
              <p className="detail-value">{service.notes}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
