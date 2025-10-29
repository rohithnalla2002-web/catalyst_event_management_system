import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Send, Plus } from "lucide-react";

const conversationsData = [
  {
    id: 1,
    vendorName: "Elite Events Catering",
    lastMessage: "Thank you for updating my services",
    timestamp: "2025-10-24 10:30",
    messages: [
      { id: 1, sender: "Admin", senderType: "admin", content: "Hello, how can I help you today?", timestamp: "2025-10-24 10:15" },
      { id: 2, sender: "Elite Events Catering", senderType: "vendor", content: "I need to update my service details", timestamp: "2025-10-24 10:20" },
      { id: 3, sender: "Admin", senderType: "admin", content: "Sure, you can do that from your dashboard", timestamp: "2025-10-24 10:25" },
      { id: 4, sender: "Elite Events Catering", senderType: "vendor", content: "Thank you for updating my services", timestamp: "2025-10-24 10:30" },
    ],
  },
  {
    id: 2,
    vendorName: "Royal Decorations",
    lastMessage: "When can I expect payment?",
    timestamp: "2025-10-23 15:45",
    messages: [
      { id: 1, sender: "Royal Decorations", senderType: "vendor", content: "When can I expect payment?", timestamp: "2025-10-23 15:45" },
    ],
  },
  {
    id: 3,
    vendorName: "DJ Masters Entertainment",
    lastMessage: "Got it, thank you!",
    timestamp: "2025-10-22 09:20",
    messages: [
      { id: 1, sender: "Admin", senderType: "admin", content: "Your verification has been completed", timestamp: "2025-10-22 09:15" },
      { id: 2, sender: "DJ Masters Entertainment", senderType: "vendor", content: "Got it, thank you!", timestamp: "2025-10-22 09:20" },
    ],
  },
];

export default function VendorMessages() {
  const [selectedConversation, setSelectedConversation] = useState(conversationsData[0]);
  const [newMessage, setNewMessage] = useState("");

  const handleSendMessage = () => {
    if (newMessage.trim() && selectedConversation) {
      const updatedConversation = {
        ...selectedConversation,
        messages: [
          ...selectedConversation.messages,
          {
            id: selectedConversation.messages.length + 1,
            sender: "Admin",
            senderType: "admin",
            content: newMessage,
            timestamp: new Date().toLocaleString(),
          },
        ],
      };
      setSelectedConversation(updatedConversation);
      setNewMessage("");
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Vendor Messages</h1>
          <p className="text-muted-foreground">Communicate with vendors</p>
        </div>
        <Button className="bg-gradient-to-br from-[#3b82f6] to-[#1d4ed8] hover:from-[#1d4ed8] hover:to-[#1e40af]">
          <Plus className="h-4 w-4 mr-2" />
          New Message
        </Button>
      </div>

      <div className="grid grid-cols-3 gap-6 h-[600px]">
        <Card className="border-border shadow-soft overflow-hidden flex flex-col">
          <div className="p-4 border-b border-border bg-gradient-to-r from-[#f0f9ff] to-white">
            <h2 className="font-semibold text-foreground">Conversations</h2>
          </div>
          <div className="overflow-y-auto flex-1">
            {conversationsData.map((conv) => (
              <button
                key={conv.id}
                onClick={() => setSelectedConversation(conv)}
                className={`w-full p-4 text-left border-b border-border hover:bg-blue-50 transition-colors ${
                  selectedConversation?.id === conv.id ? "bg-blue-100 border-l-4 border-l-blue-500" : ""
                }`}
              >
                <div className="font-medium text-foreground truncate">{conv.vendorName}</div>
                <div className="text-sm text-muted-foreground truncate">{conv.lastMessage}</div>
                <div className="text-xs text-muted-foreground mt-1">{conv.timestamp}</div>
              </button>
            ))}
          </div>
        </Card>

        <div className="col-span-2 flex flex-col gap-6">
          {selectedConversation ? (
            <>
              <Card className="border-border shadow-soft p-4 bg-gradient-to-r from-[#f0f9ff] to-white">
                <h2 className="font-semibold text-foreground text-lg">{selectedConversation.vendorName}</h2>
              </Card>

              <Card className="border-border shadow-soft flex-1 overflow-hidden flex flex-col">
                <div className="overflow-y-auto flex-1 p-6 space-y-4">
                  {selectedConversation.messages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.senderType === "admin" ? "justify-end" : "justify-start"}`}>
                      <div
                        className={`max-w-xs px-4 py-2 rounded-lg ${
                          msg.senderType === "admin"
                            ? "bg-blue-500 text-white rounded-br-none"
                            : "bg-gray-200 text-foreground rounded-bl-none"
                        }`}
                      >
                        <p className="text-sm">{msg.content}</p>
                        <p className={`text-xs mt-1 ${msg.senderType === "admin" ? "text-blue-100" : "text-gray-500"}`}>
                          {msg.timestamp}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-4 border-t border-border bg-white">
                  <div className="flex gap-2">
                    <Textarea
                      placeholder="Type your message..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === "Enter" && e.ctrlKey) {
                          handleSendMessage();
                        }
                      }}
                      className="min-h-[80px]"
                    />
                    <Button
                      onClick={handleSendMessage}
                      className="bg-gradient-to-br from-[#3b82f6] to-[#1d4ed8] hover:from-[#1d4ed8] hover:to-[#1e40af] self-end"
                    >
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            </>
          ) : (
            <Card className="border-border shadow-soft p-8 text-center">
              <p className="text-muted-foreground">Select a conversation to start messaging</p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
