import OrderCard from '../OrderCard';

export default function OrderCardExample() {
  // Mock order data  
  const orders = [
    {
      orderId: "ORD-175771394300",
      productName: "500 Points",
      priceCredits: 15.00,
      phoneNumber: "09789037037",
      status: 'pending' as const,
      date: "9/13/2025, 4:22:04 AM",
      operator: "atom"
    },
    {
      orderId: "ORD-175771394301", 
      productName: "1GB Data",
      priceCredits: 10.00,
      phoneNumber: "09123456789",
      status: 'approved' as const,
      date: "9/12/2025, 2:15:30 PM",
      operator: "mytel"
    },
    {
      orderId: "ORD-175771394302",
      productName: "Any-net 100 Mins", 
      priceCredits: 15.50,
      phoneNumber: "09987654321",
      status: 'declined' as const,
      date: "9/11/2025, 8:45:22 AM",
      operator: "mpt"
    }
  ];

  return (
    <div className="p-4 bg-background min-h-screen">
      <div className="space-y-4 max-w-2xl">
        <h2 className="text-xl font-bold text-foreground">Order History</h2>
        {orders.map((order) => (
          <OrderCard key={order.orderId} {...order} />
        ))}
      </div>
    </div>
  );
}