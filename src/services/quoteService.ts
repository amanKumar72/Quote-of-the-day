import type { Quote, QuotesApiResponse } from '@/types/quote';

const API_ENDPOINT = 'https://api.freeapi.app/api/v1/public/quotes';

export interface QuotesResponse {
  quotes: Quote[];
  currentPage: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  totalItems: number;
}

export class QuoteService {
  static async getQuotes(page: number = 1, limit: number = 10): Promise<QuotesResponse> {
    try {
      const url = `${API_ENDPOINT}?page=${page}&limit=${limit}`;
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data: QuotesApiResponse = await response.json();
      
      if (!data.success) {
        throw new Error(data.message || 'Failed to fetch quotes');
      }
      
      return {
        quotes: data.data.data,
        currentPage: data.data.page,
        totalPages: data.data.totalPages,
        hasNextPage: data.data.nextPage,
        hasPreviousPage: data.data.previousPage,
        totalItems: data.data.totalItems,
      };
    } catch (error) {
      console.error('Error fetching quotes:', error);
      throw error;
    }
  }

  static async getRandomQuote(): Promise<Quote> {
    try {
      // Get a random page between 1 and 30 (since there are 30 pages total)
      const randomPage = Math.floor(Math.random() * 30) + 1;
      const response = await this.getQuotes(randomPage, 1);
      return response.quotes[0];
    } catch (error) {
      console.error('Error fetching random quote:', error);
      throw error;
    }
  }
}
