// Western Astrology calculations based on birth chart
export function calculateAstrologyScore(
  birthDate: Date, 
  birthLocation: string | undefined, 
  category: string
): number {
  const month = birthDate.getMonth() + 1;
  const day = birthDate.getDate();
  const hour = birthDate.getHours();
  
  // Determine zodiac sign
  const zodiacSign = getZodiacSign(month, day);
  
  // Calculate planetary influences (simplified)
  const planetaryScore = calculatePlanetaryInfluences(birthDate, category);
  
  // House system influences (simplified without exact birth location)
  const houseScore = calculateHouseInfluences(hour, category);
  
  // Zodiac sign affinity with category
  const signScore = getZodiacCategoryAffinity(zodiacSign, category);
  
  // Base score calculation
  let baseScore = 50 + signScore + planetaryScore + houseScore;
  
  // Current planetary transits (simplified)
  const transitScore = calculateCurrentTransits(category);
  baseScore += transitScore;
  
  return Math.max(1, Math.min(100, Math.round(baseScore)));
}

function getZodiacSign(month: number, day: number): string {
  const signs = [
    { sign: "Capricorn", start: [12, 22], end: [1, 19] },
    { sign: "Aquarius", start: [1, 20], end: [2, 18] },
    { sign: "Pisces", start: [2, 19], end: [3, 20] },
    { sign: "Aries", start: [3, 21], end: [4, 19] },
    { sign: "Taurus", start: [4, 20], end: [5, 20] },
    { sign: "Gemini", start: [5, 21], end: [6, 20] },
    { sign: "Cancer", start: [6, 21], end: [7, 22] },
    { sign: "Leo", start: [7, 23], end: [8, 22] },
    { sign: "Virgo", start: [8, 23], end: [9, 22] },
    { sign: "Libra", start: [9, 23], end: [10, 22] },
    { sign: "Scorpio", start: [10, 23], end: [11, 21] },
    { sign: "Sagittarius", start: [11, 22], end: [12, 21] },
  ];
  
  for (const { sign, start, end } of signs) {
    if (
      (month === start[0] && day >= start[1]) ||
      (month === end[0] && day <= end[1])
    ) {
      return sign;
    }
  }
  
  return "Capricorn"; // fallback
}

function getZodiacCategoryAffinity(zodiacSign: string, category: string): number {
  const affinities: Record<string, Record<string, number>> = {
    Aries: { money: 5, life: 8, love: 7, job: 9, problem: 6 },
    Taurus: { money: 9, life: 7, love: 8, job: 6, problem: 5 },
    Gemini: { money: 6, life: 6, love: 7, job: 8, problem: 7 },
    Cancer: { money: 5, life: 9, love: 9, job: 5, problem: 6 },
    Leo: { money: 7, life: 8, love: 8, job: 9, problem: 6 },
    Virgo: { money: 8, life: 7, love: 6, job: 9, problem: 8 },
    Libra: { money: 6, life: 7, love: 9, job: 7, problem: 6 },
    Scorpio: { money: 8, life: 6, love: 8, job: 7, problem: 9 },
    Sagittarius: { money: 5, life: 8, love: 7, job: 8, problem: 7 },
    Capricorn: { money: 9, life: 6, love: 5, job: 9, problem: 7 },
    Aquarius: { money: 6, life: 7, love: 6, job: 8, problem: 8 },
    Pisces: { money: 5, life: 8, love: 9, job: 6, problem: 7 },
  };
  
  return affinities[zodiacSign]?.[category] || 6;
}

function calculatePlanetaryInfluences(birthDate: Date, category: string): number {
  const dayOfYear = Math.floor((birthDate.getTime() - new Date(birthDate.getFullYear(), 0, 0).getTime()) / 86400000);
  
  // Simplified planetary positions based on day of year
  const sunPosition = (dayOfYear * 360 / 365) % 360;
  const moonPhase = (dayOfYear * 13) % 29; // Approximate lunar cycle
  const mercuryPosition = (dayOfYear * 4) % 360; // Approximate Mercury cycle
  
  let influence = 0;
  
  // Sun influence
  if (category === "life" || category === "job") {
    influence += Math.sin(sunPosition * Math.PI / 180) * 5;
  }
  
  // Moon influence
  if (category === "love" || category === "life") {
    influence += Math.cos(moonPhase * Math.PI / 14.5) * 4;
  }
  
  // Mercury influence
  if (category === "job" || category === "problem") {
    influence += Math.sin(mercuryPosition * Math.PI / 180) * 3;
  }
  
  return Math.round(influence);
}

function calculateHouseInfluences(hour: number, category: string): number {
  // Simplified house system based on birth hour
  const houseInfluences: Record<string, number[]> = {
    money: [3, 5, 7, 8, 6, 4, 2, 9, 7, 5, 6, 8], // 12 houses
    life: [8, 7, 6, 5, 7, 8, 9, 6, 5, 7, 8, 6],
    love: [5, 6, 8, 9, 8, 7, 9, 8, 6, 5, 7, 8],
    job: [6, 8, 9, 7, 9, 8, 6, 7, 9, 8, 7, 6],
    problem: [7, 6, 5, 8, 6, 7, 8, 5, 6, 7, 8, 9],
  };
  
  const house = Math.floor(hour / 2); // 12 houses for 24 hours
  const influences = houseInfluences[category] || houseInfluences.life;
  return influences[house] || 6;
}

function calculateCurrentTransits(category: string): number {
  // Simplified current planetary transits based on current date
  const now = new Date();
  const dayOfYear = Math.floor((now.getTime() - new Date(now.getFullYear(), 0, 0).getTime()) / 86400000);
  
  // Simulate current planetary influences
  const jupiterTransit = Math.sin((dayOfYear * 2 * Math.PI) / 365) * 3;
  const saturnTransit = Math.cos((dayOfYear * 2 * Math.PI) / 365) * 2;
  
  let transitInfluence = 0;
  
  if (category === "money" || category === "job") {
    transitInfluence += jupiterTransit;
  }
  
  if (category === "problem" || category === "life") {
    transitInfluence += saturnTransit;
  }
  
  return Math.round(transitInfluence);
}
