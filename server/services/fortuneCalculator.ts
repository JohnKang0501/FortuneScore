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

    // Format dates based on timespan
    const bestDayDate = this.formatDateForTimespan(bestDay.date, timespan);
    const challengeDayDate = this.formatDateForTimespan(challengeDay.date, timespan);

    // Generate timespan-specific descriptions
    const bestDayDescription = this.generateBestDayDescription(bestDay, category, timespan);
    const challengeDayDescription = this.generateChallengeDayDescription(challengeDay, category, timespan);
    
    // Generate timespan-specific guidance
    const guidance = this.generateGuidance(category, timespan, dailyScores);

    return {
      bestDay: bestDayDate,
      bestDayDescription,
      challengeDay: challengeDayDate,
      challengeDayDescription,
      guidance,
    };
  }

  private static formatDateForTimespan(dateStr: string, timespan: string): string {
    try {
      const date = parseISO(dateStr);
      
      if (timespan === 'year') {
        // For yearly, show month name and year
        return format(date, "MMMM yyyy");
      } else if (timespan === 'month') {
        // For monthly, show full date
        return format(date, "EEEE, MMMM do");
      } else {
        // For weekly, show day and date
        return format(date, "EEEE, MMMM do");
      }
    } catch (error) {
      return dateStr;
    }
  }

  private static generateBestDayDescription(bestDay: DailyScore, category: string, timespan: string): string {
    const timespanDescriptions: Record<string, Record<string, string>> = {
      week: {
        money: `Peak financial energy this week! Exceptional cosmic alignment brings opportunities for wealth building and smart investments. ${bestDay.insights}`,
        life: `This day represents your weekly pinnacle of life force energy. Perfect for important decisions and major life moves. ${bestDay.insights}`,
        love: `Your heart chakra is most open this week, making it ideal for romantic connections and relationship growth. ${bestDay.insights}`,
        job: `Career energies peak this day - perfect for job interviews, presentations, or launching new projects. ${bestDay.insights}`,
        problem: `Your problem-solving abilities reach their weekly maximum. Complex challenges become manageable. ${bestDay.insights}`,
        all: `This day brings harmonious alignment across all life areas. Take advantage of this weekly cosmic peak. ${bestDay.insights}`,
      },
      month: {
        money: `This month's financial golden period arrives! The stars align for significant monetary gains and long-term wealth building. ${bestDay.insights}`,
        life: `Your monthly life force reaches its zenith. This is the perfect time for major life transformations and new beginnings. ${bestDay.insights}`,
        love: `The cosmos opens your heart to its fullest this month. Deep emotional connections and romantic breakthroughs await. ${bestDay.insights}`,
        job: `Professional success peaks this month. Major career opportunities and recognition come your way. ${bestDay.insights}`,
        problem: `Your monthly problem-solving superpowers activate. Even the most complex challenges yield to your wisdom. ${bestDay.insights}`,
        all: `This month's cosmic crown jewel - all life areas shine brilliantly. Embrace this period of universal harmony. ${bestDay.insights}`,
      },
      year: {
        money: `This month marks your year's financial apex! The cosmic treasury opens, bringing unprecedented opportunities for wealth accumulation.`,
        life: `Your yearly life force culminates this month. Major life chapters conclude while exciting new ones begin.`,
        love: `Love reaches its yearly crescendo this month. Deep soul connections and profound romantic fulfillment await.`,
        job: `This month represents your career's yearly summit. Professional achievements and recognition reach their peak.`,
        problem: `Your annual problem-solving mastery peaks this month. Years of accumulated wisdom bear fruit.`,
        all: `This month crowns your year with cosmic perfection. All life areas harmonize in beautiful synchronicity.`,
      },
    };

    return timespanDescriptions[timespan]?.[category] || `Exceptional cosmic alignment brings opportunities in ${category}. ${bestDay.insights}`;
  }

  private static generateChallengeDayDescription(challengeDay: DailyScore, category: string, timespan: string): string {
    const timespanDescriptions: Record<string, Record<string, string>> = {
      week: {
        money: `This week's financial caution period requires careful money management. Avoid major purchases and focus on conservation. ${challengeDay.insights}`,
        life: `A reflective day this week that calls for patience and inner contemplation. Growth comes through mindful navigation. ${challengeDay.insights}`,
        love: `Your heart needs extra protection this week. Practice self-love and communicate gently in relationships. ${challengeDay.insights}`,
        job: `Professional challenges peak this week. Stay focused, avoid conflicts, and trust in your abilities. ${challengeDay.insights}`,
        problem: `This week's most demanding day requires extra wisdom. Break problems down and seek guidance from trusted sources. ${challengeDay.insights}`,
        all: `This week's cosmic test day calls for patience across all areas. Navigate with wisdom and compassion. ${challengeDay.insights}`,
      },
      month: {
        money: `This month's financial trial period demands conservative strategies. Focus on stability over growth during this phase. ${challengeDay.insights}`,
        life: `A month of life lessons and character building. Challenges today forge tomorrow's strength and wisdom. ${challengeDay.insights}`,
        love: `Your heart faces this month's greatest test. Practice forgiveness, patience, and unconditional self-love. ${challengeDay.insights}`,
        job: `Professional obstacles reach their monthly peak. Stay professional, seek mentorship, and persist through difficulties. ${challengeDay.insights}`,
        problem: `This month's ultimate challenge requires your deepest wisdom. Trust your experience and intuition. ${challengeDay.insights}`,
        all: `This month's cosmic crucible tests your resolve across all life areas. Emerge stronger and wiser. ${challengeDay.insights}`,
      },
      year: {
        money: `This month brings your year's greatest financial lesson. Conservative approaches and patience lead to eventual prosperity.`,
        life: `Your year's most transformative month arrives through challenge. Embrace the lessons hidden within difficulties.`,
        love: `This month tests your heart's capacity for growth. Love's greatest lessons often come through temporary trials.`,
        job: `Your career faces its yearly crucible this month. Professional growth emerges from overcoming significant challenges.`,
        problem: `This month presents your year's ultimate test. Apply all accumulated wisdom to transcend this challenge.`,
        all: `This month crystallizes your year's most important lessons. Trust that challenges forge character and wisdom.`,
      },
    };

    return timespanDescriptions[timespan]?.[category] || `Navigate this day with extra awareness and patience. ${challengeDay.insights}`;
  }

  private static generateGuidance(category: string, timespan: string, dailyScores: DailyScore[]): string {
    const averageScore = Math.round(dailyScores.reduce((sum, day) => sum + day.score, 0) / dailyScores.length);
    
    const guidanceTemplates: Record<string, Record<string, string[]>> = {
      week: {
        money: [
          "Focus on daily budget tracking and avoid impulse purchases this week. Small consistent actions build wealth.",
          "This week favors practical financial decisions and conservative investments. Trust your instincts with money.",
          "Weekly financial discipline creates monthly abundance. Track every expense and celebrate small wins.",
        ],
        life: [
          "This week calls for balance between work and personal time. Schedule self-care as non-negotiable.",
          "Weekly reflection and planning set the foundation for monthly success. Take time to assess your path.",
          "Focus on one meaningful improvement this week. Small changes compound into life transformation.",
        ],
        love: [
          "This week emphasizes authentic communication in all relationships. Speak your truth with kindness.",
          "Weekly date nights or quality time strengthen bonds. Prioritize connection over perfection.",
          "Focus on giving and receiving love equally this week. Balance is the key to relationship harmony.",
        ],
        job: [
          "This week favors steady progress over dramatic gestures. Consistent daily effort builds career momentum.",
          "Weekly professional development through learning or networking opens future opportunities.",
          "Focus on collaboration and team building this week. Success comes through collective effort.",
        ],
        problem: [
          "This week's challenges require patience and methodical approaches. Break problems into daily actions.",
          "Weekly problem-solving sessions help prevent small issues from becoming major crises.",
          "Focus on one primary challenge this week. Concentrated effort yields better results than scattered attention.",
        ],
        all: [
          "This week brings opportunities for growth across all life areas. Stay open and adaptable.",
          "Weekly planning and reflection create monthly momentum. Assess progress and adjust course as needed.",
          "Focus on harmony between different life aspects this week. Balance creates sustainable success.",
        ],
      },
      month: {
        money: [
          "This month requires strategic financial planning and long-term thinking. Build systems that generate passive income.",
          "Monthly budget reviews and investment assessments position you for quarterly growth. Think bigger picture.",
          "Focus on creating multiple income streams this month. Diversification brings financial security and freedom.",
        ],
        life: [
          "This month calls for significant life assessment and potential course corrections. Trust your evolving vision.",
          "Monthly goal setting and habit formation create quarterly breakthroughs. Build sustainable routines.",
          "Focus on relationships and personal growth this month. Invest in experiences that nurture your soul.",
        ],
        love: [
          "This month emphasizes deep emotional healing and authentic self-expression in relationships.",
          "Monthly relationship check-ins and quality time create stronger bonds. Prioritize meaningful connections.",
          "Focus on self-love and personal boundaries this month. Healthy relationships start with self-respect.",
        ],
        job: [
          "This month favors strategic career moves and professional development. Invest in skills that matter.",
          "Monthly networking and relationship building open doors to unexpected opportunities.",
          "Focus on leadership development and taking initiative this month. Step into your professional power.",
        ],
        problem: [
          "This month's challenges require systematic approaches and expert guidance. Don't face difficulties alone.",
          "Monthly problem-solving reviews help identify patterns and prevent recurring issues.",
          "Focus on root cause analysis this month. Address underlying issues, not just surface symptoms.",
        ],
        all: [
          "This month brings comprehensive life evaluation and strategic planning across all areas.",
          "Monthly integration of lessons learned creates wisdom and resilience for future challenges.",
          "Focus on creating synergy between different life aspects this month. Alignment multiplies success.",
        ],
      },
      year: {
        money: [
          "This year establishes your financial legacy through disciplined wealth-building strategies and smart investments.",
          "Annual financial planning and wealth accumulation strategies position you for generational prosperity.",
          "Focus on creating lasting financial systems this year. Build wealth that works while you sleep.",
        ],
        life: [
          "This year marks a significant life chapter focused on personal evolution and spiritual growth.",
          "Annual life visioning and purpose alignment create meaningful direction for the next decade.",
          "Focus on leaving a positive legacy this year. Your actions today shape tomorrow's possibilities.",
        ],
        love: [
          "This year emphasizes profound heart opening and authentic relationship building across all connections.",
          "Annual relationship cultivation and emotional mastery create deeper, more fulfilling connections.",
          "Focus on becoming the person worthy of the love you seek. Inner work transforms outer relationships.",
        ],
        job: [
          "This year positions you for significant career advancement and professional recognition in your field.",
          "Annual career strategy and skill mastery open doors to leadership roles and greater impact.",
          "Focus on building professional legacy this year. Create work that matters and influences others positively.",
        ],
        problem: [
          "This year's challenges forge character and develop wisdom that serves you for decades to come.",
          "Annual problem-solving mastery and resilience building prepare you for any future difficulties.",
          "Focus on becoming antifragile this year. Learn to thrive through adversity and uncertainty.",
        ],
        all: [
          "This year brings comprehensive life mastery and integration across all areas of human experience.",
          "Annual vision casting and strategic execution create lasting transformation and sustainable success.",
          "Focus on becoming your highest self this year. Align all life areas with your deepest values and purpose.",
        ],
      },
    };

    const categoryGuidance = guidanceTemplates[timespan]?.[category] || guidanceTemplates[timespan]?.['all'] || [];
    const scoreIndex = Math.floor((averageScore / 100) * (categoryGuidance.length - 1));
    
    return categoryGuidance[scoreIndex] || `Trust the cosmic flow and remain open to change during this ${timespan}.`;
  }
}
