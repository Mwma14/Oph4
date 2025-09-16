import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Star, User, Settings, MessageSquare, LogOut } from "lucide-react";

interface UserHeaderProps {
  username: string;
  credits: number;
  isAdmin?: boolean;
  onProfileClick: () => void;
  onAdminClick: () => void;
  onContactClick: () => void;
  onLogoutClick: () => void;
}

export default function UserHeader({ 
  username, 
  credits, 
  isAdmin = false,
  onProfileClick,
  onAdminClick,
  onContactClick,
  onLogoutClick 
}: UserHeaderProps) {
  return (
    <header className="flex items-center justify-between p-4 border-b border-border bg-card">
      <div className="flex items-center space-x-3">
        <Star className="w-6 h-6 text-primary" />
        <h1 className="text-xl font-bold text-foreground">Operators Store</h1>
      </div>

      <div className="flex items-center space-x-4">
        <div className="text-right">
          <p className="text-sm font-medium text-foreground">Welcome, {username}!</p>
          <p className="text-xs text-muted-foreground">
            Your Credits: <span className="text-primary font-bold">{credits.toFixed(2)} C</span>
          </p>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="relative h-10 w-10 rounded-full">
              <Avatar className="h-10 w-10">
                <AvatarFallback className="bg-primary text-primary-foreground">
                  {username.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="end" forceMount>
            <div className="flex items-center justify-start gap-2 p-2">
              <div className="flex flex-col space-y-1 leading-none">
                <p className="font-medium">{username}</p>
                <p className="text-xs text-muted-foreground">
                  {credits.toFixed(2)} Credits
                </p>
                {isAdmin && (
                  <Badge variant="secondary" className="text-xs w-fit">
                    Admin
                  </Badge>
                )}
              </div>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={onProfileClick} data-testid="dropdown-profile">
              <User className="mr-2 h-4 w-4" />
              <span>My Profile</span>
            </DropdownMenuItem>
            {isAdmin && (
              <DropdownMenuItem onClick={onAdminClick} data-testid="dropdown-admin">
                <Settings className="mr-2 h-4 w-4" />
                <span>Admin Panel</span>
              </DropdownMenuItem>
            )}
            <DropdownMenuItem onClick={onContactClick} data-testid="dropdown-contact">
              <MessageSquare className="mr-2 h-4 w-4" />
              <span>Contact Admin</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={onLogoutClick} data-testid="dropdown-logout">
              <LogOut className="mr-2 h-4 w-4" />
              <span>Logout</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}