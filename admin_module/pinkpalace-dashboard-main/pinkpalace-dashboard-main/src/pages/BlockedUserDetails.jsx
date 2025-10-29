import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { ArrowLeft, Shield, Calendar, Mail, Phone, MapPin } from "lucide-react";
import "../styles/user-details.css";

const blockedUsersDatabase = {
  4: {
    id: 4,
    fullName: "Sarah Williams",
    email: "sarah@example.com",
    mobile: "+91 98765 43213",
    address: "321 Park Avenue South, New York, NY 10010",
    memberSince: "2024-01-05",
    profilePicture: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    orders: [
      {
        id: 401,
        date: "2024-04-18",
        eventType: "Charity Gala",
        venue: "The Metropolitan Club",
        amount: 55000,
        status: "completed",
      },
    ],
  },
};

export default function BlockedUserDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [unblockDialogOpen, setUnblockDialogOpen] = useState(false);

  const userId = parseInt(id || "0");
  const user = blockedUsersDatabase[userId];

  if (!user) {
    return (
      <div className="space-y-6 animate-fade-in">
        <button
          onClick={() => navigate("/users")}
          className="user-details-back-btn"
        >
          <ArrowLeft className="h-5 w-5" />
          Back to Users
        </button>
        <Card className="p-8 text-center">
          <p className="text-muted-foreground">Blocked user not found</p>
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

  const handleUnblockUser = () => {
    console.log("User unblocked:", user.id);
    setUnblockDialogOpen(false);
    navigate("/users");
  };

  return (
    <div className="user-details-container animate-fade-in">
      <button
        onClick={() => navigate("/users")}
        className="user-details-back-btn"
      >
        <ArrowLeft className="h-5 w-5" />
        Back to Users
      </button>

      <Card className="user-details-info-card">
        <div className="user-details-header">
          <div className="user-details-profile-section">
            <img
              src={user.profilePicture}
              alt={user.fullName}
              className="user-details-profile-picture"
            />
            <div className="user-details-name-section">
              <h1 className="user-details-name">{user.fullName}</h1>
              <p className="user-details-member-since">
                <Calendar className="h-4 w-4" />
                Member since {formatDate(user.memberSince)}
              </p>
            </div>
          </div>

          <Button
            size="sm"
            className="bg-green-600 hover:bg-green-700 text-white"
            onClick={() => setUnblockDialogOpen(true)}
          >
            <Shield className="h-4 w-4 mr-2" />
            Unblock User
          </Button>
        </div>

        <div className="user-details-info-grid">
          <div className="user-details-info-item">
            <div className="user-details-info-icon">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <p className="user-details-info-label">Email</p>
              <p className="user-details-info-value">{user.email}</p>
            </div>
          </div>

          <div className="user-details-info-item">
            <div className="user-details-info-icon">
              <Phone className="h-5 w-5" />
            </div>
            <div>
              <p className="user-details-info-label">Mobile Number</p>
              <p className="user-details-info-value">{user.mobile}</p>
            </div>
          </div>

          <div className="user-details-info-item">
            <div className="user-details-info-icon">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <p className="user-details-info-label">Address</p>
              <p className="user-details-info-value">{user.address}</p>
            </div>
          </div>
        </div>
      </Card>

      {user.orders.length > 0 && (
        <div className="user-details-orders-section">
          <h2 className="user-details-section-title">Order History</h2>
          <div className="user-details-orders-grid">
            {user.orders.map((order) => (
              <Card key={order.id} className="user-details-order-card">
                <div className="user-details-order-header">
                  <div>
                    <h3 className="user-details-order-event-type">
                      {order.eventType}
                    </h3>
                    <p className="user-details-order-date">
                      {formatDate(order.date)}
                    </p>
                  </div>
                  <span
                    className={`user-details-order-status user-details-order-status-${order.status}`}
                  >
                    {order.status === "completed" ? "Completed" : "Cancelled"}
                  </span>
                </div>

                <div className="user-details-order-details">
                  <div className="user-details-order-detail-item">
                    <span className="user-details-order-detail-label">
                      Venue:
                    </span>
                    <span className="user-details-order-detail-value">
                      {order.venue}
                    </span>
                  </div>
                  <div className="user-details-order-detail-item">
                    <span className="user-details-order-detail-label">
                      Amount:
                    </span>
                    <span className="user-details-order-amount">
                      ₹{order.amount.toLocaleString()}
                    </span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      <Dialog open={unblockDialogOpen} onOpenChange={setUnblockDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Unblock User</DialogTitle>
            <DialogDescription>
              Are you sure you want to unblock {user.fullName}? They will be
              able to access the platform again.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setUnblockDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button
              className="bg-green-600 hover:bg-green-700 text-white"
              onClick={handleUnblockUser}
            >
              Confirm Unblock
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

