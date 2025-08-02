import { useState } from "react";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Moon, Sun, Quote } from "lucide-react";
import { useTheme } from "next-themes";

interface HeaderProps {
  autoRefresh: boolean;
  onAutoRefreshToggle: (enabled: boolean) => void;
}

export function Header({ autoRefresh, onAutoRefreshToggle }: HeaderProps) {
  const { theme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-white/70 dark:bg-slate-900/70 border-b border-slate-200/50 dark:border-slate-700/50">
      <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-lg flex items-center justify-center">
            <Quote className="h-4 w-4 text-white" />
          </div>
          <h1 className="text-xl font-bold text-slate-800 dark:text-white">ZenQuote</h1>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <span className="text-sm text-slate-600 dark:text-slate-400">Auto</span>
            <Switch
              checked={autoRefresh}
              onCheckedChange={onAutoRefreshToggle}
            />
          </div>
          
          <Button
            variant="outline"
            size="icon"
            onClick={toggleTheme}
            className="bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700"
          >
            <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
