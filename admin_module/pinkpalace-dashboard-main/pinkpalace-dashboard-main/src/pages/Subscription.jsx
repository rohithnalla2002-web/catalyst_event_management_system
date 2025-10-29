import { useState } from "react";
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
import { Crown, Medal, Zap, Users, CheckCircle, XCircle } from "lucide-react";
import "../styles/subscription.css";

const vendorSubscriptions = [
  { id: 1, clientName: "Elite Events Catering", subscriptionDate: "2024-01-15", expiryDate: "2025-01-15", type: "premium" },
  { id: 2, clientName: "Royal Decorations", subscriptionDate: "2024-02-20", expiryDate: "2025-02-20", type: "premium" },
  { id: 3, clientName: "Bloom & Petals Flowers", subscriptionDate: "2024-03-10", expiryDate: "2025-03-10", type: "standard" },
  { id: 4, clientName: "Sunset Photography Studios", subscriptionDate: "2024-04-05", expiryDate: "2025-04-05", type: "standard" },
  { id: 5, clientName: "DJ Masters Entertainment", subscriptionDate: "2024-05-12", expiryDate: "2025-05-12", type: "standard" },
  { id: 6, clientName: "Budget Venues Ltd", subscriptionDate: "2024-06-18", expiryDate: "2025-06-18", type: "basic" },
  { id: 7, clientName: "Quick Catering Services", subscriptionDate: "2024-07-22", expiryDate: "2025-07-22", type: "basic" },
  { id: 8, clientName: "Premium Venue Rentals", subscriptionDate: "2024-08-30", expiryDate: "2025-08-30", type: "premium" },
  { id: 9, clientName: "Local Bakery & Sweets", subscriptionDate: "2024-09-14", expiryDate: "2025-09-14", type: "basic" },
  { id: 10, clientName: "Harmony Band & Orchestra", subscriptionDate: "2024-10-08", expiryDate: "2025-10-08", type: "standard" },
];

const subscriptionTypes = {
  premium: { monthlyRate: 5000, color: "gold", label: "Premium" },
  standard: { monthlyRate: 3000, color: "silver", label: "Standard" },
  basic: { monthlyRate: 1500, color: "bronze", label: "Basic" },
};

