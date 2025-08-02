import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { api } from "@/lib/api";
import type { InsertQuote } from "@shared/schema";

export function QuoteForm() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState<InsertQuote>({
    text: "",
    author: "",
    category: "motivation",
    submittedBy: "user"
  });

  const submitQuoteMutation = useMutation({
    mutationFn: api.quotes.create,
    onSuccess: () => {
      toast({
        title: "Quote submitted!",
        description: "Thank you for sharing your wisdom",
      });
      setFormData({
        text: "",
        author: "",
        category: "motivation",
        submittedBy: "user"
      });
      queryClient.invalidateQueries({ queryKey: ["/api/quotes"] });
      queryClient.invalidateQueries({ queryKey: ["/api/quotes/recent"] });
    },
    onError: () => {
      toast({
        title: "Failed to submit quote",
        description: "Please try again",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.text.trim() || !formData.author.trim()) {
      toast({
        title: "Missing information",
        description: "Please fill in both quote text and author",
        variant: "destructive",
      });
      return;
    }
    submitQuoteMutation.mutate(formData);
  };

  return (
    <Card className="bg-white/60 dark:bg-slate-900/60 backdrop-blur-sm rounded-3xl shadow-xl border border-white/20 dark:border-slate-700/20">
      <CardContent className="p-8">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">Share Your Wisdom</h2>
          <p className="text-slate-600 dark:text-slate-400">Submit your favorite quote to inspire others</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="quote-text" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Quote Text
              </Label>
              <Textarea
                id="quote-text"
                rows={4}
                placeholder="Enter an inspiring quote..."
                value={formData.text}
                onChange={(e) => setFormData(prev => ({ ...prev, text: e.target.value }))}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 resize-none"
              />
            </div>
            
            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="author" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Author
                </Label>
                <Input
                  id="author"
                  type="text"
                  placeholder="Quote author"
                  value={formData.author}
                  onChange={(e) => setFormData(prev => ({ ...prev, author: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="category" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Category
                </Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}
                >
                  <SelectTrigger className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="motivation">Motivation</SelectItem>
                    <SelectItem value="wisdom">Wisdom</SelectItem>
                    <SelectItem value="life">Life</SelectItem>
                    <SelectItem value="success">Success</SelectItem>
                    <SelectItem value="happiness">Happiness</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          
          <div className="flex justify-center">
            <Button
              type="submit"
              disabled={submitQuoteMutation.isPending}
              className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-8 py-3 rounded-xl font-medium shadow-lg hover:shadow-xl hover:from-emerald-600 hover:to-teal-600 transform hover:scale-105 transition-all duration-200 flex items-center space-x-2"
            >
              <Send className="h-4 w-4" />
              <span>{submitQuoteMutation.isPending ? "Submitting..." : "Submit Quote"}</span>
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
