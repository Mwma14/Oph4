import UserProfile from '../UserProfile';

export default function UserProfileExample() {
  // Mock user data
  const mockUser = {
    name: "Tw",
    email: "user@example.com",
    credits: 99999.99,
    isAdmin: false
  };

  // Mock orders data
  const mockOrders = [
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
    <UserProfile
      onBack={() => console.log('Back to dashboard')}
      user={mockUser}
      orders={mockOrders}
    />
  );
}