export default function Subscription() {
  const [typeFilter, setTypeFilter] = useState("all");

  const premiumSubs = vendorSubscriptions.filter((s) => s.type === "premium");
  const standardSubs = vendorSubscriptions.filter((s) => s.type === "standard");
  const basicSubs = vendorSubscriptions.filter((s) => s.type === "basic");
  const totalSubs = vendorSubscriptions.length;

  const paidSubs = vendorSubscriptions.filter(
    (s) => new Date(s.expiryDate) > new Date()
  ).length;
  const unpaidSubs = totalSubs - paidSubs;

  const calculateMonthlyRevenue = (type) => {
    const count = vendorSubscriptions.filter((s) => s.type === type).length;
    return count * subscriptionTypes[type].monthlyRate;
  };

  const totalRevenue =
    calculateMonthlyRevenue("premium") +
    calculateMonthlyRevenue("standard") +
    calculateMonthlyRevenue("basic");

  const formatDate = (dateString) =>
    new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });

  const getFilteredSubscriptions = () => {
    if (typeFilter === "all") return vendorSubscriptions;
    return vendorSubscriptions.filter((s) => s.type === typeFilter);
  };

  return (
    <div className="subscription-container animate-fade-in">
      <div className="subscription-header">
        <h1 className="subscription-title">Finance Management</h1>
        <p className="subscription-subtitle">
          Monitor and manage vendor subscriptions
        </p>
      </div>

      {/* Summary Cards - First Row */}
      <div className="subscription-summary-grid subscription-summary-grid-row1">
        <Card className="subscription-summary-card subscription-card-total-subscribers">
          <div className="subscription-card-header">
            <Users className="subscription-card-icon subscription-icon-blue" />
            <h3 className="subscription-card-type">All Subscribers</h3>
          </div>
          <div className="subscription-card-content">
            <span className="subscription-card-value-large">{totalSubs}</span>
          </div>
        </Card>

        <Card className="subscription-summary-card subscription-card-paid-subscribers">
          <div className="subscription-card-header">
            <CheckCircle className="subscription-card-icon subscription-icon-green" />
            <h3 className="subscription-card-type">Active Plans</h3>
          </div>
          <div className="subscription-card-content">
            <span className="subscription-card-value-large">{paidSubs}</span>
          </div>
        </Card>

        <Card className="subscription-summary-card subscription-card-unpaid-subscribers">
          <div className="subscription-card-header">
            <XCircle className="subscription-card-icon subscription-icon-red" />
            <h3 className="subscription-card-type">Pending Payments</h3>
          </div>
          <div className="subscription-card-content">
            <span className="subscription-card-value-large">{unpaidSubs}</span>
          </div>
        </Card>
      </div>

      {/* Summary Cards - Second Row */}
      <div className="subscription-summary-grid subscription-summary-grid-row2">
        <Card className="subscription-summary-card subscription-card-premium">
          <div className="subscription-card-header">
            <Crown className="subscription-card-icon subscription-icon-gold" />
            <h3 className="subscription-card-type">Premium</h3>
          </div>
          <div className="subscription-card-content">
            <div className="subscription-card-stat">
              <span className="subscription-card-label">Count</span>
              <span className="subscription-card-value">{premiumSubs.length}</span>
            </div>
            <div className="subscription-card-stat">
              <span className="subscription-card-label">Revenue</span>
              <span className="subscription-card-revenue">
                ₹{calculateMonthlyRevenue("premium").toLocaleString()}
              </span>
            </div>
          </div>
        </Card>

        <Card className="subscription-summary-card subscription-card-standard">
          <div className="subscription-card-header">
            <Medal className="subscription-card-icon subscription-icon-silver" />
            <h3 className="subscription-card-type">Standard</h3>
          </div>
          <div className="subscription-card-content">
            <div className="subscription-card-stat">
              <span className="subscription-card-label">Count</span>
              <span className="subscription-card-value">{standardSubs.length}</span>
            </div>
            <div className="subscription-card-stat">
              <span className="subscription-card-label">Revenue</span>
              <span className="subscription-card-revenue">
                ₹{calculateMonthlyRevenue("standard").toLocaleString()}
              </span>
            </div>
          </div>
        </Card>

        <Card className="subscription-summary-card subscription-card-basic">
          <div className="subscription-card-header">
            <Zap className="subscription-card-icon subscription-icon-bronze" />
            <h3 className="subscription-card-type">Basic</h3>
          </div>
          <div className="subscription-card-content">
            <div className="subscription-card-stat">
              <span className="subscription-card-label">Count</span>
              <span className="subscription-card-value">{basicSubs.length}</span>
            </div>
            <div className="subscription-card-stat">
              <span className="subscription-card-label">Revenue</span>
              <span className="subscription-card-revenue">
                ₹{calculateMonthlyRevenue("basic").toLocaleString()}
              </span>
            </div>
          </div>
        </Card>

        <Card className="subscription-summary-card subscription-card-total">
          <div className="subscription-card-header">
            <Users className="subscription-card-icon subscription-icon-total" />
            <h3 className="subscription-card-type">Total</h3>
          </div>
          <div className="subscription-card-content">
            <div className="subscription-card-stat">
              <span className="subscription-card-label">Subscribers</span>
              <span className="subscription-card-value">{totalSubs}</span>
            </div>
            <div className="subscription-card-stat">
              <span className="subscription-card-label">Revenue</span>
              <span className="subscription-card-revenue">
                ₹{totalRevenue.toLocaleString()}
              </span>
            </div>
          </div>
        </Card>
      </div>

      {/* Vendor Subscription Table */}
      <Card className="subscription-table-card">
        <div className="subscription-table-header">
          <div className="subscription-table-header-content">
            <h2 className="subscription-table-title">Vendor Subscription Details</h2>
            <div className="subscription-type-filter">
              {["all", "premium", "standard", "basic"].map((type) => (
                <Button
                  key={type}
                  variant={typeFilter === type ? "default" : "outline"}
                  size="sm"
                  onClick={() => setTypeFilter(type)}
                  className={`subscription-filter-btn ${
                    type !== "all" ? `subscription-filter-${type}` : ""
                  }`}
                >
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </Button>
              ))}
            </div>
          </div>
        </div>

        <div className="subscription-table-wrapper">
          <Table>
            <TableHeader>
              <TableRow className="subscription-table-header-row">
                <TableHead>Client Name</TableHead>
                <TableHead>Subscription Date</TableHead>
                <TableHead>Expiry Date</TableHead>
                <TableHead>Type</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {getFilteredSubscriptions().map((subscription) => (
                <TableRow key={subscription.id}>
                  <TableCell>{subscription.clientName}</TableCell>
                  <TableCell>{formatDate(subscription.subscriptionDate)}</TableCell>
                  <TableCell>{formatDate(subscription.expiryDate)}</TableCell>
                  <TableCell>
                    <span
                      className={`subscription-type-badge subscription-type-badge-${subscription.type}`}
                    >
                      {subscriptionTypes[subscription.type].label}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}
