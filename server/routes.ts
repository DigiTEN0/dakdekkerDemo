import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import session from "express-session";
import { insertSiteConfigSchema, insertQuoteRequestSchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";

declare module "express-session" {
  interface SessionData {
    adminId?: string;
  }
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Session middleware
  app.use(
    session({
      secret: process.env.SESSION_SECRET || "dakpro-secret-key-change-in-production",
      resave: false,
      saveUninitialized: false,
      cookie: {
        secure: process.env.NODE_ENV === "production",
        httpOnly: true,
        maxAge: 24 * 60 * 60 * 1000, // 24 hours
      },
    })
  );

  // Initialize default admin user
  const existingAdmin = await storage.getAdminUserByEmail("info@digiten.nl");
  if (!existingAdmin) {
    await storage.createAdminUser({
      email: "info@digiten.nl",
      password: "digiten339584!",
    });
  }

  // Auth middleware
  const requireAuth = (req: any, res: any, next: any) => {
    if (!req.session.adminId) {
      return res.status(401).json({ message: "Niet geautoriseerd" });
    }
    next();
  };

  // Admin Login
  app.post("/api/admin/login", async (req, res) => {
    try {
      const { email, password } = req.body;

      const admin = await storage.getAdminUserByEmail(email);
      if (!admin || admin.password !== password) {
        return res.status(401).json({ message: "Ongeldige inloggegevens" });
      }

      req.session.adminId = admin.id;
      res.json({ success: true, message: "Succesvol ingelogd" });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Admin Logout
  app.post("/api/admin/logout", (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ message: "Uitloggen mislukt" });
      }
      res.json({ success: true, message: "Succesvol uitgelogd" });
    });
  });

  // Get Site Config (Public)
  app.get("/api/config", async (req, res) => {
    try {
      const config = await storage.getSiteConfig();
      if (!config) {
        return res.status(404).json({ message: "Configuratie niet gevonden" });
      }
      res.json(config);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Update Site Config (Protected)
  app.put("/api/config", requireAuth, async (req, res) => {
    try {
      const validation = insertSiteConfigSchema.safeParse(req.body);
      if (!validation.success) {
        const error = fromZodError(validation.error);
        return res.status(400).json({ message: error.message });
      }

      const updatedConfig = await storage.updateSiteConfig(validation.data);
      res.json(updatedConfig);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Create Quote Request (Public)
  app.post("/api/quotes", async (req, res) => {
    try {
      const validation = insertQuoteRequestSchema.safeParse(req.body);
      if (!validation.success) {
        const error = fromZodError(validation.error);
        return res.status(400).json({ message: error.message });
      }

      const quote = await storage.createQuoteRequest(validation.data);
      res.status(201).json(quote);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Get All Quote Requests (Protected)
  app.get("/api/quotes", requireAuth, async (req, res) => {
    try {
      const quotes = await storage.getQuoteRequests();
      res.json(quotes);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Get Single Quote Request (Protected)
  app.get("/api/quotes/:id", requireAuth, async (req, res) => {
    try {
      const quote = await storage.getQuoteRequest(req.params.id);
      if (!quote) {
        return res.status(404).json({ message: "Offerte niet gevonden" });
      }
      res.json(quote);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
