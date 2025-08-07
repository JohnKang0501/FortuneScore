import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FortuneResult } from "@shared/schema";
import { CircularProgress } from "@/components/ui/circular-progress";
import { format, parseISO, parse } from "date-fns";
import { 
  Crown, 
  AlertTriangle, 
  Lightbulb, 
  Share, 
  RefreshCw, 
  Bookmark,
  Hexagon,
  Star,
  Wand2,
  Hash,
  Zap
} from "lucide-react";

interface FortuneResultsProps {
  results: FortuneResult;
  onNewReading: () => void;
  onTimespanChange: (timespan: string) => void;
}

export function FortuneResults({ results, onNewReading, onTimespanChange }: FortuneResultsProps) {
  const { scores, dailyScores, insights, category, timespan } = results;
  
  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-cosmic-gold";
    if (score >= 80) return "text-green-400";
    if (score >= 70) return "text-green-400";
    if (score >= 60) return "text-yellow-400";
    if (score >= 50) return "text-orange-400";
    return "text-red-400";
  };

  const bestDay = dailyScores.reduce((prev, current) => 
    current.score > prev.score ? current : prev
  );
  
  const challengeDay = dailyScores.reduce((prev, current) => 
    current.score < prev.score ? current : prev
  );

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'My Cosmic Fortune Reading',
        text: `Check out my ${category} fortune reading with an average score of ${scores.average}!`,
        url: window.location.href,
      });
    }
  };

  return (
    <section className="max-w-6xl mx-auto">
      <Card className="glass border-white/20 shadow-2xl">
        <CardContent className="p-8">
          
          {/* Results Header */}
          <div className="text-center mb-8">
            <h2 className="font-display text-4xl font-bold text-cosmic-gold mb-2">
              Your Fortune Reading
            </h2>
            <p className="text-slate-300 text-lg capitalize">{category} Fortune</p>
            <p className="text-slate-400 capitalize">{timespan}ly Outlook</p>
          </div>

          {/* Fortune Methods Summary */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
            <div className="text-center p-4 glass-dark rounded-xl border border-white/10">
              <Hexagon className="h-8 w-8 text-cosmic-gold mb-2 mx-auto" />
              <h4 className="font-semibold text-white">I Ching</h4>
              <p className={`text-2xl font-bold ${getScoreColor(scores.iching)}`}>
                {scores.iching}
              </p>
            </div>
            <div className="text-center p-4 glass-dark rounded-xl border border-white/10">
              <Star className="h-8 w-8 text-cosmic-gold mb-2 mx-auto" />
              <h4 className="font-semibold text-white">Astrology</h4>
              <p className={`text-2xl font-bold ${getScoreColor(scores.astrology)}`}>
                {scores.astrology}
              </p>
            </div>
            <div className="text-center p-4 glass-dark rounded-xl border border-white/10">
              <Wand2 className="h-8 w-8 text-cosmic-gold mb-2 mx-auto" />
              <h4 className="font-semibold text-white">Tarot</h4>
              <p className={`text-2xl font-bold ${getScoreColor(scores.tarot)}`}>
                {scores.tarot}
              </p>
            </div>
            <div className="text-center p-4 glass-dark rounded-xl border border-white/10">
              <Hash className="h-8 w-8 text-cosmic-gold mb-2 mx-auto" />
              <h4 className="font-semibold text-white">Numerology</h4>
              <p className={`text-2xl font-bold ${getScoreColor(scores.numerology)}`}>
                {scores.numerology}
              </p>
            </div>
            <div className="text-center p-4 glass-dark rounded-xl border border-white/10">
              <Zap className="h-8 w-8 text-cosmic-gold mb-2 mx-auto" />
              <h4 className="font-semibold text-white">Runes</h4>
              <p className={`text-2xl font-bold ${getScoreColor(scores.runes)}`}>
                {scores.runes}
              </p>
            </div>
          </div>

          {/* Daily Scores Grid */}
          <div className="mb-8">
            <h3 className="font-display text-2xl font-semibold text-center mb-6 text-cosmic-gold">
              {timespan === 'year' ? 'Monthly' : 'Daily'} Fortune Scores
            </h3>
            
            <div className={`grid gap-4 ${
              timespan === 'week' ? 'grid-cols-2 md:grid-cols-7' :
              timespan === 'month' ? 'grid-cols-3 md:grid-cols-6 lg:grid-cols-10' :
              'grid-cols-2 md:grid-cols-4 lg:grid-cols-6'
            }`}>
              {dailyScores.slice(0, timespan === 'week' ? 7 : timespan === 'month' ? 30 : 12).map((day, index) => {
                let date: Date;
                let displayName: string;
                let displayNumber: string;
                
                if (timespan === 'year') {
                  // For yearly view, day.date is in "yyyy-MM" format
                  try {
                    date = parse(day.date, 'yyyy-MM', new Date());
                    displayName = format(date, 'MMM');
                    displayNumber = format(date, 'yyyy');
                  } catch (e) {
                    // Fallback if parsing fails
                    displayName = day.date.split('-')[1] || 'Month';
                    displayNumber = day.date.split('-')[0] || 'Year';
                  }
                } else {
                  // For weekly/monthly view, day.date is in "yyyy-MM-dd" format  
                  date = parseISO(day.date);
                  displayName = format(date, 'EEE');
                  displayNumber = format(date, 'd');
                }
                
                return (
                  <div 
                    key={day.date}
                    className="glass-dark rounded-xl p-3 border border-white/20 hover:border-cosmic-gold/50 transition-all duration-300"
                  >
                    <div className="text-center">
                      <p className="text-slate-400 text-xs font-medium">{displayName}</p>
                      <p className="text-sm font-semibold text-white mb-2">{displayNumber}</p>
                      <CircularProgress value={day.score} size={48} strokeWidth={3}>
                        <span className={`text-sm font-bold ${getScoreColor(day.score)}`}>
                          {day.score}
                        </span>
                      </CircularProgress>
                      <p className={`text-xs font-medium mt-1 ${getScoreColor(day.score)}`}>
                        {day.rating}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Detailed Insights */}
          <div className="space-y-6">
            <h3 className="font-display text-2xl font-semibold text-center text-cosmic-gold">
              Detailed Insights
            </h3>
            
            {/* Best Day */}
            <div className="bg-gradient-to-r from-green-500/20 to-emerald-600/20 rounded-xl p-6 border border-green-400/30">
              <div className="flex items-center mb-4">
                <Crown className="h-6 w-6 text-cosmic-gold mr-3" />
                <h4 className="font-semibold text-xl text-green-400">Best Day</h4>
              </div>
              <p className="text-lg font-semibold text-white mb-2">
                {timespan === 'year' 
                  ? (() => {
                      try {
                        const parsedDate = parse(bestDay.date, 'yyyy-MM', new Date());
                        return format(parsedDate, "MMMM yyyy");
                      } catch (e) {
                        return bestDay.date; // Fallback to original date string
                      }
                    })()
                  : format(parseISO(bestDay.date), "EEEE, MMMM do")
                }
              </p>
              <p className="text-slate-300">
                {insights.bestDayDescription}
              </p>
            </div>

            {/* Challenge Day */}
            <div className="bg-gradient-to-r from-orange-500/20 to-red-600/20 rounded-xl p-6 border border-orange-400/30">
              <div className="flex items-center mb-4">
                <AlertTriangle className="h-6 w-6 text-orange-400 mr-3" />
                <h4 className="font-semibold text-xl text-orange-400">Day to Be Cautious</h4>
              </div>
              <p className="text-lg font-semibold text-white mb-2">
                {timespan === 'year' 
                  ? (() => {
                      try {
                        const parsedDate = parse(challengeDay.date, 'yyyy-MM', new Date());
                        return format(parsedDate, "MMMM yyyy");
                      } catch (e) {
                        return challengeDay.date; // Fallback to original date string
                      }
                    })()
                  : format(parseISO(challengeDay.date), "EEEE, MMMM do")
                }
              </p>
              <p className="text-slate-300">
                {insights.challengeDayDescription}
              </p>
            </div>

            {/* Weekly Advice */}
            <div className="bg-gradient-to-r from-cosmic-purple/30 to-cosmic-blue/30 rounded-xl p-6 border border-cosmic-gold/30">
              <div className="flex items-center mb-4">
                <Lightbulb className="h-6 w-6 text-cosmic-gold mr-3" />
                <h4 className="font-semibold text-xl text-cosmic-gold">
                  {timespan === 'week' ? 'Weekly' : timespan === 'month' ? 'Monthly' : 'Yearly'} Guidance
                </h4>
              </div>
              <p className="text-slate-200 leading-relaxed">
                {insights.weeklyAdvice}
              </p>
            </div>
          </div>

          {/* Timespan Selection Buttons */}
          <div className="mb-8">
            <h3 className="font-display text-xl font-semibold text-center mb-4 text-cosmic-gold">
              Change Time Period
            </h3>
            <div className="flex justify-center gap-3">
              <Button 
                onClick={() => onTimespanChange('week')}
                variant={timespan === 'week' ? 'default' : 'ghost'}
                className={timespan === 'week' 
                  ? "bg-gradient-to-r from-cosmic-gold to-cosmic-amber text-cosmic-deep font-semibold" 
                  : "glass border-white/20 hover:bg-white/20 text-white font-semibold transition-all duration-300"
                }
              >
                Week
              </Button>
              <Button 
                onClick={() => onTimespanChange('month')}
                variant={timespan === 'month' ? 'default' : 'ghost'}
                className={timespan === 'month' 
                  ? "bg-gradient-to-r from-cosmic-gold to-cosmic-amber text-cosmic-deep font-semibold" 
                  : "glass border-white/20 hover:bg-white/20 text-white font-semibold transition-all duration-300"
                }
              >
                Month
              </Button>
              <Button 
                onClick={() => onTimespanChange('year')}
                variant={timespan === 'year' ? 'default' : 'ghost'}
                className={timespan === 'year' 
                  ? "bg-gradient-to-r from-cosmic-gold to-cosmic-amber text-cosmic-deep font-semibold" 
                  : "glass border-white/20 hover:bg-white/20 text-white font-semibold transition-all duration-300"
                }
              >
                Year
              </Button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={handleShare}
              className="bg-gradient-to-r from-cosmic-gold to-cosmic-amber hover:from-cosmic-amber hover:to-cosmic-gold text-cosmic-deep font-semibold transition-all duration-300 transform hover:scale-105"
            >
              <Share className="mr-2 h-4 w-4" />
              Share Reading
            </Button>
            <Button 
              onClick={onNewReading}
              variant="ghost"
              className="glass border-white/20 hover:bg-white/20 text-white font-semibold transition-all duration-300"
            >
              <RefreshCw className="mr-2 h-4 w-4" />
              New Reading
            </Button>
            <Button 
              variant="ghost"
              className="glass border-white/20 hover:bg-white/20 text-white font-semibold transition-all duration-300"
            >
              <Bookmark className="mr-2 h-4 w-4" />
              Save Reading
            </Button>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
