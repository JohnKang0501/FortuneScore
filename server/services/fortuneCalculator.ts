import { FortuneRequest, FortuneResult, FortuneScores, DailyScore, FortuneInsights } from "@shared/schema";
import { calculateIChingScore } from "./iching";
import { calculateNumerologyScore } from "./numerology";
import { calculateRunesScore } from "./runes";
import { calculateAstrologyScore } from "./astrology";
import { calculateTarotScore } from "./tarot";
import { addDays, addMonths, format, parseISO, startOfMonth } from "date-fns";

export class FortuneCalculator {
  static async calculateFortune(request: FortuneRequest): Promise<FortuneResult> {
    const { birthDate, birthTime, birthLocation, category, timespan } = request;
    
    // Parse birth data
    const birthDateTime = parseISO(`${birthDate}T${birthTime}`);
    
    // Calculate base scores for each method
    const ichingScore = calculateIChingScore(birthDateTime, category);
    const astrologyScore = calculateAstrologyScore(birthDateTime, birthLocation, category);
    const tarotScore = calculateTarotScore(birthDate, category);
    const numerologyScore = calculateNumerologyScore(birthDateTime, category);
    const runesScore = calculateRunesScore(birthDateTime, category);
    
    const averageScore = Math.round((ichingScore + astrologyScore + tarotScore + numerologyScore + runesScore) / 5);
    
    const scores: FortuneScores = {
      iching: ichingScore,
      astrology: astrologyScore,
      tarot: tarotScore,
      numerology: numerologyScore,
      runes: runesScore,
      average: averageScore,
    };

    // Generate scores based on timespan
    const dailyScores = timespan === 'year' 
      ? this.generateMonthlyScores(scores, category)
      : this.generateDailyScores(scores, timespan, category);
    
    // Generate insights
    const insights = this.generateInsights(dailyScores, category, timespan);

    return {
      scores,
      dailyScores,
      insights,
      category,
      timespan,
    };
  }

  private static generateDailyScores(
    baseScores: FortuneScores,
    timespan: string,
    category: string
  ): DailyScore[] {
    const days = timespan === "week" ? 7 : 30; // Remove year case as it's handled separately
    const dailyScores: DailyScore[] = [];
    
    const today = new Date();
    
    for (let i = 0; i < days; i++) {
      const date = addDays(today, i);
      const dateStr = format(date, "yyyy-MM-dd");
      
      // Create variation in daily scores based on date and category
      const variation = this.getDailyVariation(date, category);
      const score = Math.max(1, Math.min(100, Math.round(baseScores.average + variation)));
      
      const rating = this.getScoreRating(score);
      const insights = this.getDailyInsights(score, category, date);
      
      dailyScores.push({
        date: dateStr,
        score,
        insights,
        rating,
      });
    }
    
    return dailyScores;
  }

  private static generateMonthlyScores(
    baseScores: FortuneScores,
    category: string
  ): DailyScore[] {
    const monthlyScores: DailyScore[] = [];
    const today = new Date();
    
    for (let i = 0; i < 12; i++) {
      const date = addMonths(startOfMonth(today), i);
      const dateStr = format(date, "yyyy-MM");
      
      // Create variation in monthly scores based on date and category
      const variation = this.getMonthlyVariation(date, category);
      const score = Math.max(1, Math.min(100, Math.round(baseScores.average + variation)));
      
      const rating = this.getScoreRating(score);
      const insights = this.getMonthlyInsights(score, category, date);
      
      monthlyScores.push({
        date: dateStr,
        score,
        insights,
        rating,
      });
    }
    
    return monthlyScores;
  }

  private static getDailyVariation(date: Date, category: string): number {
    // Use date and category to create consistent but varied daily scores
    const dayOfYear = Math.floor((date.getTime() - new Date(date.getFullYear(), 0, 0).getTime()) / 86400000);
    const categoryModifier = this.getCategoryModifier(category);
    
    // Create cyclical variations
    const weeklyPattern = Math.sin((dayOfYear % 7) * Math.PI / 3.5) * 15;
    const monthlyPattern = Math.cos((dayOfYear % 30) * Math.PI / 15) * 10;
    const randomFactor = (Math.sin(dayOfYear * 7.3) + Math.cos(dayOfYear * 5.7)) * 8;
    
    return Math.round(weeklyPattern + monthlyPattern + randomFactor + categoryModifier);
  }

  private static getCategoryModifier(category: string): number {
    const modifiers: Record<string, number> = {
      money: 0,
      life: 2,
      love: -1,
      job: 1,
      problem: -3,
      all: 0,
    };
    return modifiers[category] || 0;
  }

  private static getScoreRating(score: number): string {
    if (score >= 90) return "Outstanding";
    if (score >= 80) return "Excellent";
    if (score >= 70) return "Very Good";
    if (score >= 60) return "Good";
    if (score >= 50) return "Average";
    if (score >= 40) return "Below Average";
    return "Challenging";
  }

