import { NavLink } from "react-router-dom";
import { useState } from "react";
import {
  LayoutDashboard,
  Store,
  FileCheck,
  ClipboardList,
  UserCheck,
  CreditCard,
  Ticket,
  ChevronDown,
  MessageSquare,
  BarChart3,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
} from "@/components/ui/sidebar";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@/components/ui/collapsible";

const menuItems = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { 
    title: "Vendor",
    icon: Store,
    items: [
      { title: "Vendor Request", url: "/vendor/requests", icon: FileCheck },
      { title: "Vendor Details", url: "/vendor", icon: ClipboardList },
      { title: "Services", url: "/services", icon: ClipboardList },
    ],
  },
  { 
    title: "User",
    icon: UserCheck,
    items: [
      { title: "User Details", url: "/users", icon: UserCheck },
      { title: "Create User", url: "/users/create", icon: UserCheck },
    ],
  },
  { title: "Finance", url: "/subscription", icon: CreditCard },
  { title: "Analytics", url: "/analytics", icon: BarChart3 },
  { 
    title: "Messaging",
    icon: MessageSquare,
    items: [
      { title: "Vendor", url: "/messages/vendor", icon: MessageSquare },
      { title: "User", url: "/messages/user", icon: MessageSquare },
    ],
  },
  { 
    title: "Tickets",
    icon: Ticket,
    items: [
      { title: "Vendor Tickets", url: "/tickets/vendor", icon: Ticket },
      { title: "User Tickets", url: "/tickets/user", icon: Ticket },
    ],
  },
];

export function AppSidebar() {
  const [openVendor, setOpenVendor] = useState(true);
  const [openUser, setOpenUser] = useState(false);
  const [openTickets, setOpenTickets] = useState(false);
  const [openMessaging, setOpenMessaging] = useState(false);

  return (
    <Sidebar collapsible="none" className="border-r border-border">
      <SidebarHeader className="border-b border-border p-4">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">EM</span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-foreground">Event Manager</span>
            <span className="text-xs text-muted-foreground">Admin Dashboard</span>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>
            Navigation
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <div key={item.title}>
                  {item.items ? (
                    <Collapsible 
                      defaultOpen={
                        item.title === "Vendor" ? openVendor : 
                        item.title === "User" ? openUser :
                        item.title === "Tickets" ? openTickets :
                        item.title === "Messaging" ? openMessaging :
                        false
                      } 
                      onOpenChange={
                        item.title === "Vendor" ? setOpenVendor : 
                        item.title === "User" ? setOpenUser :
                        item.title === "Tickets" ? setOpenTickets :
                        item.title === "Messaging" ? setOpenMessaging :
                        () => {}
                      }
                    >
                      <SidebarMenuItem>
                        <CollapsibleTrigger asChild>
                          <SidebarMenuButton className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sidebar-foreground transition-all w-full hover:bg-primary/10 hover:text-primary`}>
                            <item.icon className="h-5 w-5 flex-shrink-0" />
                            <span>{item.title}</span>
                            <ChevronDown className="ml-auto h-4 w-4 transition-transform" />
                          </SidebarMenuButton>
                        </CollapsibleTrigger>
                        <CollapsibleContent>
                          <SidebarMenuSub>
                            {item.items.map((subitem) => (
                              <SidebarMenuSubItem key={subitem.title}>
                                <SidebarMenuSubButton asChild>
                                  <NavLink
                                    to={subitem.url}
                                    end={subitem.url === "/"}
                                    className="flex items-center gap-3 rounded-lg px-3 py-2 text-sidebar-foreground hover:bg-primary/10 hover:text-primary transition-all w-full"
                                  >
                                    <subitem.icon className="h-4 w-4 flex-shrink-0" />
                                    <span>{subitem.title}</span>
                                  </NavLink>
                                </SidebarMenuSubButton>
                              </SidebarMenuSubItem>
                            ))}
                          </SidebarMenuSub>
                        </CollapsibleContent>
                      </SidebarMenuItem>
                    </Collapsible>
                  ) : (
                    <SidebarMenuItem>
                      <SidebarMenuButton asChild tooltip={item.title}>
                        <NavLink
                          to={item.url}
                          end={item.url === "/"}
                          className="flex items-center gap-3 rounded-lg px-3 py-2 text-sidebar-foreground hover:bg-primary/10 hover:text-primary transition-all w-full"
                        >
                          <item.icon className="h-5 w-5 flex-shrink-0" />
                          <span>{item.title}</span>
                        </NavLink>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  )}
                </div>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
