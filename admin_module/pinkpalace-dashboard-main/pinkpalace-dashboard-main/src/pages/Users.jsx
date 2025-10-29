import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Eye, Plus, ShieldOff, Unlock } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const activeUsers = [
  {
    id: 1,
    fullName: "John Doe",
    email: "john@example.com",
    mobile: "+91 98765 43210",
    status: "active",
  },
  {
    id: 2,
    fullName: "Jane Smith",
    email: "jane@example.com",
    mobile: "+91 98765 43211",
    status: "active",
  },
  {
    id: 3,
    fullName: "Mike Johnson",
    email: "mike@example.com",
    mobile: "+91 98765 43212",
    status: "active",
  },
];

const blockedUsers = [
  {
    id: 4,
    fullName: "Sarah Williams",
    email: "sarah@example.com",
    mobile: "+91 98765 43213",
    address: "321 Park Avenue South, New York, NY 10010",
    memberSince: "2024-01-05",
    status: "blocked",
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

export default function Users() {
  const [activeTab, setActiveTab] = useState("active");
  const [emailFilter, setEmailFilter] = useState("");
  const navigate = useNavigate();

  const filterUsers = (users) => {
    return users.filter((user) =>
      user.email.toLowerCase().includes(emailFilter.toLowerCase())
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-50 to-blue-100 p-6 animate-fade-in">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-blue-900 mb-2">User Management</h1>
            <p className="text-blue-700">Manage and monitor all user accounts</p>
          </div>
          <Button 
            onClick={() => navigate("/users/create")}
            className="h-11 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-blue-400/50"
          >
            <Plus className="h-5 w-5 mr-2" />
            Create User
          </Button>
        </div>

        {/* Search Filter Card */}
        <Card className="p-5 bg-white border border-blue-100 shadow-md rounded-lg">
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <Input
                placeholder="Search by email address..."
                value={emailFilter}
                onChange={(e) => setEmailFilter(e.target.value)}
                className="max-w-lg h-11 border-2 border-blue-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-200 bg-gradient-to-br from-blue-50 to-gray-50 rounded-lg text-gray-900"
              />
            </div>
          </div>
        </Card>

        {/* Users Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <TabsList className="bg-white border border-blue-200 rounded-lg p-1 shadow-sm">
            <TabsTrigger
              value="active"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-blue-600 data-[state=active]:text-white rounded-md px-6 py-2 transition-all"
            >
              Active Users
            </TabsTrigger>
            <TabsTrigger
              value="blocked"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-red-500 data-[state=active]:to-red-600 data-[state=active]:text-white rounded-md px-6 py-2 transition-all"
            >
              Blocked Users
            </TabsTrigger>
          </TabsList>

          {/* Active Users Tab */}
          <TabsContent value="active" className="space-y-4">
            <Card className="border border-blue-100 shadow-md rounded-lg overflow-hidden bg-white">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gradient-to-r from-blue-50 to-blue-100 border-b-2 border-blue-200">
                    <TableHead className="font-bold text-blue-900">Full Name</TableHead>
                    <TableHead className="font-bold text-blue-900">Email</TableHead>
                    <TableHead className="font-bold text-blue-900">Mobile Number</TableHead>
                    <TableHead className="text-center font-bold text-blue-900">Details</TableHead>
                    <TableHead className="text-center font-bold text-blue-900">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filterUsers(activeUsers).map((user, index) => (
                    <TableRow 
                      key={user.id} 
                      className={`border-b border-blue-100 transition-colors ${
                        index % 2 === 0 ? 'bg-white' : 'bg-blue-50/30'
                      } hover:bg-blue-100/50`}
                    >
                      <TableCell className="font-semibold text-gray-900">{user.fullName}</TableCell>
                      <TableCell className="text-gray-700">{user.email}</TableCell>
                      <TableCell className="text-gray-700">{user.mobile}</TableCell>
                      <TableCell className="text-center">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-blue-600 hover:bg-blue-100 rounded-md px-3 py-2 transition-colors"
                          onClick={() => navigate(`/users/${user.id}`)}
                        >
                          <Eye className="h-4 w-4 mr-2" />
                          View Details
                        </Button>
                      </TableCell>
                      <TableCell className="text-center">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-red-600 hover:bg-red-100 rounded-md px-3 py-2 transition-colors"
                        >
                          <ShieldOff className="h-4 w-4 mr-2" />
                          Block
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>

          {/* Blocked Users Tab */}
          <TabsContent value="blocked" className="space-y-4">
            <Card className="border border-blue-100 shadow-md rounded-lg overflow-hidden bg-white">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gradient-to-r from-red-50 to-red-100 border-b-2 border-red-200">
                    <TableHead className="font-bold text-red-900">Full Name</TableHead>
                    <TableHead className="font-bold text-red-900">Email</TableHead>
                    <TableHead className="font-bold text-red-900">Mobile Number</TableHead>
                    <TableHead className="text-center font-bold text-red-900">Details</TableHead>
                    <TableHead className="text-center font-bold text-red-900">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filterUsers(blockedUsers).map((user, index) => (
                    <TableRow 
                      key={user.id} 
                      className={`border-b border-red-100 transition-colors ${
                        index % 2 === 0 ? 'bg-white' : 'bg-red-50/20'
                      } hover:bg-red-100/30`}
                    >
                      <TableCell className="font-semibold text-gray-900">{user.fullName}</TableCell>
                      <TableCell className="text-gray-700">{user.email}</TableCell>
                      <TableCell className="text-gray-700">{user.mobile}</TableCell>
                      <TableCell className="text-center">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-blue-600 hover:bg-blue-100 rounded-md px-3 py-2 transition-colors"
                          onClick={() => navigate(`/blocked-users/${user.id}`)}
                        >
                          <Eye className="h-4 w-4 mr-2" />
                          View Details
                        </Button>
                      </TableCell>
                      <TableCell className="text-center">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-green-600 hover:bg-green-100 rounded-md px-3 py-2 transition-colors font-semibold"
                        >
                          <Unlock className="h-4 w-4 mr-2" />
                          Unblock
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
