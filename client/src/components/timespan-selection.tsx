import { Button } from "@/components/ui/button";
import { CalendarDays, Calendar, CalendarIcon } from "lucide-react";

interface TimespanSelectionProps {
  selectedTimespan: string | null;
  onTimespanSelect: (timespan: string) => void;
}

const timespans = [
  {
    id: "week",
    name: "This Week",
    description: "7 days ahead",
    icon: CalendarDays
  },
  {
    id: "month",
    name: "This Month", 
    description: "30 days ahead",
    icon: Calendar
  },
  {
    id: "year",
    name: "This Year",
    description: "365 days ahead", 
    icon: CalendarIcon
  }
];

export function TimespanSelection({ selectedTimespan, onTimespanSelect }: TimespanSelectionProps) {
  return (
    <section className="max-w-2xl mx-auto mb-12">
      <h2 className="font-display text-3xl font-semibold text-center mb-8 text-cosmic-gold">
        Select Time Period
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {timespans.map((timespan) => {
          const Icon = timespan.icon;
          const isSelected = selectedTimespan === timespan.id;
          
          return (
            <Button
              key={timespan.id}
              onClick={() => onTimespanSelect(timespan.id)}
              variant="ghost"
              className={`
                h-auto p-6 glass border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105
                ${isSelected ? 'ring-2 ring-cosmic-gold border-cosmic-gold/50' : ''}
              `}
            >
              <div className="text-center w-full">
                <Icon className="h-8 w-8 text-cosmic-gold mb-3 mx-auto" />
                <h3 className="font-semibold text-lg text-white">{timespan.name}</h3>
                <p className="text-slate-400 text-sm mt-1">{timespan.description}</p>
              </div>
            </Button>
          );
        })}
      </div>
    </section>
  );
}
