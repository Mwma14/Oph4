import { 
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { 
  Users, 
  Package, 
  ShoppingCart, 
  CreditCard, 
  Megaphone, 
  Settings,
  LogOut,
  Star
} from "lucide-react";

interface AdminSidebarProps {
  onMenuClick: (menu: string) => void;
  onExitAdmin: () => void;
}

export default function AdminSidebar({ onMenuClick, onExitAdmin }: AdminSidebarProps) {
  const menuItems = [
    {
      title: "Manage Users",
      icon: Users,
      key: "users",
      description: "Adjust credits, ban, and view users."
    },
    {
      title: "View All Orders",
      icon: ShoppingCart,
      key: "orders", 
      description: "Approve or decline all orders."
    },
    {
      title: "Manage Products",
      icon: Package,
      key: "products",
      description: "Edit products, prices, and inventory."
    },
    {
      title: "Payment Requests",
      icon: CreditCard,
      key: "payments",
      description: "Approve credit purchase requests."
    },
    {
      title: "Broadcasts",
      icon: Megaphone,
      key: "broadcasts",
      description: "Send messages to users."
    },
    {
      title: "Site Settings",
      icon: Settings,
      key: "settings",
      description: "Configure payment accounts and settings."
    }
  ];

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Star className="w-5 h-5 text-primary" />
            <span className="font-bold text-foreground">Operators Store</span>
          </div>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={onExitAdmin}
            data-testid="button-exit-admin"
          >
            <LogOut className="w-4 h-4" />
          </Button>
        </div>
        <p className="text-xs text-muted-foreground mt-1">Admin Dashboard</p>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Management</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.key}>
                  <SidebarMenuButton 
                    onClick={() => onMenuClick(item.key)}
                    data-testid={`sidebar-${item.key}`}
                    className="w-full justify-start"
                  >
                    <item.icon className="w-4 h-4" />
                    <div className="flex flex-col items-start">
                      <span className="font-medium">{item.title}</span>
                      <span className="text-xs text-muted-foreground">
                        {item.description}
                      </span>
                    </div>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}