import React from "react";
import { Card } from "@/components/ui/card";

export default function VendorsDetails() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Vendor Details</h1>
        <p className="text-muted-foreground">
          View detailed vendor information and documents
        </p>
      </div>

      <Card className="p-8 border-border shadow-soft text-center">
        <p className="text-muted-foreground">
          Vendor Details page content coming soon...
        </p>
      </Card>
    </div>
  );
}
