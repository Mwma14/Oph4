import { useState } from "react";
import { Switch, Route } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, LogIn, ShoppingBag, CreditCard, Package, HelpCircle, User, Settings, LogOut } from "lucide-react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

function AuthGuard({ children }: { children: React.ReactNode }) {
  const { user, loading, signInWithGoogle } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CardTitle>Myanmar Telecom Services</CardTitle>
            <CardDescription>Sign in to access your account</CardDescription>
          </CardHeader>
          <CardContent>
            <Button 
              onClick={signInWithGoogle} 
              className="w-full"
              data-testid="button-google-signin"
            >
              <LogIn className="w-4 h-4 mr-2" />
              Sign in with Google
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return <>{children}</>;
}

function UserHeader() {
  const { user, signOut, isAdmin } = useAuth();
  const [showDropdown, setShowDropdown] = useState(false);

  if (!user) return null;

  return (
    <header className="bg-background border-b">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div>
          <h1 className="text-xl font-bold">Telecom Services</h1>
          <p className="text-sm text-muted-foreground">
            Credits: <span className="font-semibold text-primary">{parseFloat(user.credits).toFixed(2)} C</span>
          </p>
        </div>
        
        <div className="relative">
          <Button 
            variant="ghost" 
            onClick={() => setShowDropdown(!showDropdown)}
            data-testid="button-user-menu"
          >
            <User className="w-4 h-4 mr-2" />
            {user.name}
          </Button>
          
          {showDropdown && (
            <div className="absolute right-0 mt-2 w-48 bg-background border rounded-md shadow-lg z-50">
              <div className="py-1">
                <button 
                  className="w-full text-left px-4 py-2 hover:bg-accent"
                  onClick={() => { window.location.href = '/profile'; setShowDropdown(false); }}
                  data-testid="link-profile"
                >
                  <User className="w-4 h-4 inline mr-2" />
                  Profile
                </button>
                {isAdmin && (
                  <button 
                    className="w-full text-left px-4 py-2 hover:bg-accent"
                    onClick={() => { window.location.href = '/admin'; setShowDropdown(false); }}
                    data-testid="link-admin"
                  >
                    <Settings className="w-4 h-4 inline mr-2" />
                    Admin Panel
                  </button>
                )}
                <button 
                  className="w-full text-left px-4 py-2 hover:bg-accent text-destructive"
                  onClick={signOut}
                  data-testid="button-logout"
                >
                  <LogOut className="w-4 h-4 inline mr-2" />
                  Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

function Dashboard() {
  return (
    <div className="container mx-auto px-4 py-6">
      <h2 className="text-2xl font-bold mb-6" data-testid="text-welcome">Welcome to Telecom Services</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => window.location.href = '/operators'}>
          <CardHeader>
            <CardTitle className="flex items-center">
              <ShoppingBag className="w-5 h-5 mr-2" />
              Browse Products
            </CardTitle>
            <CardDescription>Purchase data, minutes, points and packages</CardDescription>
          </CardHeader>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => window.location.href = '/buy-credits'}>
          <CardHeader>
            <CardTitle className="flex items-center">
              <CreditCard className="w-5 h-5 mr-2" />
              Buy Credits
            </CardTitle>
            <CardDescription>Top up your account with KPay or Wave Pay</CardDescription>
          </CardHeader>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => window.location.href = '/orders'}>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Package className="w-5 h-5 mr-2" />
              My Orders
            </CardTitle>
            <CardDescription>View your order history and status</CardDescription>
          </CardHeader>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center">
              <HelpCircle className="w-5 h-5 mr-2" />
              FAQ & Support
            </CardTitle>
            <CardDescription>Get help and find answers</CardDescription>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
}

function Operators() {
  const { data: operators = [], isLoading } = useQuery({
    queryKey: ['/api/operators'],
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6">
      <h2 className="text-2xl font-bold mb-6">Select Operator</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {operators.map((operator: any) => (
          <Card 
            key={operator.id} 
            className="cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => window.location.href = `/products/${operator.id}`}
            data-testid={`card-operator-${operator.name}`}
          >
            <CardHeader className="text-center">
              <CardTitle>{operator.displayName}</CardTitle>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
}

function Products() {
  const operatorId = window.location.pathname.split('/')[2];
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const { toast } = useToast();
  const { user } = useAuth();

  const { data: categories = [] } = useQuery({
    queryKey: ['/api/categories'],
  });

  const { data: products = [] } = useQuery({
    queryKey: ['/api/products'],
    enabled: !!selectedCategory,
  });

  const orderMutation = useMutation({
    mutationFn: async (orderData: any) => {
      const response = await apiRequest('POST', '/api/orders', orderData);
      return response.json();
    },
    onSuccess: () => {
      toast({ title: "Order placed successfully!" });
      queryClient.invalidateQueries({ queryKey: ['/api/auth/me'] });
    },
    onError: (error: any) => {
      toast({ title: "Order failed", description: error.message, variant: "destructive" });
    },
  });

  const handlePurchase = (product: any) => {
    const phoneNumber = prompt("Enter phone number:");
    if (!phoneNumber) return;

    if (!user || parseFloat(user.credits) < parseFloat(product.priceCredits)) {
      toast({ title: "Insufficient credits", description: "Please buy more credits first", variant: "destructive" });
      return;
    }

    orderMutation.mutate({
      productId: product.id,
      phoneNumber,
      priceCredits: product.priceCredits,
    });
  };

  if (!selectedCategory) {
    return (
      <div className="container mx-auto px-4 py-6">
        <h2 className="text-2xl font-bold mb-6">Select Category</h2>
        <div className="space-y-3">
          {categories.map((category: any) => (
            <Card 
              key={category.id}
              className="cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => setSelectedCategory(category.id)}
              data-testid={`card-category-${category.name}`}
            >
              <CardHeader>
                <CardTitle>{category.displayName}</CardTitle>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6">
      <Button 
        variant="outline" 
        onClick={() => setSelectedCategory(null)}
        className="mb-6"
        data-testid="button-back"
      >
        ← Back to Categories
      </Button>
      
      <h2 className="text-2xl font-bold mb-6">Products</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map((product: any) => (
          <Card key={product.id} data-testid={`card-product-${product.id}`}>
            <CardHeader>
              <CardTitle>{product.name}</CardTitle>
              <CardDescription>{product.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-sm">Price: {product.priceMMK?.toLocaleString()} MMK</p>
                <p className="text-sm">Credits: {parseFloat(product.priceCredits || '0').toFixed(2)} C</p>
                <Button 
                  onClick={() => handlePurchase(product)}
                  className="w-full"
                  disabled={orderMutation.isPending}
                  data-testid={`button-buy-${product.id}`}
                >
                  {orderMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : "Buy Now"}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function Orders() {
  const { data: orders = [], isLoading } = useQuery({
    queryKey: ['/api/orders'],
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6">
      <h2 className="text-2xl font-bold mb-6">My Orders</h2>
      
      <div className="space-y-4">
        {orders.length === 0 ? (
          <Card>
            <CardContent className="text-center py-8">
              <p className="text-muted-foreground">No orders found</p>
            </CardContent>
          </Card>
        ) : (
          orders.map((order: any) => (
            <Card key={order.id} data-testid={`card-order-${order.id}`}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">Order #{order.id.slice(-8)}</CardTitle>
                    <CardDescription>Phone: {order.phoneNumber}</CardDescription>
                  </div>
                  <Badge 
                    variant={order.status === 'completed' ? 'default' : order.status === 'pending' ? 'secondary' : 'destructive'}
                    data-testid={`status-${order.status}`}
                  >
                    {order.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm">Credits: {parseFloat(order.priceCredits).toFixed(2)} C</p>
                <p className="text-xs text-muted-foreground">
                  {new Date(order.createdAt).toLocaleString()}
                </p>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}

function BuyCredits() {
  const [amount, setAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const { toast } = useToast();

  const creditMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await apiRequest('POST', '/api/credit-requests', data);
      return response.json();
    },
    onSuccess: () => {
      toast({ title: "Credit request submitted", description: "Please wait for admin approval" });
      setAmount("");
      setPaymentMethod("");
    },
    onError: (error: any) => {
      toast({ title: "Request failed", description: error.message, variant: "destructive" });
    },
  });

  const handleSubmit = () => {
    const amountNum = parseInt(amount);
    if (!amountNum || amountNum < 100) {
      toast({ title: "Invalid amount", description: "Minimum 100 MMK required", variant: "destructive" });
      return;
    }
    if (!paymentMethod) {
      toast({ title: "Select payment method", variant: "destructive" });
      return;
    }

    creditMutation.mutate({
      amountMMK: amountNum,
      paymentMethod,
      paymentProofUrl: "pending_upload", // In real app, handle file upload
    });
  };

  const quickAmounts = [1000, 3000, 5000, 10000];

  return (
    <div className="container mx-auto px-4 py-6 max-w-md">
      <h2 className="text-2xl font-bold mb-6">Buy Credits</h2>
      
      <Card>
        <CardHeader>
          <CardTitle>Top Up Credits</CardTitle>
          <CardDescription>100 MMK = 1 Credit</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium">Quick amounts</label>
            <div className="grid grid-cols-2 gap-2 mt-2">
              {quickAmounts.map(amt => (
                <Button
                  key={amt}
                  variant="outline"
                  onClick={() => setAmount(amt.toString())}
                  data-testid={`button-amount-${amt}`}
                >
                  {amt.toLocaleString()} MMK
                </Button>
              ))}
            </div>
          </div>
          
          <div>
            <label className="text-sm font-medium">Custom amount (MMK)</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full mt-1 p-2 border rounded"
              placeholder="Enter amount"
              data-testid="input-custom-amount"
            />
            {amount && (
              <p className="text-xs text-muted-foreground mt-1">
                You will get: {(parseInt(amount) / 100).toFixed(2)} Credits
              </p>
            )}
          </div>
          
          <div>
            <label className="text-sm font-medium">Payment Method</label>
            <div className="grid grid-cols-2 gap-2 mt-2">
              <Button
                variant={paymentMethod === 'kpay' ? 'default' : 'outline'}
                onClick={() => setPaymentMethod('kpay')}
                data-testid="button-kpay"
              >
                KPay
              </Button>
              <Button
                variant={paymentMethod === 'wavepay' ? 'default' : 'outline'}
                onClick={() => setPaymentMethod('wavepay')}
                data-testid="button-wavepay"
              >
                Wave Pay
              </Button>
            </div>
          </div>
          
          {paymentMethod && (
            <div className="p-3 bg-muted rounded">
              <p className="text-sm font-medium">Payment Instructions:</p>
              <p className="text-xs">Transfer to: 09 987 654 321</p>
              <p className="text-xs">Name: Telecom Services</p>
              <p className="text-xs mt-2">After payment, click submit to send request for approval.</p>
            </div>
          )}
          
          <Button
            onClick={handleSubmit}
            disabled={!amount || !paymentMethod || creditMutation.isPending}
            className="w-full"
            data-testid="button-submit-credit-request"
          >
            {creditMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : "Submit Request"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

function AppRoutes() {
  return (
    <div className="min-h-screen bg-background">
      <UserHeader />
      <Switch>
        <Route path="/" component={Dashboard} />
        <Route path="/operators" component={Operators} />
        <Route path="/products/:operatorId" component={Products} />
        <Route path="/orders" component={Orders} />
        <Route path="/buy-credits" component={BuyCredits} />
        <Route component={() => <div className="container mx-auto px-4 py-6"><h1>Page not found</h1></div>} />
      </Switch>
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthGuard>
          <AppRoutes />
        </AuthGuard>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}