import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";

const serviceTypes = [
  "Venue Booking",
  "Catering",
  "Photography & Videography",
  "Decoration",
  "Music",
  "Others",
];

export default function ServiceRegistration() {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [type, setType] = useState("");
  const [serviceId, setServiceId] = useState("");
  const [subcategory, setSubcategory] = useState("");
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [location, setLocation] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [vegPrice, setVegPrice] = useState("");
  const [nonVegPrice, setNonVegPrice] = useState("");
  const [capacity, setCapacity] = useState("");
  const [rooms, setRooms] = useState("");
  const [rentalCost, setRentalCost] = useState("");
  const [venueType, setVenueType] = useState("");
  const [features, setFeatures] = useState("");
  const [notes, setNotes] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    toast({
      title: "Service created",
      description: `${name || subcategory} created successfully`,
    });
    navigate("/services");
  };

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-blue-50 via-blue-100 to-blue-200">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-[#0f172a]">Create Service</h1>
            <p className="text-sm text-muted-foreground">Add a new vendor service</p>
          </div>
          <Button
            variant="ghost"
            onClick={() => navigate("/services")}
            className="text-[#3b82f6] hover:bg-blue-50"
          >
            Back
          </Button>
        </div>

        <Card className="rounded-lg shadow-md overflow-hidden">
          <div className="bg-gradient-to-r from-[#3b82f6] to-[#1d4ed8] p-4 text-white">
            <h2 className="text-lg font-semibold">Service Details</h2>
            <p className="text-sm opacity-90">
              Fill the form below to register a new service
            </p>
          </div>

          <div className="p-6 bg-white">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <Label>
                    ID <span className="text-destructive ml-1">*</span>
                  </Label>
                  <Input
                    className="border border-slate-200 focus:border-[#3b82f6]"
                    type="number"
                    value={serviceId}
                    onChange={(e) => setServiceId(e.target.value)}
                    placeholder="Numeric ID"
                  />
                </div>

                <div>
                  <Label>
                    Type <span className="text-destructive ml-1">*</span>
                  </Label>
                  <Select onValueChange={(v) => setType(v)}>
                    <SelectTrigger className="border border-slate-200 focus:border-[#3b82f6]">
                      <SelectValue placeholder="Select service type" />
                    </SelectTrigger>
                    <SelectContent>
                      {serviceTypes.map((t) => (
                        <SelectItem key={t} value={t}>
                          {t}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>
                      Subcategory <span className="text-destructive ml-1">*</span>
                    </Label>
                    <Input
                      className="border border-slate-200 focus:border-[#3b82f6]"
                      value={subcategory}
                      onChange={(e) => setSubcategory(e.target.value)}
                      placeholder="e.g., Grand Ballroom"
                    />
                  </div>

                  <div>
                    <Label>
                      Name <span className="text-destructive ml-1">*</span>
                    </Label>
                    <Input
                      className="border border-slate-200 focus:border-[#3b82f6]"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Service name"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>
                      City <span className="text-destructive ml-1">*</span>
                    </Label>
                    <Input
                      className="border border-slate-200 focus:border-[#3b82f6]"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="City"
                    />
                  </div>
                  <div>
                    <Label>
                      Location <span className="text-destructive ml-1">*</span>
                    </Label>
                    <Input
                      className="border border-slate-200 focus:border-[#3b82f6]"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="Area / locality"
                    />
                  </div>
                </div>

                <div>
                  <Label>
                    Image URL <span className="text-destructive ml-1">*</span>
                  </Label>
                  <Input
                    className="border border-slate-200 focus:border-[#3b82f6]"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="https://..."
                  />

                  <div className="mt-3">
                    <div className="text-xs text-muted-foreground mb-2">Preview</div>
                    <div className="w-full h-40 rounded-md bg-gray-100 flex items-center justify-center overflow-hidden border border-dashed border-slate-200">
                      {imageUrl ? (
                        <img
                          src={imageUrl}
                          alt="Preview"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="text-sm text-muted-foreground">
                          Image preview will appear here
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label>Veg Price *</Label>
                  <Input
                    className="border border-slate-200 focus:border-[#3b82f6]"
                    type="number"
                    value={vegPrice}
                    onChange={(e) => setVegPrice(e.target.value)}
                  />
                </div>
                <div>
                  <Label>Non-Veg Price *</Label>
                  <Input
                    className="border border-slate-200 focus:border-[#3b82f6]"
                    type="number"
                    value={nonVegPrice}
                    onChange={(e) => setNonVegPrice(e.target.value)}
                  />
                </div>
                <div>
                  <Label>Capacity *</Label>
                  <Input
                    className="border border-slate-200 focus:border-[#3b82f6]"
                    type="number"
                    value={capacity}
                    onChange={(e) => setCapacity(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label>Rooms *</Label>
                  <Input
                    className="border border-slate-200 focus:border-[#3b82f6]"
                    type="number"
                    value={rooms}
                    onChange={(e) => setRooms(e.target.value)}
                  />
                </div>
                <div>
                  <Label>Rental Cost *</Label>
                  <Input
                    className="border border-slate-200 focus:border-[#3b82f6]"
                    type="number"
                    value={rentalCost}
                    onChange={(e) => setRentalCost(e.target.value)}
                  />
                </div>
                <div>
                  <Label>Venue Type *</Label>
                  <Input
                    className="border border-slate-200 focus:border-[#3b82f6]"
                    value={venueType}
                    onChange={(e) => setVenueType(e.target.value)}
                    placeholder="Comma-separated values"
                  />
                </div>
              </div>

              <div>
                <Label>Features *</Label>
                <Input
                  className="border border-slate-200 focus:border-[#3b82f6]"
                  value={features}
                  onChange={(e) => setFeatures(e.target.value)}
                  placeholder="Comma-separated values"
                />
              </div>

              <div>
                <Label>Notes / Services *</Label>
                <Textarea
                  className="border border-slate-200 focus:border-[#3b82f6]"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Additional notes or services"
                />
              </div>

              <div className="flex items-center justify-end gap-2">
                <Button variant="outline" onClick={() => navigate("/services")}>
                  Cancel
                </Button>
                <Button
                  className="bg-gradient-to-br from-[#3b82f6] to-[#1d4ed8] text-white"
                  type="submit"
                >
                  Create Service
                </Button>
              </div>
            </form>
          </div>
        </Card>
      </div>
    </div>
  );
}
