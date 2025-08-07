import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Sparkles } from "lucide-react";

interface FortuneFormProps {
  onSubmit: (data: {
    birthDate: string;
    birthTime: string;
    birthLocation?: string;
  }) => void;
  isLoading?: boolean;
}

export function FortuneForm({ onSubmit, isLoading }: FortuneFormProps) {
  const [formData, setFormData] = useState({
    birthDate: "",
    birthTime: "",
    birthLocation: "",
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.birthDate || !formData.birthTime) {
      toast({
        title: "Missing Information",
        description: "Please provide both birth date and time for accurate reading.",
        variant: "destructive",
      });
      return;
    }
    
    onSubmit(formData);
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <section className="max-w-2xl mx-auto mb-12">
      <Card className="glass border-white/20 shadow-2xl">
        <CardContent className="p-8">
          <h2 className="font-display text-3xl font-semibold text-center mb-8 text-cosmic-gold">
            Enter Your Birth Details
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="birthdate" className="text-sm font-medium text-slate-200">
                Birth Date <span className="text-slate-400 text-xs">(YYYY-MM-DD)</span>
              </Label>
              <Input
                type="date"
                id="birthdate"
                value={formData.birthDate}
                onChange={(e) => handleChange("birthDate", e.target.value)}
                className="bg-white/90 border-white/20 text-gray-900 placeholder-slate-600 focus:ring-2 focus:ring-cosmic-gold focus:border-transparent [&::-webkit-calendar-picker-indicator]:invert-0"
                pattern="\d{4}-\d{2}-\d{2}"
                placeholder="YYYY-MM-DD"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="birthtime" className="text-sm font-medium text-slate-200">
                Birth Time <span className="text-slate-400 text-xs">(24-hour format)</span>
              </Label>
              <Input
                type="time"
                id="birthtime"
                value={formData.birthTime}
                onChange={(e) => handleChange("birthTime", e.target.value)}
                className="bg-white/90 border-white/20 text-gray-900 placeholder-slate-600 focus:ring-2 focus:ring-cosmic-gold focus:border-transparent [&::-webkit-calendar-picker-indicator]:invert-0"
                pattern="[0-9]{2}:[0-9]{2}"
                placeholder="HH:MM"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="location" className="text-sm font-medium text-slate-200">
                Birth Location (Optional)
              </Label>
              <Input
                type="text"
                id="location"
                placeholder="Seoul, South Korea"
                value={formData.birthLocation}
                onChange={(e) => handleChange("birthLocation", e.target.value)}
                className="bg-cosmic-slate/50 border-white/20 text-white placeholder-slate-400 focus:ring-2 focus:ring-cosmic-gold focus:border-transparent"
              />
            </div>

            <Button 
              type="submit" 
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-cosmic-gold to-cosmic-amber hover:from-cosmic-amber hover:to-cosmic-gold text-cosmic-deep font-semibold py-4 px-6 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <Sparkles className="mr-2 h-5 w-5" />
              {isLoading ? "Consulting the Stars..." : "Reveal My Fortune"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </section>
  );
}
