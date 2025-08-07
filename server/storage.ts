import { type User, type InsertUser, type FortuneReading, type InsertFortuneReading } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getFortuneReading(id: string): Promise<FortuneReading | undefined>;
  createFortuneReading(reading: InsertFortuneReading): Promise<FortuneReading>;
  getFortuneReadingsByUser(userId: string): Promise<FortuneReading[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private fortuneReadings: Map<string, FortuneReading>;

  constructor() {
    this.users = new Map();
    this.fortuneReadings = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getFortuneReading(id: string): Promise<FortuneReading | undefined> {
    return this.fortuneReadings.get(id);
  }

  async createFortuneReading(insertReading: InsertFortuneReading): Promise<FortuneReading> {
    const id = randomUUID();
    const reading: FortuneReading = {
      ...insertReading,
      id,
      createdAt: new Date(),
    };
    this.fortuneReadings.set(id, reading);
    return reading;
  }

  async getFortuneReadingsByUser(userId: string): Promise<FortuneReading[]> {
    return Array.from(this.fortuneReadings.values()).filter(
      (reading) => reading.userId === userId,
    );
  }
}

export const storage = new MemStorage();
