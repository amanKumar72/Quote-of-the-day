import type { Quote } from '@/types/quote';

interface QuoteCardProps {
  quote: Quote;
  index?: number;
  showAuthor?: boolean;
  compact?: boolean;
}

export function QuoteCard({ quote, index, showAuthor = true, compact = false }: QuoteCardProps) {
  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(`"${quote.content}" - ${quote.author}`);
      // You could add a toast notification here
    } catch (err) {
      console.error('Failed to copy quote:', err);
    }
  };

  const shareQuote = async () => {
    try {
      const shareData = {
        title: 'Inspirational Quote',
        text: `"${quote.content}" - ${quote.author}`,
      };
      if (navigator.share) {
        await navigator.share(shareData);
      }
    } catch (err) {
      console.error('Failed to share quote:', err);
    }
  };

  return (
    <div className={`bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 p-6 border border-gray-200 ${compact ? 'p-4' : 'p-6'}`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-2">
          {index && (
            <span className="text-sm font-medium text-gray-500">#{index}</span>
          )}
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={copyToClipboard}
            className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
            title="Copy quote"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </button>
          <button
            onClick={shareQuote}
            className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
            title="Share quote"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m9.032 4.026a9.001 9.001 0 01-7.432 0m9.032-4.026A9.001 9.001 0 0112 3c-4.474 0-8.268 3.12-9.032 7.326m0 0A9.001 9.001 0 0012 21c4.474 0 8.268-3.12 9.032-7.326" />
            </svg>
          </button>
        </div>
      </div>

      <div className="mb-4">
        <svg className="w-8 h-8 text-indigo-200 mb-2" fill="currentColor" viewBox="0 0 24 24">
          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
        </svg>
        <p className={`text-gray-800 leading-relaxed ${compact ? 'text-base' : 'text-lg'} font-medium italic`}>
          {quote.content}
        </p>
      </div>

      {showAuthor && (
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div>
            <p className="text-sm font-medium text-gray-900">{quote.author}</p>
            {quote.tags.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-1">
                {quote.tags.slice(0, 3).map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 text-xs font-medium bg-indigo-100 text-indigo-800 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
                {quote.tags.length > 3 && (
                  <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-600 rounded-full">
                    +{quote.tags.length - 3}
                  </span>
                )}
              </div>
            )}
          </div>
          <div className="text-xs text-gray-500">
            {quote.length} chars
          </div>
        </div>
      )}
    </div>
  );
}