  private static getDailyInsights(score: number, category: string, date: Date): string {
    const dayOfWeek = date.getDay();
    const categoryInsights: Record<string, string[]> = {
      money: [
        "Focus on practical financial decisions today.",
        "Good day for investments and money management.",
        "Be cautious with expenses and avoid impulse purchases.",
        "Opportunities for financial growth may arise.",
      ],
      life: [
        "Balance work and personal time for overall wellness.",
        "Focus on health and self-care activities.",
        "Good day for making life-changing decisions.",
        "Pay attention to family and relationship needs.",
      ],
      love: [
        "Open your heart to new romantic possibilities.",
        "Strengthen existing relationships through communication.",
        "Be patient with relationship challenges today.",
        "Express your feelings honestly and openly.",
      ],
      job: [
        "Focus on professional development and networking.",
        "Good day for important work presentations.",
        "Collaborate effectively with colleagues and teams.",
        "Take initiative in new projects and opportunities.",
      ],
      problem: [
        "Approach challenges with patience and wisdom.",
        "Seek advice from trusted friends or mentors.",
        "Break down complex problems into manageable parts.",
        "Trust your intuition when making difficult decisions.",
      ],
    };

    const insights = categoryInsights[category] || categoryInsights.life;
    const index = (score + dayOfWeek) % insights.length;
    return insights[index];
  }

  private static getMonthlyVariation(date: Date, category: string): number {
    const month = date.getMonth();
    const categoryModifier = this.getCategoryModifier(category);
    
    // Create seasonal patterns for months
    const seasonalPattern = Math.sin((month / 12) * Math.PI * 2) * 20;
    const monthlyTrend = Math.cos((month / 6) * Math.PI) * 12;
    const randomFactor = (Math.sin(month * 2.7) + Math.cos(month * 1.9)) * 10;
    
    return Math.round(seasonalPattern + monthlyTrend + randomFactor + categoryModifier);
  }

  private static getMonthlyInsights(score: number, category: string, date: Date): string {
    const month = date.getMonth();
    const monthNames = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ];
    
    const categoryInsights: Record<string, string[]> = {
      money: [
        "Focus on financial planning and budgeting this month.",
        "Excellent month for investments and financial growth.",
        "Be conservative with spending and focus on savings.",
        "Great opportunities for income diversification.",
        "Review and optimize your financial portfolio.",
        "Consider long-term investment strategies.",
      ],
      life: [
        "Perfect time for personal development and growth.",
        "Focus on health and wellness activities.",
        "Strengthen family bonds and relationships.",
        "Embrace new experiences and adventures.",
        "Create better work-life balance.",
        "Practice mindfulness and self-reflection.",
      ],
      love: [
        "Month of romantic opportunities and connections.",
        "Strengthen existing relationships through quality time.",
        "Express your feelings and communicate openly.",
        "Focus on self-love and personal growth.",
        "Heal past relationship wounds.",
        "Embrace vulnerability in relationships.",
      ],
      job: [
        "Excellent month for career advancement.",
        "Network and build professional relationships.",
        "Take on challenging projects and responsibilities.",
        "Focus on skill development and learning.",
        "Consider new career opportunities.",
        "Collaborate effectively with team members.",
      ],
      problem: [
        "Approach challenges with strategic thinking.",
        "Seek mentorship and guidance from experts.",
        "Break complex issues into manageable steps.",
        "Trust your problem-solving abilities.",
        "Use creativity to find innovative solutions.",
        "Practice patience and persistence.",
      ],
    };

    const insights = categoryInsights[category] || categoryInsights.life;
    const index = (score + month) % insights.length;
    return `${monthNames[month]}: ${insights[index]}`;
  }

  private static generateInsights(
    dailyScores: DailyScore[],
    category: string,
    timespan: string
  ): FortuneInsights {
    // Find best and worst days
    const bestDay = dailyScores.reduce((prev, current) => 
      current.score > prev.score ? current : prev
    );
    
    const challengeDay = dailyScores.reduce((prev, current) => 
      current.score < prev.score ? current : prev
    );

    const bestDayDate = format(parseISO(bestDay.date), "EEEE, MMMM do");
    const challengeDayDate = format(parseISO(challengeDay.date), "EEEE, MMMM do");

    const categoryAdvice: Record<string, string> = {
      money: "Focus on long-term financial planning and avoid impulsive spending. The cosmic energies favor steady, calculated investments.",
      life: "Embrace balance in all aspects of your life. The ancient wisdom suggests that harmony between mind, body, and spirit brings the greatest fulfillment.",
      love: "Open your heart to both giving and receiving love. The stars indicate that authentic connections will flourish during this period.",
      job: "Professional growth comes through persistent effort and strategic networking. Trust your abilities and take calculated risks.",
      problem: "Every challenge carries the seed of opportunity. Approach difficulties with patience and seek wisdom from both tradition and innovation.",
      all: "This period brings a harmonious blend of opportunities and lessons across all life areas. Trust the cosmic flow and remain open to change.",
    };

    return {
      bestDay: bestDayDate,
      bestDayDescription: `Exceptional cosmic alignment brings opportunities in ${category}. ${bestDay.insights}`,
      challengeDay: challengeDayDate,
      challengeDayDescription: `Navigate this day with extra awareness and patience. ${challengeDay.insights}`,
      weeklyAdvice: categoryAdvice[category],
    };
  }
}
