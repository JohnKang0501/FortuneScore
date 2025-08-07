import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { FortuneCalculator } from "./services/fortuneCalculator";
import { fortuneRequestSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Calculate fortune reading
  app.post("/api/fortune", async (req, res) => {
    try {
      const request = fortuneRequestSchema.parse(req.body);
      
      // Calculate fortune using multiple methods
      const fortuneResult = await FortuneCalculator.calculateFortune(request);
      
      // Store the reading (optional - for future features)
      const reading = await storage.createFortuneReading({
        userId: null, // No user system yet
        birthDate: request.birthDate,
        birthTime: request.birthTime,
        birthLocation: request.birthLocation || null,
        category: request.category,
        timespan: request.timespan,
        scores: fortuneResult.scores,
        dailyScores: fortuneResult.dailyScores,
        insights: fortuneResult.insights,
      });
      
      res.json({
        id: reading.id,
        ...fortuneResult,
      });
      
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({
          message: "Invalid request data",
          errors: error.errors,
        });
      } else {
        console.error("Fortune calculation error:", error);
        res.status(500).json({
          message: "Failed to calculate fortune",
        });
      }
    }
  });

  // Get saved fortune reading
  app.get("/api/fortune/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const reading = await storage.getFortuneReading(id);
      
      if (!reading) {
        res.status(404).json({ message: "Fortune reading not found" });
        return;
      }
      
      res.json({
        id: reading.id,
        scores: reading.scores,
        dailyScores: reading.dailyScores,
        insights: reading.insights,
        category: reading.category,
        timespan: reading.timespan,
        createdAt: reading.createdAt,
      });
      
    } catch (error) {
      console.error("Get fortune reading error:", error);
      res.status(500).json({
        message: "Failed to retrieve fortune reading",
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
