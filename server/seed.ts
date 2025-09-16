import { storage } from './storage';

async function seedDatabase() {
  try {
    console.log('Seeding database...');

    // Create operators
    const operators = [
      {
        name: 'atom',
        displayName: 'ATOM',
        logoUrl: '@assets/IMG_20250916_150139_603_1758011569278.jpg',
        colorScheme: 'purple',
        isActive: true,
      },
      {
        name: 'mpt',
        displayName: 'MPT',
        logoUrl: '@assets/images (1)_1758011577977.png',
        colorScheme: 'yellow-blue',
        isActive: true,
      },
      {
        name: 'mytel',
        displayName: 'MYTEL',
        logoUrl: '@assets/images (2)_1758011577958.png',
        colorScheme: 'orange',
        isActive: true,
      },
      {
        name: 'ooredoo',
        displayName: 'OOREDOO',
        logoUrl: '@assets/IMG_20250916_145845_531_1758011569336.jpg',
        colorScheme: 'red',
        isActive: true,
      },
    ];

    console.log('Creating operators...');
    const createdOperators = [];
    for (const operator of operators) {
      const created = await storage.createOperator(operator);
      createdOperators.push(created);
      console.log(`Created operator: ${created.displayName}`);
    }

    // Create categories
    const categories = [
      {
        name: 'data',
        displayName: 'Data',
        icon: 'Database',
        isActive: true,
        sortOrder: 1,
      },
      {
        name: 'minutes',
        displayName: 'Minutes',
        icon: 'Clock',
        isActive: true,
        sortOrder: 2,
      },
      {
        name: 'points',
        displayName: 'Points',
        icon: 'Star',
        isActive: true,
        sortOrder: 3,
      },
      {
        name: 'packages',
        displayName: 'Packages',
        icon: 'Package',
        isActive: true,
        sortOrder: 4,
      },
      {
        name: 'beautiful-numbers',
        displayName: 'Beautiful Numbers',
        icon: 'Phone',
        isActive: true,
        sortOrder: 5,
      },
    ];

    console.log('Creating categories...');
    const createdCategories = [];
    for (const category of categories) {
      const created = await storage.createCategory(category);
      createdCategories.push(created);
      console.log(`Created category: ${created.displayName}`);
    }

    // Create sample products for each operator and category
    console.log('Creating sample products...');
    
    // Data products
    const dataCategory = createdCategories.find(c => c.name === 'data')!;
    for (const operator of createdOperators) {
      const dataProducts = [
        { name: '1GB Data', description: '1GB high-speed data', priceMMK: 1000, priceCredits: '10.00' },
        { name: '2GB Data', description: '2GB high-speed data', priceMMK: 2000, priceCredits: '20.00' },
        { name: '5GB Data', description: '5GB high-speed data', priceMMK: 4500, priceCredits: '45.00' },
      ];
      
      for (const [index, product] of dataProducts.entries()) {
        await storage.createProduct({
          operatorId: operator.id,
          categoryId: dataCategory.id,
          name: product.name,
          description: product.description,
          priceMMK: product.priceMMK,
          priceCredits: product.priceCredits,
          isActive: true,
          sortOrder: index + 1,
        });
      }
    }

    // Minutes products
    const minutesCategory = createdCategories.find(c => c.name === 'minutes')!;
    for (const operator of createdOperators) {
      const minutesProducts = [
        { name: 'Any-net 50 Mins', description: '50 minutes any network', priceMMK: 800, priceCredits: '8.00' },
        { name: 'Any-net 100 Mins', description: '100 minutes any network', priceMMK: 1550, priceCredits: '15.50' },
        { name: 'Any-net 150 Mins', description: '150 minutes any network', priceMMK: 2300, priceCredits: '23.00' },
      ];
      
      for (const [index, product] of minutesProducts.entries()) {
        await storage.createProduct({
          operatorId: operator.id,
          categoryId: minutesCategory.id,
          name: product.name,
          description: product.description,
          priceMMK: product.priceMMK,
          priceCredits: product.priceCredits,
          isActive: true,
          sortOrder: index + 1,
        });
      }
    }

    // Points products
    const pointsCategory = createdCategories.find(c => c.name === 'points')!;
    for (const operator of createdOperators) {
      const pointsProducts = [
        { name: '500 Points', description: '500 reward points', priceMMK: 1500, priceCredits: '15.00' },
        { name: '1000 Points', description: '1000 reward points', priceMMK: 3000, priceCredits: '30.00' },
        { name: '2000 Points', description: '2000 reward points', priceMMK: 5500, priceCredits: '55.00' },
      ];
      
      for (const [index, product] of pointsProducts.entries()) {
        await storage.createProduct({
          operatorId: operator.id,
          categoryId: pointsCategory.id,
          name: product.name,
          description: product.description,
          priceMMK: product.priceMMK,
          priceCredits: product.priceCredits,
          isActive: true,
          sortOrder: index + 1,
        });
      }
    }

    // Packages products
    const packagesCategory = createdCategories.find(c => c.name === 'packages')!;
    for (const operator of createdOperators) {
      const packagesProducts = [
        { name: '15k Plan', description: '24GB + 360mins + 500SMS', priceMMK: 15000, priceCredits: '150.00' },
        { name: '25k Plan', description: '40GB + 700mins + 800SMS', priceMMK: 25000, priceCredits: '250.00' },
      ];
      
      for (const [index, product] of packagesProducts.entries()) {
        await storage.createProduct({
          operatorId: operator.id,
          categoryId: packagesCategory.id,
          name: product.name,
          description: product.description,
          priceMMK: product.priceMMK,
          priceCredits: product.priceCredits,
          isActive: true,
          sortOrder: index + 1,
        });
      }
    }

    // Beautiful numbers products
    const beautifulNumbersCategory = createdCategories.find(c => c.name === 'beautiful-numbers')!;
    for (const operator of createdOperators) {
      const beautifulNumbers = [
        { name: '09789037037', description: 'Premium number', priceMMK: 50000, priceCredits: '500.00' },
        { name: '096666098765', description: 'VIP number', priceMMK: 75000, priceCredits: '750.00' },
      ];
      
      for (const [index, product] of beautifulNumbers.entries()) {
        await storage.createProduct({
          operatorId: operator.id,
          categoryId: beautifulNumbersCategory.id,
          name: product.name,
          description: product.description,
          priceMMK: product.priceMMK,
          priceCredits: product.priceCredits,
          isActive: true,
          sortOrder: index + 1,
        });
      }
    }

    // Create admin user
    const adminUser = await storage.createUser({
      email: 'thewayofthedragg@gmail.com',
      name: 'Admin',
      googleId: null,
      profilePicture: null,
      credits: '99999.99',
      role: 'admin',
      isBanned: false,
    });
    console.log('Created admin user:', adminUser.email);

    console.log('Database seeded successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
  }
}

// Run the seed function
if (import.meta.url === `file://${process.argv[1]}`) {
  seedDatabase();
}

export default seedDatabase;