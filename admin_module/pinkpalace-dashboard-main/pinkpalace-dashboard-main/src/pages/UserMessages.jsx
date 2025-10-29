import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Send, Plus } from "lucide-react";

const conversations = [
  {
    id: 1,
    userName: "John Doe",
    lastMessage: "Can I reschedule my event?",
    timestamp: "2025-10-24 11:15",
    messages: [
      {
        id: 1,
        sender: "Admin",
        senderType: "admin",
        content: "Hello John, how can we help?",
        timestamp: "2025-10-24 11:00",
      },
      {
        id: 2,
        sender: "John Doe",
        senderType: "user",
        content: "Can I reschedule my event?",
        timestamp: "2025-10-24 11:15",
      },
    ],
  },
  {
    id: 2,
    userName: "Jane Smith",
    lastMessage: "Thank you for the quick response",
    timestamp: "2025-10-23 14:30",
    messages: [
      {
        id: 1,
        sender: "Jane Smith",
        senderType: "user",
        content: "What are the payment options?",
        timestamp: "2025-10-23 14:15",
      },
      {
        id: 2,
        sender: "Admin",
        senderType: "admin",
        content: "We accept all major credit cards and bank transfers",
        timestamp: "2025-10-23 14:25",
      },
      {
        id: 3,
        sender: "Jane Smith",
        senderType: "user",
        content: "Thank you for the quick response",
        timestamp: "2025-10-23 14:30",
      },
    ],
  },
  {
    id: 3,
    userName: "Mike Johnson",
    lastMessage: "Looking forward to the event!",
    timestamp: "2025-10-22 16:45",
    messages: [
      {
        id: 1,
        sender: "Admin",
        senderType: "admin",
        content: "Your booking is confirmed for Dec 15",
        timestamp: "2025-10-22 16:30",
      },
      {
        id: 2,
        sender: "Mike Johnson",
        senderType: "user",
        content: "Looking forward to the event!",
        timestamp: "2025-10-22 16:45",
      },
    ],
  },
];

export default function UserMessages() {
  const [selectedConversation, setSelectedConversation] = useState(conversations[0]);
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
          <h1 className="text-3xl font-bold text-foreground mb-2">User Messages</h1>
          <p className="text-muted-foreground">Communicate with users</p>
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
            {conversations.map((conv) => (
              <button
                key={conv.id}
                onClick={() => setSelectedConversation(conv)}
                className={`w-full p-4 text-left border-b border-border hover:bg-blue-50 transition-colors ${
                  selectedConversation?.id === conv.id ? "bg-blue-100 border-l-4 border-l-blue-500" : ""
                }`}
              >
                <div className="font-medium text-foreground truncate">{conv.userName}</div>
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
                <h2 className="font-semibold text-foreground text-lg">{selectedConversation.userName}</h2>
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
