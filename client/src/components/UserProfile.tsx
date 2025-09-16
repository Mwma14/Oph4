import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, User, Mail, Coins, ShoppingCart } from "lucide-react";
import OrderCard from "./OrderCard";

interface UserProfileProps {
  onBack: () => void;
  user: {
    name: string;
    email: string;
    credits: number;
    isAdmin: boolean;
  };
  orders: Array<{
    orderId: string;
    productName: string;
    priceCredits: number;
    phoneNumber: string;
    status: 'pending' | 'approved' | 'declined';
    date: string;
    operator: string;
  }>;
}

export default function UserProfile({ onBack, user, orders }: UserProfileProps) {
  const pendingOrders = orders.filter(order => order.status === 'pending');
  const completedOrders = orders.filter(order => order.status === 'approved');
  const deniedOrders = orders.filter(order => order.status === 'declined');

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <Button 
            variant="ghost" 
            onClick={onBack}
            data-testid="button-back"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Information */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <User className="w-5 h-5" />
                  <span>Profile</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex flex-col items-center text-center space-y-4">
                  <Avatar className="h-20 w-20">
                    <AvatarFallback className="text-2xl bg-primary text-primary-foreground">
                      {user.name.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h2 className="text-xl font-bold text-foreground">{user.name}</h2>
                    <p className="text-sm text-muted-foreground">{user.email}</p>
                    {user.isAdmin && (
                      <Badge variant="secondary" className="mt-2">
                        Administrator
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-primary/5 rounded-lg border">
                    <div className="flex items-center space-x-2">
                      <Coins className="w-4 h-4 text-primary" />
                      <span className="text-sm font-medium">Credits Balance</span>
                    </div>
                    <span className="text-lg font-bold text-primary">
                      {user.credits.toFixed(2)} C
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-card rounded-lg border">
                    <div className="flex items-center space-x-2">
                      <ShoppingCart className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm font-medium">Total Orders</span>
                    </div>
                    <span className="text-lg font-bold">
                      {orders.length}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Orders History */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Order History</CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="all" className="w-full">
                  <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="all">
                      All ({orders.length})
                    </TabsTrigger>
                    <TabsTrigger value="pending">
                      Pending ({pendingOrders.length})
                    </TabsTrigger>
                    <TabsTrigger value="completed">
                      Completed ({completedOrders.length})
                    </TabsTrigger>
                    <TabsTrigger value="declined">
                      Declined ({deniedOrders.length})
                    </TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="all" className="space-y-4 mt-4">
                    {orders.length > 0 ? (
                      orders.map((order) => (
                        <OrderCard key={order.orderId} {...order} />
                      ))
                    ) : (
                      <p className="text-center text-muted-foreground py-8">
                        No orders found.
                      </p>
                    )}
                  </TabsContent>
                  
                  <TabsContent value="pending" className="space-y-4 mt-4">
                    {pendingOrders.length > 0 ? (
                      pendingOrders.map((order) => (
                        <OrderCard key={order.orderId} {...order} />
                      ))
                    ) : (
                      <p className="text-center text-muted-foreground py-8">
                        No pending orders.
                      </p>
                    )}
                  </TabsContent>
                  
                  <TabsContent value="completed" className="space-y-4 mt-4">
                    {completedOrders.length > 0 ? (
                      completedOrders.map((order) => (
                        <OrderCard key={order.orderId} {...order} />
                      ))
                    ) : (
                      <p className="text-center text-muted-foreground py-8">
                        No completed orders.
                      </p>
                    )}
                  </TabsContent>
                  
                  <TabsContent value="declined" className="space-y-4 mt-4">
                    {deniedOrders.length > 0 ? (
                      deniedOrders.map((order) => (
                        <OrderCard key={order.orderId} {...order} />
                      ))
                    ) : (
                      <p className="text-center text-muted-foreground py-8">
                        No declined orders.
                      </p>
                    )}
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}