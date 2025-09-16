import ProductCard from '../ProductCard';

export default function ProductCardExample() {
  // Mock product data
  const products = [
    {
      name: "1GB Data",
      priceMMK: 1000,
      priceCredits: 10.00,
      category: "Data",
      operator: "ATOM",
      description: "1GB high-speed data"
    },
    {
      name: "Any-net 50 Mins",
      priceMMK: 800,
      priceCredits: 8.00,
      category: "Minutes",
      operator: "MPT",
      description: "50 minutes any network"
    },
    {
      name: "500 Points",
      priceMMK: 1500,
      priceCredits: 15.00,
      category: "Points",
      operator: "MYTEL",
      description: "500 reward points"
    },
    {
      name: "15k Plan",
      priceMMK: 15000,
      priceCredits: 150.00,
      category: "Packages",
      operator: "OOREDOO",
      description: "24GB + 360mins + 500SMS"
    }
  ];

  return (
    <div className="p-4 bg-background min-h-screen">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl">
        {products.map((product, index) => (
          <ProductCard
            key={index}
            {...product}
            onBuy={() => console.log(`Buy ${product.name} clicked`)}
          />
        ))}
      </div>
    </div>
  );
}