import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { eq, and } from "drizzle-orm";
import {
  type User,
  type InsertUser,
  type Operator,
  type InsertOperator,
  type Category,
  type InsertCategory,
  type Product,
  type InsertProduct,
  type Order,
  type InsertOrder,
  type CreditRequest,
  type InsertCreditRequest,
  users,
  operators,
  categories,
  products,
  orders,
  creditRequests,
} from "@shared/schema";

// Database connection pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL!,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
});

export const db = drizzle(pool);

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUserCredits(userId: string, credits: string): Promise<void>;
  updateUserRole(userId: string, role: 'user' | 'admin'): Promise<void>;
  banUser(userId: string): Promise<void>;
  unbanUser(userId: string): Promise<void>;
  
  // Operators
  getOperators(): Promise<Operator[]>;
  createOperator(operator: InsertOperator): Promise<Operator>;
  updateOperator(id: string, operator: Partial<InsertOperator>): Promise<void>;
  
  // Categories
  getCategories(): Promise<Category[]>;
  createCategory(category: InsertCategory): Promise<Category>;
  updateCategory(id: string, category: Partial<InsertCategory>): Promise<void>;
  
  // Products
  getProducts(): Promise<Product[]>;
  getProductsByOperatorAndCategory(operatorId: string, categoryId: string): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, product: Partial<InsertProduct>): Promise<void>;
  deleteProduct(id: string): Promise<void>;
  
  // Orders
  getOrders(): Promise<Order[]>;
  getOrdersByUser(userId: string): Promise<Order[]>;
  createOrder(order: InsertOrder): Promise<Order>;
  updateOrderStatus(id: string, status: 'pending' | 'approved' | 'denied' | 'completed', adminNotes?: string): Promise<void>;
  
  // Credit Requests
  getCreditRequests(): Promise<CreditRequest[]>;
  getCreditRequestsByUser(userId: string): Promise<CreditRequest[]>;
  createCreditRequest(creditRequest: InsertCreditRequest): Promise<CreditRequest>;
  updateCreditRequestStatus(id: string, status: 'pending' | 'approved' | 'denied', adminNotes?: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // Users
  async getUser(id: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
    return result[0];
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.email, email)).limit(1);
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const result = await db.insert(users).values(insertUser).returning();
    return result[0];
  }

  async updateUserCredits(userId: string, credits: string): Promise<void> {
    await db.update(users).set({ credits, updatedAt: new Date() }).where(eq(users.id, userId));
  }

  async updateUserRole(userId: string, role: 'user' | 'admin'): Promise<void> {
    await db.update(users).set({ role, updatedAt: new Date() }).where(eq(users.id, userId));
  }

  async banUser(userId: string): Promise<void> {
    await db.update(users).set({ isBanned: true, updatedAt: new Date() }).where(eq(users.id, userId));
  }

  async unbanUser(userId: string): Promise<void> {
    await db.update(users).set({ isBanned: false, updatedAt: new Date() }).where(eq(users.id, userId));
  }

  // Operators
  async getOperators(): Promise<Operator[]> {
    return await db.select().from(operators).where(eq(operators.isActive, true));
  }

  async createOperator(operator: InsertOperator): Promise<Operator> {
    const result = await db.insert(operators).values(operator).returning();
    return result[0];
  }

  async updateOperator(id: string, operator: Partial<InsertOperator>): Promise<void> {
    await db.update(operators).set(operator).where(eq(operators.id, id));
  }

  // Categories
  async getCategories(): Promise<Category[]> {
    return await db.select().from(categories).where(eq(categories.isActive, true)).orderBy(categories.sortOrder);
  }

  async createCategory(category: InsertCategory): Promise<Category> {
    const result = await db.insert(categories).values(category).returning();
    return result[0];
  }

  async updateCategory(id: string, category: Partial<InsertCategory>): Promise<void> {
    await db.update(categories).set(category).where(eq(categories.id, id));
  }

  // Products
  async getProducts(): Promise<Product[]> {
    return await db.select().from(products).where(eq(products.isActive, true)).orderBy(products.sortOrder);
  }

  async getProductsByOperatorAndCategory(operatorId: string, categoryId: string): Promise<Product[]> {
    return await db.select().from(products)
      .where(and(
        eq(products.operatorId, operatorId),
        eq(products.categoryId, categoryId),
        eq(products.isActive, true)
      ))
      .orderBy(products.sortOrder);
  }

  async createProduct(product: InsertProduct): Promise<Product> {
    const result = await db.insert(products).values(product).returning();
    return result[0];
  }

  async updateProduct(id: string, product: Partial<InsertProduct>): Promise<void> {
    await db.update(products).set({ ...product, updatedAt: new Date() }).where(eq(products.id, id));
  }

  async deleteProduct(id: string): Promise<void> {
    await db.update(products).set({ isActive: false, updatedAt: new Date() }).where(eq(products.id, id));
  }

  // Orders
  async getOrders(): Promise<Order[]> {
    return await db.select().from(orders).orderBy(orders.createdAt);
  }

  async getOrdersByUser(userId: string): Promise<Order[]> {
    return await db.select().from(orders).where(eq(orders.userId, userId)).orderBy(orders.createdAt);
  }

  async createOrder(order: InsertOrder): Promise<Order> {
    const result = await db.insert(orders).values(order).returning();
    return result[0];
  }

  async updateOrderStatus(id: string, status: 'pending' | 'approved' | 'denied' | 'completed', adminNotes?: string): Promise<void> {
    await db.update(orders).set({ status, adminNotes, updatedAt: new Date() }).where(eq(orders.id, id));
  }

  // Credit Requests
  async getCreditRequests(): Promise<CreditRequest[]> {
    return await db.select().from(creditRequests).orderBy(creditRequests.createdAt);
  }

  async getCreditRequestsByUser(userId: string): Promise<CreditRequest[]> {
    return await db.select().from(creditRequests).where(eq(creditRequests.userId, userId)).orderBy(creditRequests.createdAt);
  }

  async createCreditRequest(creditRequest: InsertCreditRequest): Promise<CreditRequest> {
    const result = await db.insert(creditRequests).values(creditRequest).returning();
    return result[0];
  }

  async updateCreditRequestStatus(id: string, status: 'pending' | 'approved' | 'denied', adminNotes?: string): Promise<void> {
    await db.update(creditRequests).set({ status, adminNotes, updatedAt: new Date() }).where(eq(creditRequests.id, id));
  }
}

export const storage = new DatabaseStorage();