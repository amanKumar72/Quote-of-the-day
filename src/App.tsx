import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { QuotesList } from '@/components/QuotesList';
import { QuoteCard } from '@/components/QuoteCard';
import { QuoteService } from '@/services/quoteService';
import type { Quote } from '@/types/quote';

type ViewMode = 'gallery' | 'single' | 'grid';

export function App() {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [randomQuote, setRandomQuote] = useState<Quote | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('gallery');

  const fetchAllQuotes = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const allQuotes: Quote[] = [];
      let currentPage = 1;
      let totalPages = 1;
      
      do {
        const response = await QuoteService.getQuotes(currentPage, 50);
        allQuotes.push(...response.quotes);
        totalPages = response.totalPages;
        currentPage++;
        
        // Add a small delay to avoid overwhelming the API
        await new Promise(resolve => setTimeout(resolve, 100));
        
      } while (currentPage <= totalPages);
      
      setQuotes(allQuotes);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch quotes');
      console.error('Error fetching all quotes:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchRandomQuote = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const quote = await QuoteService.getRandomQuote();
      setRandomQuote(quote);
      setViewMode('single');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch random quote');
      console.error('Error fetching random quote:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    
    const loadAllQuotes = async () => {
      setIsLoading(true);
      setError(null);
      
      try {
        const allQuotes: Quote[] = [];
        let currentPage = 1;
        let totalPages = 1;
        
        do {
          const response = await QuoteService.getQuotes(currentPage, 50);
          allQuotes.push(...response.quotes);
          totalPages = response.totalPages;
          currentPage++;
          
          // Add a small delay to avoid overwhelming the API
          await new Promise(resolve => setTimeout(resolve, 100));
          
        } while (currentPage <= totalPages);
        
        if (!controller.signal.aborted) {
          setQuotes(allQuotes);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err instanceof Error ? err.message : 'Failed to fetch quotes');
          console.error('Error fetching all quotes:', err);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };
    
    loadAllQuotes();
    
    return () => {
      controller.abort();
    };
  }, []);

  const handleRefresh = () => {
    if (viewMode === 'single' && randomQuote) {
      fetchRandomQuote();
    } else {
      fetchAllQuotes();
    }
  };

  const handleGetRandomQuote = () => {
    fetchRandomQuote();
  };

  const handleBackToGallery = () => {
    setViewMode('gallery');
    setRandomQuote(null);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-amber-50 to-orange-100 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Quotes Gallery 📚</h1>
          <p className="text-gray-600 mb-6">Discover inspirational quotes from great minds</p>
          
          {/* Enhanced Toggle Controls */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-6">
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <span className="font-medium text-gray-700">{quotes.length} quotes</span>
            </div>
            
            <div className="flex items-center space-x-2 bg-white rounded-lg p-1 shadow-sm">
              <Button
                onClick={() => setViewMode('gallery')}
                variant={viewMode === 'gallery' ? 'default' : 'ghost'}
                size="sm"
                className={`cursor-pointer ${viewMode === 'gallery' ? 'bg-orange-600 hover:bg-orange-700 text-white' : 'text-gray-600 hover:text-gray-800'}`}
              >
                <span>📋</span>
                <span className="ml-1">List</span>
              </Button>
              <Button
                onClick={() => setViewMode('grid')}
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="sm"
                className={`cursor-pointer ${viewMode === 'grid' ? 'bg-orange-600 hover:bg-orange-700 text-white' : 'text-gray-600 hover:text-gray-800'}`}
              >
                <span>⚏</span>
                <span className="ml-1">Grid</span>
              </Button>
              <Button
                onClick={handleGetRandomQuote}
                variant={viewMode === 'single' ? 'default' : 'ghost'}
                size="sm"
                disabled={isLoading}
                className={`cursor-pointer ${viewMode === 'single' ? 'bg-orange-600 hover:bg-orange-700 text-white' : 'text-gray-600 hover:text-gray-800'}`}
              >
                <span>🎲</span>
                <span className="ml-1">Random</span>
              </Button>
            </div>
          </div>
        </div>

        {error && (
          <div className="mb-6">
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-red-700 text-sm mb-2">{error}</p>
              <Button 
                onClick={handleRefresh} 
                variant="outline" 
                size="sm" 
                className="text-red-600 border-red-300 hover:bg-red-50 cursor-pointer"
              >
                Try Again
              </Button>
            </div>
          </div>
        )}

        {viewMode === 'single' && randomQuote ? (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <Button
                onClick={handleBackToGallery}
                variant="outline"
                size="sm"
                className="flex items-center space-x-2 cursor-pointer"
              >
                <span>←</span>
                <span>Back to Gallery</span>
              </Button>
              <Button
                onClick={handleRefresh}
                disabled={isLoading}
                variant="default"

                className="flex items-center space-x-2 cursor-pointer"
              >
                <span>🎲</span>
                <span>{isLoading ? 'Loading...' : 'New Quote'}</span>
              </Button>
            </div>
            
            <div className="max-w-2xl mx-auto">
              <QuoteCard quote={randomQuote} />
            </div>
          </div>
        ) : (
          <QuotesList
            quotes={quotes}
            isLoading={isLoading}
            viewMode={viewMode}
            onRefresh={handleRefresh}
            onGetRandomQuote={handleGetRandomQuote}
          />
        )}

        <div className="text-center mt-8">
          <p className="text-sm text-gray-500">
            {viewMode === 'gallery' && 'Browse through our collection in list view'}
            {viewMode === 'grid' && 'Browse through our collection in grid view'}
            {viewMode === 'single' && 'Enjoy this random quote! Get another one or return to the gallery.'}
          </p>
        </div>
      </div>
    </div>
  );
}

export default App
