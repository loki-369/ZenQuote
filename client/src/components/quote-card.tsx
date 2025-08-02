import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { RefreshCw, Copy, Share } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { Quote } from "@shared/schema";

interface QuoteCardProps {
  quote: Quote | null;
  isLoading: boolean;
  onNewQuote: () => void;
}

const moodEmojis = ["🌸", "💡", "🌿", "✨", "🌺", "🍃", "🌟", "🦋", "🌙", "☀️"];

export function QuoteCard({ quote, isLoading, onNewQuote }: QuoteCardProps) {
  const { toast } = useToast();
  const [currentEmoji, setCurrentEmoji] = useState(moodEmojis[0]);

  const handleNewQuote = () => {
    const randomEmoji = moodEmojis[Math.floor(Math.random() * moodEmojis.length)];
    setCurrentEmoji(randomEmoji);
    onNewQuote();
  };

  const copyToClipboard = async () => {
    if (!quote) return;
    
    const text = `"${quote.text}" — ${quote.author}`;
    try {
      await navigator.clipboard.writeText(text);
      toast({
        title: "Quote copied!",
        description: "Ready to share your inspiration",
      });
    } catch (error) {
      toast({
        title: "Failed to copy",
        description: "Please try again",
        variant: "destructive",
      });
    }
  };

  const shareOnTwitter = () => {
    if (!quote) return;
    
    const text = `"${quote.text}" — ${quote.author}`;
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&hashtags=inspiration,quotes,ZenQuote`;
    window.open(url, "_blank");
  };

  return (
    <div className="relative mb-8">
      <div className="absolute inset-0 rounded-3xl overflow-hidden">
        <div className="w-full h-full bg-gradient-to-br from-indigo-50/20 to-violet-50/20 dark:from-indigo-900/10 dark:to-violet-900/10" />
      </div>
      
      <Card className="relative backdrop-blur-sm bg-white/80 dark:bg-slate-900/80 rounded-3xl shadow-2xl border border-white/20 dark:border-slate-700/20 p-8 md:p-12">
        <div className="text-center mb-6">
          <motion.span 
            key={currentEmoji}
            initial={{ scale: 0.5, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            className="text-4xl inline-block animate-bounce-gentle"
          >
            {currentEmoji}
          </motion.span>
        </div>
        
        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div 
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center space-y-6"
            >
              <div className="space-y-4">
                <Skeleton className="h-8 w-full" />
                <Skeleton className="h-8 w-full" />
                <Skeleton className="h-6 w-1/2 mx-auto" />
              </div>
            </motion.div>
          ) : quote ? (
            <motion.div 
              key={quote.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-center space-y-6"
            >
              <blockquote className="text-2xl md:text-3xl lg:text-4xl font-serif italic text-slate-700 dark:text-slate-200 leading-relaxed">
                "{quote.text}"
              </blockquote>
              <cite className="text-lg text-slate-500 dark:text-slate-400 font-medium">
                — {quote.author}
              </cite>
            </motion.div>
          ) : (
            <motion.div 
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center space-y-6"
            >
              <p className="text-slate-500 dark:text-slate-400">
                No quote available. Click "New Quote" to get started!
              </p>
            </motion.div>
          )}
        </AnimatePresence>
        
        <div className="flex flex-wrap justify-center gap-4 mt-8">
          <Button
            onClick={handleNewQuote}
            disabled={isLoading}
            className="group relative overflow-hidden bg-gradient-to-r from-indigo-500 to-violet-500 text-white px-6 py-3 rounded-xl font-medium shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? "animate-spin" : ""}`} />
            New Quote
          </Button>
          
          <Button
            onClick={copyToClipboard}
            disabled={!quote}
            variant="outline"
            className="bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-6 py-3 rounded-xl font-medium shadow-lg hover:shadow-xl border border-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700 transform hover:scale-105 transition-all duration-200"
          >
            <Copy className="h-4 w-4 mr-2" />
            Copy
          </Button>
          
          <Button
            onClick={shareOnTwitter}
            disabled={!quote}
            className="bg-cyan-500 text-white px-6 py-3 rounded-xl font-medium shadow-lg hover:shadow-xl hover:bg-cyan-600 transform hover:scale-105 transition-all duration-200"
          >
            <Share className="h-4 w-4 mr-2" />
            Share
          </Button>
        </div>
      </Card>
    </div>
  );
}
