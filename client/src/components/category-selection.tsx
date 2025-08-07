import { Card } from "@/components/ui/card";
import { 
  Coins, 
  Heart, 
  Briefcase, 
  AlertTriangle, 
  Star,
  Activity
} from "lucide-react";

interface CategorySelectionProps {
  selectedCategory: string | null;
  onCategorySelect: (category: string) => void;
}

const categories = [
  {
    id: "money",
    name: "Money",
    description: "Financial fortune and wealth predictions",
    icon: Coins,
    gradient: "from-green-500/20 to-emerald-600/20",
    borderColor: "group-hover:border-green-400/50",
    iconColor: "text-green-400",
    bgColor: "bg-green-500/30"
  },
  {
    id: "life",
    name: "Life",
    description: "Overall life journey and wellness",
    icon: Activity,
    gradient: "from-blue-500/20 to-cyan-600/20",
    borderColor: "group-hover:border-blue-400/50",
    iconColor: "text-blue-400",
    bgColor: "bg-blue-500/30"
  },
  {
    id: "love",
    name: "Love",
    description: "Romance and relationship insights",
    icon: Heart,
    gradient: "from-pink-500/20 to-rose-600/20",
    borderColor: "group-hover:border-pink-400/50",
    iconColor: "text-pink-400",
    bgColor: "bg-pink-500/30"
  },
  {
    id: "job",
    name: "Career",
    description: "Professional growth and opportunities",
    icon: Briefcase,
    gradient: "from-purple-500/20 to-violet-600/20",
    borderColor: "group-hover:border-purple-400/50",
    iconColor: "text-purple-400",
    bgColor: "bg-purple-500/30"
  },
  {
    id: "problem",
    name: "Problems",
    description: "Challenge resolution and guidance",
    icon: AlertTriangle,
    gradient: "from-orange-500/20 to-amber-600/20",
    borderColor: "group-hover:border-orange-400/50",
    iconColor: "text-orange-400",
    bgColor: "bg-orange-500/30"
  },
  {
    id: "all",
    name: "All",
    description: "Complete fortune reading",
    icon: Star,
    gradient: "from-cosmic-gold/20 to-cosmic-amber/20",
    borderColor: "group-hover:border-cosmic-gold/50",
    iconColor: "text-cosmic-gold",
    bgColor: "bg-cosmic-gold/30"
  }
];

export function CategorySelection({ selectedCategory, onCategorySelect }: CategorySelectionProps) {
  return (
    <section className="max-w-4xl mx-auto mb-12">
      <h2 className="font-display text-3xl font-semibold text-center mb-8 text-cosmic-gold">
        Choose Your Fortune Category
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => {
          const Icon = category.icon;
          const isSelected = selectedCategory === category.id;
          
          return (
            <div 
              key={category.id}
              className="group cursor-pointer"
              onClick={() => onCategorySelect(category.id)}
            >
              <Card className={`
                glass border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 
                ${category.borderColor}
                ${isSelected ? 'ring-2 ring-cosmic-gold border-cosmic-gold/50' : ''}
                bg-gradient-to-br ${category.gradient}
              `}>
                <div className="p-6">
                  <div className="text-center">
                    <div className={`w-16 h-16 mx-auto mb-4 ${category.bgColor} rounded-full flex items-center justify-center`}>
                      <Icon className={`h-8 w-8 ${category.iconColor}`} />
                    </div>
                    <h3 className={`font-display text-xl font-semibold mb-2 ${category.iconColor}`}>
                      {category.name}
                    </h3>
                    <p className="text-slate-300 text-sm">
                      {category.description}
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          );
        })}
      </div>
    </section>
  );
}
