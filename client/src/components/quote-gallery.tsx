import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart } from "lucide-react";
import { api } from "@/lib/api";

export function QuoteGallery() {
  const { data: recentQuotes, isLoading } = useQuery({
    queryKey: ["/api/quotes/recent"],
    queryFn: () => api.quotes.getRecent(6),
  });

  const getCategoryColor = (category: string) => {
    const colors = {
      motivation: "bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-300",
      wisdom: "bg-emerald-100 dark:bg-emerald-900 text-emerald-600 dark:text-emerald-300",
      life: "bg-violet-100 dark:bg-violet-900 text-violet-600 dark:text-violet-300",
      success: "bg-amber-100 dark:bg-amber-900 text-amber-600 dark:text-amber-300",
      happiness: "bg-pink-100 dark:bg-pink-900 text-pink-600 dark:text-pink-300",
    };
    return colors[category as keyof typeof colors] || colors.motivation;
  };

  if (isLoading) {
    return (
      <div className="mt-12">
        <h3 className="text-2xl font-bold text-center text-slate-800 dark:text-white mb-8">Recent Quotes</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="bg-white/40 dark:bg-slate-900/40 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20 dark:border-slate-700/20 animate-pulse">
              <div className="h-32 bg-slate-200 dark:bg-slate-700 rounded-lg mb-4"></div>
              <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded mb-2"></div>
              <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded mb-3 w-3/4"></div>
              <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mt-12">
      <h3 className="text-2xl font-bold text-center text-slate-800 dark:text-white mb-8">Recent Quotes</h3>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recentQuotes?.map((quote, index) => (
          <motion.div
            key={quote.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card className="bg-white/40 dark:bg-slate-900/40 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 dark:border-slate-700/20 hover:shadow-xl transform hover:scale-105 transition-all duration-200 h-full">
              <CardContent className="p-6">
                <div className="mb-4 rounded-lg overflow-hidden h-32 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700 flex items-center justify-center">
                  <div className="text-4xl opacity-60">📖</div>
                </div>
                <blockquote className="text-slate-700 dark:text-slate-200 italic mb-3 font-serif text-sm leading-relaxed">
                  "{quote.text}"
                </blockquote>
                <cite className="text-sm text-slate-500 dark:text-slate-400 block mb-4">
                  — {quote.author}
                </cite>
                <div className="flex items-center justify-between">
                  <Badge className={`text-xs px-2 py-1 rounded-full ${getCategoryColor(quote.category)}`}>
                    {quote.category.charAt(0).toUpperCase() + quote.category.slice(1)}
                  </Badge>
                  <button className="text-slate-400 hover:text-red-500 transition-colors">
                    <Heart className="h-4 w-4" />
                  </button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
