import { type Quote, type InsertQuote, defaultQuotes } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getAllQuotes(): Promise<Quote[]>;
  getRandomQuote(): Promise<Quote>;
  getQuoteById(id: string): Promise<Quote | undefined>;
  createQuote(quote: InsertQuote): Promise<Quote>;
  getRecentQuotes(limit: number): Promise<Quote[]>;
}

export class MemStorage implements IStorage {
  private quotes: Map<string, Quote>;

  constructor() {
    this.quotes = new Map();
    this.initializeDefaultQuotes();
  }

  private initializeDefaultQuotes() {
    defaultQuotes.forEach(quote => {
      const id = randomUUID();
      const fullQuote: Quote = {
        ...quote,
        id,
        createdAt: new Date(),
      };
      this.quotes.set(id, fullQuote);
    });
  }

  async getAllQuotes(): Promise<Quote[]> {
    return Array.from(this.quotes.values()).sort((a, b) => 
      new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
    );
  }

  async getRandomQuote(): Promise<Quote> {
    const allQuotes = Array.from(this.quotes.values());
    const randomIndex = Math.floor(Math.random() * allQuotes.length);
    return allQuotes[randomIndex];
  }

  async getQuoteById(id: string): Promise<Quote | undefined> {
    return this.quotes.get(id);
  }

  async createQuote(insertQuote: InsertQuote): Promise<Quote> {
    const id = randomUUID();
    const quote: Quote = {
      ...insertQuote,
      submittedBy: insertQuote.submittedBy || null,
      id,
      createdAt: new Date(),
    };
    this.quotes.set(id, quote);
    return quote;
  }

  async getRecentQuotes(limit: number = 6): Promise<Quote[]> {
    const allQuotes = await this.getAllQuotes();
    return allQuotes.slice(0, limit);
  }
}

export const storage = new MemStorage();
