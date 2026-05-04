import { Button } from '@/components/ui/button';
import { QuoteCard } from '@/components/QuoteCard';
import type { Quote } from '@/types/quote';

type ViewMode = 'gallery' | 'grid' | 'single';

interface QuotesListProps {
  quotes: Quote[];
  isLoading: boolean;
  viewMode: ViewMode;
  onRefresh: () => void;
  onGetRandomQuote: () => void;
}

export function QuotesList({
  quotes,
  isLoading,
  viewMode,
  onRefresh,
}: QuotesListProps) {
  if (isLoading && quotes.length === 0) {
    return (
      <div className={viewMode === 'grid' ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-6"}>
        {[...Array(12)].map((_, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md p-6 animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
            <div className="space-y-2">
              <div className="h-4 bg-gray-200 rounded"></div>
              <div className="h-4 bg-gray-200 rounded w-5/6"></div>
              <div className="h-4 bg-gray-200 rounded w-4/6"></div>
            </div>
            <div className="flex justify-end mt-6 space-x-2">
              <div className="h-8 w-16 bg-gray-200 rounded"></div>
              <div className="h-8 w-16 bg-gray-200 rounded"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <h2 className="text-2xl font-bold text-gray-800 mb-1">
            {viewMode === 'gallery' && 'All Quotes'}
            {viewMode === 'grid' && 'Quotes Grid'}
            {viewMode === 'single' && 'Random Quote'}
          </h2>
          <p className="text-sm text-gray-600">
            Showing {quotes.length} quotes
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            onClick={onRefresh}
            disabled={isLoading}
            size="sm"
            className="flex items-center space-x-2 cursor-pointer"
          >
            <span>🔄</span>
            <span>{isLoading ? 'Loading...' : 'Refresh'}</span>
          </Button>
        </div>
      </div>

      <div className={viewMode === 'grid' ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-6"}>
        {quotes.map((quote, index) => (
          <QuoteCard
            key={quote.id}
            quote={quote}
            index={index + 1}
            compact={viewMode === 'grid'}
          />
        ))}
      </div>

      {quotes.length > 0 && (
        <div className="text-center pt-8 border-t border-gray-200">
          <p className="text-sm text-gray-500">
            That's all {quotes.length} quotes! Enjoy sharing them with friends.
          </p>
        </div>
      )}
    </div>
  );
}
