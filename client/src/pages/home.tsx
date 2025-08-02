import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/header";
import { QuoteCard } from "@/components/quote-card";
import { QuoteForm } from "@/components/quote-form";
import { QuoteGallery } from "@/components/quote-gallery";
import { api } from "@/lib/api";

export default function Home() {
  const [autoRefresh, setAutoRefresh] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const { data: currentQuote, isLoading, refetch } = useQuery({
    queryKey: ["/api/quotes/random", refreshTrigger],
    queryFn: api.quotes.getRandom,
  });

  // Auto-refresh functionality
  useEffect(() => {
    if (!autoRefresh) return;

    const interval = setInterval(() => {
      handleNewQuote();
    }, 5000); // 5 seconds

    return () => clearInterval(interval);
  }, [autoRefresh]);

  const handleNewQuote = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen">
      <Header 
        autoRefresh={autoRefresh}
        onAutoRefreshToggle={setAutoRefresh}
      />
      
      <main className="pt-20 pb-8 px-4">
        <div className="max-w-4xl mx-auto">
          <QuoteCard
            quote={currentQuote || null}
            isLoading={isLoading}
            onNewQuote={handleNewQuote}
          />
          
          <QuoteForm />
          
          <QuoteGallery />
        </div>
      </main>
      
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="fixed bottom-6 right-6 z-50"
      >
        <Button
          onClick={scrollToTop}
          size="icon"
          className="w-14 h-14 bg-gradient-to-r from-indigo-500 to-violet-500 text-white rounded-full shadow-2xl hover:shadow-3xl transform hover:scale-110 transition-all duration-200 animate-float"
        >
          <ArrowUp className="h-6 w-6" />
        </Button>
      </motion.div>
    </div>
  );
}
