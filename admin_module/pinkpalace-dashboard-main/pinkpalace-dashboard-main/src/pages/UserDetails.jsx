import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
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
import { ArrowLeft, ShieldOff, MapPin, Calendar, Mail, Phone } from "lucide-react";
import "../styles/user-details.css";

const usersDatabase = [
  {
    id: 1,
    fullName: "John Doe",
    email: "john@example.com",
    mobile: "+91 98765 43210",
    address: "123 Park Avenue, New York, NY 10001",
    profilePicture: "https://api.dicebear.com/7.x/avataaars/svg?seed=John",
    memberSince: "2023-01-15",
    orders: [
      {
        id: 101,
        date: "2024-10-15",
        eventType: "Wedding Reception",
        venue: "Grand Ballroom, Manhattan",
        amount: 45000,
        status: "completed",
      },
      {
        id: 102,
        date: "2024-08-22",
        eventType: "Corporate Gala",
        venue: "Plaza Hotel, NYC",
        amount: 28000,
        status: "completed",
      },
      {
        id: 103,
        date: "2024-06-10",
        eventType: "Birthday Party",
        venue: "Central Park Pavilion",
        amount: 12000,
        status: "completed",
      },
    ],
  },
  {
    id: 2,
    fullName: "Jane Smith",
    email: "jane@example.com",
    mobile: "+91 98765 43211",
    address: "456 Madison Avenue, New York, NY 10022",
    profilePicture: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jane",
    memberSince: "2023-05-20",
    orders: [
      {
        id: 201,
        date: "2024-09-05",
        eventType: "Engagement Party",
        venue: "The Plaza Hotel",
        amount: 35000,
        status: "completed",
      },
      {
        id: 202,
        date: "2024-07-12",
        eventType: "Anniversary Dinner",
        venue: "Restaurant 5th Ave",
        amount: 8000,
        status: "completed",
      },
    ],
  },
  {
    id: 3,
    fullName: "Mike Johnson",
    email: "mike@example.com",
    mobile: "+91 98765 43212",
    address: "789 5th Avenue, New York, NY 10003",
    profilePicture: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mike",
    memberSince: "2023-08-10",
    orders: [
      {
        id: 301,
        date: "2024-10-01",
        eventType: "Conference",
        venue: "Javits Center",
        amount: 22000,
        status: "completed",
      },
      {
        id: 302,
        date: "2024-09-15",
        eventType: "Product Launch",
        venue: "Skylight Lofts",
        amount: 42000,
        status: "completed",
      },
      {
        id: 303,
        date: "2024-05-20",
        eventType: "Team Building Event",
        venue: "Hudson Yards",
        amount: 15000,
        status: "cancelled",
      },
    ],
  },
  {
    id: 4,
    fullName: "Sarah Williams",
    email: "sarah@example.com",
    mobile: "+91 98765 43213",
    address: "321 Park Avenue South, New York, NY 10010",
    profilePicture: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    memberSince: "2024-01-05",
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
];

export default function UserDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [blockDialogOpen, setBlockDialogOpen] = useState(false);

  const user = usersDatabase.find((u) => u.id === parseInt(id || "0"));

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
          <p className="text-muted-foreground">User not found</p>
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

  const handleBlockUser = () => {
    console.log("User blocked:", user.id);
    setBlockDialogOpen(false);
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

      {/* User Information Section */}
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
            variant="destructive"
            onClick={() => setBlockDialogOpen(true)}
            className="user-details-block-btn"
          >
            <ShieldOff className="h-4 w-4 mr-2" />
            Block User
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

      {/* Order History Section */}
      {user.orders.length > 0 && (
        <div className="user-details-orders-section">
          <h2 className="user-details-section-title">Order History</h2>
          <div className="user-details-orders-grid">
            {user.orders.map((order) => (
              <Card key={order.id} className="user-details-order-card">
                <div className="user-details-order-header">
                  <div>
                    <h3 className="user-details-order-event-type">{order.eventType}</h3>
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

      {/* Block User Confirmation Dialog */}
      <Dialog open={blockDialogOpen} onOpenChange={setBlockDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Block User</DialogTitle>
            <DialogDescription>
              Are you sure you want to block {user.fullName}? This user will no
              longer be able to access their account.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setBlockDialogOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleBlockUser}>
              Yes, Block User
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
