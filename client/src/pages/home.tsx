import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { FortuneForm } from "@/components/fortune-form";
import { CategorySelection } from "@/components/category-selection";
import { TimespanSelection } from "@/components/timespan-selection";
import { FortuneResults } from "@/components/fortune-results";
import { FortuneResult, FortuneRequest } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { Hexagon, Star, Wand2, Hash, Zap } from "lucide-react";

type AppState = 'form' | 'category' | 'timespan' | 'results';

export default function Home() {
  const [appState, setAppState] = useState<AppState>('form');
  const [formData, setFormData] = useState<{
    birthDate: string;
    birthTime: string;
    birthLocation?: string;
  } | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedTimespan, setSelectedTimespan] = useState<string | null>(null);
  const [fortuneResults, setFortuneResults] = useState<FortuneResult | null>(null);
  const { toast } = useToast();

  const fortuneMutation = useMutation({
    mutationFn: async (request: FortuneRequest) => {
      const response = await apiRequest('POST', '/api/fortune', request);
      return response.json();
    },
    onSuccess: (data: FortuneResult) => {
      setFortuneResults(data);
      setAppState('results');
    },
    onError: (error: any) => {
      toast({
        title: "Fortune Reading Failed",
        description: error.message || "Unable to calculate your fortune. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleFormSubmit = (data: { birthDate: string; birthTime: string; birthLocation?: string }) => {
    setFormData(data);
    setAppState('category');
  };

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    setAppState('timespan');
  };

  const handleTimespanSelect = (timespan: string) => {
    setSelectedTimespan(timespan);
    
    if (formData && selectedCategory) {
      const request: FortuneRequest = {
        birthDate: formData.birthDate,
        birthTime: formData.birthTime,
        birthLocation: formData.birthLocation,
        category: selectedCategory as any,
        timespan: timespan as any,
      };
      
      fortuneMutation.mutate(request);
    }
  };

  const handleNewReading = () => {
    setAppState('form');
    setFormData(null);
    setSelectedCategory(null);
    setSelectedTimespan(null);
    setFortuneResults(null);
  };

  const handleTimespanChangeFromResults = (newTimespan: string) => {
    setSelectedTimespan(newTimespan);
    
    if (formData && selectedCategory) {
      const request: FortuneRequest = {
        birthDate: formData.birthDate,
        birthTime: formData.birthTime,
        birthLocation: formData.birthLocation,
        category: selectedCategory as any,
        timespan: newTimespan as any,
      };
      
      fortuneMutation.mutate(request);
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-cosmic-deep via-cosmic-purple to-cosmic-blue text-white overflow-x-hidden">
      
      {/* Cosmic Background Elements */}
      <div className="fixed inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-20 left-10 w-2 h-2 bg-cosmic-gold rounded-full animate-float" style={{animationDelay: '0s'}}></div>
        <div className="absolute top-40 right-20 w-1 h-1 bg-yellow-200 rounded-full animate-float" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-60 left-1/4 w-3 h-3 bg-cosmic-amber rounded-full animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-40 right-10 w-2 h-2 bg-cosmic-gold rounded-full animate-float" style={{animationDelay: '3s'}}></div>
        <div className="absolute bottom-60 left-20 w-1 h-1 bg-yellow-300 rounded-full animate-float" style={{animationDelay: '4s'}}></div>
      </div>

      {/* Header */}
      <header className="relative z-10 pt-8 pb-6">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="font-display text-5xl md:text-6xl font-bold text-cosmic-gold animate-glow mb-2">
              Cosmic Fortune
            </h1>
            <p className="text-slate-300 text-lg md:text-xl">
              Discover your destiny through ancient wisdom
            </p>
            <div className="flex justify-center items-center mt-4 space-x-4 text-sm text-slate-400 flex-wrap">
              <span className="flex items-center">
                <Hexagon className="mr-2 h-4 w-4 text-cosmic-gold" />
                I Ching
              </span>
              <span className="flex items-center">
                <Star className="mr-2 h-4 w-4 text-cosmic-gold" />
                Astrology
              </span>
              <span className="flex items-center">
                <Wand2 className="mr-2 h-4 w-4 text-cosmic-gold" />
                Tarot
              </span>
              <span className="flex items-center">
                <Hash className="mr-2 h-4 w-4 text-cosmic-gold" />
                Numerology
              </span>
              <span className="flex items-center">
                <Zap className="mr-2 h-4 w-4 text-cosmic-gold" />
                Runes
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 pb-12 relative z-10">
        
        {/* Form Step */}
        {appState === 'form' && (
          <FortuneForm 
            onSubmit={handleFormSubmit}
            isLoading={fortuneMutation.isPending}
          />
        )}

        {/* Category Selection Step */}
        {appState === 'category' && (
          <CategorySelection
            selectedCategory={selectedCategory}
            onCategorySelect={handleCategorySelect}
          />
        )}

        {/* Timespan Selection Step */}
        {appState === 'timespan' && (
          <TimespanSelection
            selectedTimespan={selectedTimespan}
            onTimespanSelect={handleTimespanSelect}
          />
        )}

        {/* Results Step */}
        {appState === 'results' && fortuneResults && (
          <FortuneResults
            results={fortuneResults}
            onNewReading={handleNewReading}
            onTimespanChange={handleTimespanChangeFromResults}
          />
        )}

        {/* Loading State */}
        {fortuneMutation.isPending && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="glass p-8 rounded-2xl text-center">
              <div className="animate-spin rounded-full h-16 w-16 border-4 border-cosmic-gold border-t-transparent mx-auto mb-4"></div>
              <h3 className="font-display text-2xl text-cosmic-gold mb-2">Consulting the Stars</h3>
              <p className="text-slate-300">Calculating your cosmic fortune...</p>
            </div>
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="mt-16 py-8 text-center text-slate-400 relative z-10">
        <div className="container mx-auto px-4">
          <p className="mb-4">
            &copy; 2024 Cosmic Fortune. Bridging ancient wisdom with modern insights.
          </p>
          <div className="flex justify-center space-x-6 text-sm">
            <a href="#" className="hover:text-cosmic-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-cosmic-gold transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-cosmic-gold transition-colors">About</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
