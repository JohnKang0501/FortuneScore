// Numerology - Ancient sacred number divination system
export function calculateNumerologyScore(birthDate: Date, category: string): number {
  const year = birthDate.getFullYear();
  const month = birthDate.getMonth() + 1;
  const day = birthDate.getDate();
  
  // Calculate Life Path Number (most important in numerology)
  const lifePathNumber = calculateLifePath(year, month, day);
  
  // Calculate Expression Number (based on full birth date)
  const expressionNumber = calculateExpression(birthDate);
  
  // Calculate Soul Urge Number (based on time patterns)
  const soulUrgeNumber = calculateSoulUrge(birthDate);
  
  // Get base score from life path
  let baseScore = getLifePathScore(lifePathNumber, category);
  
  // Apply expression number influence
  baseScore += getExpressionInfluence(expressionNumber, category);
  
  // Apply soul urge influence
  baseScore += getSoulUrgeInfluence(soulUrgeNumber, category);
  
  // Apply karmic influence
  baseScore += getKarmicInfluence(birthDate, category);
  
  // Ensure score is within valid range
  return Math.max(1, Math.min(100, Math.round(baseScore)));
}

function calculateLifePath(year: number, month: number, day: number): number {
  // Reduce birth date to single digit (except master numbers 11, 22, 33)
  let total = reduceToSingleDigit(year) + reduceToSingleDigit(month) + reduceToSingleDigit(day);
  
  if (total === 11 || total === 22 || total === 33) {
    return total; // Master numbers
  }
  
  return reduceToSingleDigit(total);
}

function calculateExpression(birthDate: Date): number {
  const timestamp = birthDate.getTime();
  const digits = timestamp.toString().split('').map(Number);
  const sum = digits.reduce((acc, digit) => acc + digit, 0);
  return reduceToSingleDigit(sum);
}

function calculateSoulUrge(birthDate: Date): number {
  const hour = birthDate.getHours();
  const minute = birthDate.getMinutes();
  const total = hour + minute;
  return reduceToSingleDigit(total);
}

function reduceToSingleDigit(num: number): number {
  while (num > 9 && num !== 11 && num !== 22 && num !== 33) {
    const digits = num.toString().split('').map(Number);
    num = digits.reduce((acc, digit) => acc + digit, 0);
  }
  return num;
}

function getLifePathScore(lifePathNumber: number, category: string): number {
  // Life path number meanings for different categories
  const lifePathMeanings: Record<number, Record<string, number>> = {
    1: { money: 85, life: 80, love: 70, job: 90, problem: 75, all: 80 }, // Leadership
    2: { money: 70, life: 85, love: 90, job: 75, problem: 80, all: 80 }, // Cooperation
    3: { money: 75, life: 88, love: 85, job: 80, problem: 70, all: 79 }, // Creativity
    4: { money: 80, life: 75, love: 65, job: 85, problem: 88, all: 78 }, // Stability
    5: { money: 78, life: 82, love: 75, job: 70, problem: 65, all: 74 }, // Freedom
    6: { money: 75, life: 90, love: 88, job: 80, problem: 85, all: 83 }, // Nurturing
    7: { money: 70, life: 85, love: 60, job: 75, problem: 90, all: 76 }, // Spiritual
    8: { money: 95, life: 75, love: 70, job: 88, problem: 80, all: 81 }, // Material success
    9: { money: 72, life: 88, love: 80, job: 78, problem: 85, all: 80 }, // Humanitarian
    11: { money: 80, life: 95, love: 85, job: 85, problem: 90, all: 87 }, // Master intuitive
    22: { money: 90, life: 85, love: 75, job: 95, problem: 88, all: 86 }, // Master builder
    33: { money: 75, life: 95, love: 90, job: 80, problem: 92, all: 86 }, // Master teacher
  };
  
  return lifePathMeanings[lifePathNumber]?.[category] || 65;
}

function getExpressionInfluence(expressionNumber: number, category: string): number {
  // Expression number adds variation based on how you express yourself
  const influences: Record<number, number> = {
    1: 5, 2: 3, 3: 8, 4: 2, 5: 6,
    6: 4, 7: -2, 8: 7, 9: 3, 11: 10, 22: 8, 33: 12
  };
  
  return influences[expressionNumber] || 0;
}

function getSoulUrgeInfluence(soulUrgeNumber: number, category: string): number {
  // Soul urge represents inner desires
  const categoryInfluences: Record<string, Record<number, number>> = {
    money: { 1: 8, 2: 2, 3: 5, 4: 6, 5: 4, 6: 3, 7: 1, 8: 10, 9: 3 },
    life: { 1: 6, 2: 8, 3: 7, 4: 5, 5: 9, 6: 10, 7: 8, 8: 4, 9: 9 },
    love: { 1: 5, 2: 9, 3: 8, 4: 3, 5: 7, 6: 10, 7: 4, 8: 2, 9: 8 },
    job: { 1: 9, 2: 6, 3: 7, 4: 8, 5: 5, 6: 6, 7: 7, 8: 9, 9: 5 },
    problem: { 1: 7, 2: 5, 3: 6, 4: 8, 5: 4, 6: 7, 7: 9, 8: 6, 9: 8 }
  };
  
  const influences = categoryInfluences[category] || categoryInfluences.life;
  return influences[soulUrgeNumber] || 5;
}

function getKarmicInfluence(birthDate: Date, category: string): number {
  // Karmic debt numbers: 13, 14, 16, 19
  const dayOfYear = Math.floor((birthDate.getTime() - new Date(birthDate.getFullYear(), 0, 0).getTime()) / 86400000);
  const karmicPattern = dayOfYear % 30;
  
  if (karmicPattern === 13 || karmicPattern === 14 || karmicPattern === 16 || karmicPattern === 19) {
    return -5; // Karmic debt creates challenges
  }
  
  return 2; // Positive karmic influence
}