import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { createClient } from "@supabase/supabase-js";
import { insertUserSchema, insertProductSchema, insertOrderSchema, insertCreditRequestSchema } from "@shared/schema";

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_ANON_KEY!
);

// Auth middleware
async function authenticateUser(req: any, res: any, next: any) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Missing or invalid authorization header' });
    }

    const token = authHeader.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(token);
    
    if (error || !user) {
      return res.status(401).json({ error: 'Invalid token' });
    }

    (req as any).user = user;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Authentication failed' });
  }
}

// Admin middleware
async function requireAdmin(req: any, res: any, next: any) {
  try {
    const dbUser = await storage.getUserByEmail((req as any).user.email);
    if (!dbUser || dbUser.role !== 'admin' || dbUser.email !== 'thewayofthedragg@gmail.com') {
      return res.status(403).json({ error: 'Admin access required' });
    }
    (req as any).dbUser = dbUser;
    next();
  } catch (error) {
    res.status(403).json({ error: 'Admin verification failed' });
  }
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth routes
  app.post('/api/auth/sync', authenticateUser, async (req, res) => {
    try {
      const { email, name, profilePicture } = req.body;
      
      let user = await storage.getUserByEmail(email);
      if (!user) {
        const userData = insertUserSchema.parse({
          email,
          name,
          profilePicture,
          role: email === 'thewayofthedragg@gmail.com' ? 'admin' : 'user',
        });
        user = await storage.createUser(userData);
      }
      
      res.json(user);
    } catch (error) {
      res.status(400).json({ error: 'Failed to sync user data' });
    }
  });

  app.get('/api/auth/me', authenticateUser, async (req, res) => {
    try {
      const user = await storage.getUserByEmail(req.user.email);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      res.json(user);
    } catch (error) {
      res.status(500).json({ error: 'Failed to get user data' });
    }
  });

  // Operators routes
  app.get('/api/operators', async (req, res) => {
    try {
      const operators = await storage.getOperators();
      res.json(operators);
    } catch (error) {
      res.status(500).json({ error: 'Failed to get operators' });
    }
  });

  // Categories routes
  app.get('/api/categories', async (req, res) => {
    try {
      const categories = await storage.getCategories();
      res.json(categories);
    } catch (error) {
      res.status(500).json({ error: 'Failed to get categories' });
    }
  });

  // Products routes
  app.get('/api/products', async (req, res) => {
    try {
      const { operatorId, categoryId } = req.query;
      if (operatorId && categoryId) {
        const products = await storage.getProductsByOperatorAndCategory(
          operatorId as string, 
          categoryId as string
        );
        res.json(products);
      } else {
        const products = await storage.getProducts();
        res.json(products);
      }
    } catch (error) {
      res.status(500).json({ error: 'Failed to get products' });
    }
  });

  // Orders routes
  app.get('/api/orders', authenticateUser, async (req, res) => {
    try {
      const user = await storage.getUserByEmail(req.user.email);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      
      const orders = await storage.getOrdersByUser(user.id);
      res.json(orders);
    } catch (error) {
      res.status(500).json({ error: 'Failed to get orders' });
    }
  });

  app.post('/api/orders', authenticateUser, async (req, res) => {
    try {
      const user = await storage.getUserByEmail(req.user.email);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      const { productId, phoneNumber, priceCredits } = req.body;
      
      // Check if user has enough credits
      const userCredits = parseFloat(user.credits);
      const orderCost = parseFloat(priceCredits);
      
      if (userCredits < orderCost) {
        return res.status(400).json({ error: 'Insufficient credits' });
      }

      // Create order
      const orderData = insertOrderSchema.parse({
        userId: user.id,
        productId,
        phoneNumber,
        priceCredits: priceCredits.toString(),
      });
      
      const order = await storage.createOrder(orderData);
      
      // Deduct credits
      const newCredits = (userCredits - orderCost).toFixed(2);
      await storage.updateUserCredits(user.id, newCredits);
      
      res.json(order);
    } catch (error) {
      res.status(400).json({ error: 'Failed to create order' });
    }
  });

  // Credit requests routes
  app.get('/api/credit-requests', authenticateUser, async (req, res) => {
    try {
      const user = await storage.getUserByEmail(req.user.email);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      
      const creditRequests = await storage.getCreditRequestsByUser(user.id);
      res.json(creditRequests);
    } catch (error) {
      res.status(500).json({ error: 'Failed to get credit requests' });
    }
  });

  app.post('/api/credit-requests', authenticateUser, async (req, res) => {
    try {
      const user = await storage.getUserByEmail(req.user.email);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      const { amountMMK, paymentMethod, paymentProofUrl } = req.body;
      const creditsRequested = (amountMMK / 100).toFixed(2);
      
      const creditRequestData = insertCreditRequestSchema.parse({
        userId: user.id,
        amountMMK,
        creditsRequested,
        paymentMethod: paymentMethod.toLowerCase(),
        paymentProofUrl,
      });
      
      const creditRequest = await storage.createCreditRequest(creditRequestData);
      res.json(creditRequest);
    } catch (error) {
      res.status(400).json({ error: 'Failed to create credit request' });
    }
  });

  // Admin routes
  app.get('/api/admin/orders', authenticateUser, requireAdmin, async (req, res) => {
    try {
      const orders = await storage.getOrders();
      res.json(orders);
    } catch (error) {
      res.status(500).json({ error: 'Failed to get orders' });
    }
  });

  app.patch('/api/admin/orders/:id', authenticateUser, requireAdmin, async (req, res) => {
    try {
      const { id } = req.params;
      const { status, adminNotes } = req.body;
      
      await storage.updateOrderStatus(id, status, adminNotes);
      res.json({ success: true });
    } catch (error) {
      res.status(400).json({ error: 'Failed to update order' });
    }
  });

  app.get('/api/admin/credit-requests', authenticateUser, requireAdmin, async (req, res) => {
    try {
      const creditRequests = await storage.getCreditRequests();
      res.json(creditRequests);
    } catch (error) {
      res.status(500).json({ error: 'Failed to get credit requests' });
    }
  });

  app.patch('/api/admin/credit-requests/:id', authenticateUser, requireAdmin, async (req, res) => {
    try {
      const { id } = req.params;
      const { status, adminNotes } = req.body;
      
      if (status === 'approved') {
        // Find the credit request and add credits to user
        const creditRequests = await storage.getCreditRequests();
        const creditRequest = creditRequests.find(cr => cr.id === id);
        
        if (creditRequest) {
          const user = await storage.getUser(creditRequest.userId);
          if (user) {
            const currentCredits = parseFloat(user.credits);
            const newCredits = (currentCredits + parseFloat(creditRequest.creditsRequested)).toFixed(2);
            await storage.updateUserCredits(user.id, newCredits);
          }
        }
      }
      
      await storage.updateCreditRequestStatus(id, status, adminNotes);
      res.json({ success: true });
    } catch (error) {
      res.status(400).json({ error: 'Failed to update credit request' });
    }
  });

  app.post('/api/admin/products', authenticateUser, requireAdmin, async (req, res) => {
    try {
      const productData = insertProductSchema.parse(req.body);
      const product = await storage.createProduct(productData);
      res.json(product);
    } catch (error) {
      res.status(400).json({ error: 'Failed to create product' });
    }
  });

  app.patch('/api/admin/products/:id', authenticateUser, requireAdmin, async (req, res) => {
    try {
      const { id } = req.params;
      await storage.updateProduct(id, req.body);
      res.json({ success: true });
    } catch (error) {
      res.status(400).json({ error: 'Failed to update product' });
    }
  });

  app.patch('/api/admin/users/:id', authenticateUser, requireAdmin, async (req, res) => {
    try {
      const { id } = req.params;
      const { action, credits } = req.body;
      
      switch (action) {
        case 'ban':
          await storage.banUser(id);
          break;
        case 'unban':
          await storage.unbanUser(id);
          break;
        case 'updateCredits':
          await storage.updateUserCredits(id, credits);
          break;
        case 'makeAdmin':
          await storage.updateUserRole(id, 'admin');
          break;
        case 'removeAdmin':
          await storage.updateUserRole(id, 'user');
          break;
      }
      
      res.json({ success: true });
    } catch (error) {
      res.status(400).json({ error: 'Failed to update user' });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
