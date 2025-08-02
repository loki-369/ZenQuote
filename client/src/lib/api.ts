import { apiRequest } from "./queryClient";
import type { Quote, InsertQuote } from "@shared/schema";

export const api = {
  quotes: {
    getAll: async (): Promise<Quote[]> => {
      const response = await apiRequest("GET", "/api/quotes");
      return response.json();
    },

    getRandom: async (): Promise<Quote> => {
      const response = await apiRequest("GET", "/api/quotes/random");
      return response.json();
    },

    getRecent: async (limit: number = 6): Promise<Quote[]> => {
      const response = await apiRequest("GET", `/api/quotes/recent?limit=${limit}`);
      return response.json();
    },

    create: async (quote: InsertQuote): Promise<Quote> => {
      const response = await apiRequest("POST", "/api/quotes", quote);
      return response.json();
    },

    getById: async (id: string): Promise<Quote> => {
      const response = await apiRequest("GET", `/api/quotes/${id}`);
      return response.json();
    },
  },
};
