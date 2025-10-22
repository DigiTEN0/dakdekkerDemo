import { type SiteConfig, type InsertSiteConfig, type QuoteRequest, type InsertQuoteRequest, type AdminUser, type InsertAdminUser } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Admin User Methods
  getAdminUser(id: string): Promise<AdminUser | undefined>;
  getAdminUserByEmail(email: string): Promise<AdminUser | undefined>;
  createAdminUser(user: InsertAdminUser): Promise<AdminUser>;
  
  // Site Config Methods
  getSiteConfig(): Promise<SiteConfig | undefined>;
  updateSiteConfig(config: InsertSiteConfig): Promise<SiteConfig>;
  
  // Quote Request Methods
  createQuoteRequest(quote: InsertQuoteRequest): Promise<QuoteRequest>;
  getQuoteRequests(): Promise<QuoteRequest[]>;
  getQuoteRequest(id: string): Promise<QuoteRequest | undefined>;
}

export class MemStorage implements IStorage {
  private adminUsers: Map<string, AdminUser>;
  private siteConfig: SiteConfig | null;
  private quoteRequests: Map<string, QuoteRequest>;

  constructor() {
    this.adminUsers = new Map();
    this.siteConfig = null;
    this.quoteRequests = new Map();
    
    // Initialize default site config
    this.siteConfig = {
      id: randomUUID(),
      businessName: "DakPro Nederland",
      logoUrl: null,
      phone: "+31 20 123 4567",
      email: "info@dakpro.nl",
      whatsappNumber: "31201234567",
      address: "Hoofdstraat 123, 1012 AB Amsterdam",
      updatedAt: new Date(),
    };
  }

  // Admin User Methods
  async getAdminUser(id: string): Promise<AdminUser | undefined> {
    return this.adminUsers.get(id);
  }

  async getAdminUserByEmail(email: string): Promise<AdminUser | undefined> {
    return Array.from(this.adminUsers.values()).find(
      (user) => user.email === email,
    );
  }

  async createAdminUser(insertUser: InsertAdminUser): Promise<AdminUser> {
    const id = randomUUID();
    const user: AdminUser = { ...insertUser, id };
    this.adminUsers.set(id, user);
    return user;
  }

  // Site Config Methods
  async getSiteConfig(): Promise<SiteConfig | undefined> {
    return this.siteConfig || undefined;
  }

  async updateSiteConfig(config: InsertSiteConfig): Promise<SiteConfig> {
    const updatedConfig: SiteConfig = {
      id: this.siteConfig?.id || randomUUID(),
      ...config,
      updatedAt: new Date(),
    };
    this.siteConfig = updatedConfig;
    return updatedConfig;
  }

  // Quote Request Methods
  async createQuoteRequest(insertQuote: InsertQuoteRequest): Promise<QuoteRequest> {
    const id = randomUUID();
    const quote: QuoteRequest = {
      ...insertQuote,
      id,
      createdAt: new Date(),
    };
    this.quoteRequests.set(id, quote);
    return quote;
  }

  async getQuoteRequests(): Promise<QuoteRequest[]> {
    return Array.from(this.quoteRequests.values()).sort(
      (a, b) => (b.createdAt?.getTime() || 0) - (a.createdAt?.getTime() || 0)
    );
  }

  async getQuoteRequest(id: string): Promise<QuoteRequest | undefined> {
    return this.quoteRequests.get(id);
  }
}

export const storage = new MemStorage();
