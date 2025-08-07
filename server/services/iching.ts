// I Ching (易经) - Ancient Chinese divination system
export function calculateIChingScore(birthDate: Date, category: string): number {
  const year = birthDate.getFullYear();
  const month = birthDate.getMonth() + 1;
  const day = birthDate.getDate();
  const hour = birthDate.getHours();
  
  // Generate hexagram based on birth data
  const hexagram = generateHexagram(year, month, day, hour);
  const changingLines = getChangingLines(birthDate);
  
  // Calculate base score from hexagram meaning
  let baseScore = getHexagramScore(hexagram, category);
  
  // Apply changing lines influence
  baseScore += getChangingLinesInfluence(changingLines, category);
  
  // Apply elemental influence
  baseScore += getElementalInfluence(hexagram, category);
  
  // Ensure score is within valid range
  return Math.max(1, Math.min(100, Math.round(baseScore)));
}

function generateHexagram(year: number, month: number, day: number, hour: number): number {
  // Use birth data to generate a hexagram (1-64)
  const seed = (year % 8) + (month % 8) + (day % 8) + (hour % 8);
  return (seed % 64) + 1;
}

function getChangingLines(birthDate: Date): number[] {
  const totalMinutes = birthDate.getHours() * 60 + birthDate.getMinutes();
  const dayOfYear = Math.floor((birthDate.getTime() - new Date(birthDate.getFullYear(), 0, 0).getTime()) / 86400000);
  
  const changingCount = (totalMinutes + dayOfYear) % 4; // 0-3 changing lines
  const lines: number[] = [];
  
  for (let i = 0; i < changingCount; i++) {
    lines.push(((totalMinutes + dayOfYear + i) % 6) + 1);
  }
  
  return lines;
}

function getHexagramScore(hexagram: number, category: string): number {
  // Hexagram meanings mapped to categories
  const hexagramMeanings: Record<number, Record<string, number>> = {
    1: { money: 85, life: 90, love: 75, job: 88, problem: 80, all: 83 }, // Heaven - Creative
    2: { money: 70, life: 85, love: 80, job: 75, problem: 88, all: 79 }, // Earth - Receptive
    3: { money: 60, life: 65, love: 55, job: 70, problem: 75, all: 65 }, // Difficulty at Beginning
    4: { money: 55, life: 60, love: 65, job: 58, problem: 62, all: 60 }, // Youthful Folly
    5: { money: 75, life: 70, love: 65, job: 80, problem: 60, all: 70 }, // Waiting
    6: { money: 50, life: 55, love: 45, job: 65, problem: 85, all: 60 }, // Conflict
    7: { money: 65, life: 75, love: 60, job: 85, problem: 70, all: 71 }, // Army
    8: { money: 80, life: 85, love: 90, job: 70, problem: 65, all: 78 }, // Unity
    // Continue with more hexagrams...
  };
  
  // If specific hexagram not defined, use calculated base
  if (!hexagramMeanings[hexagram]) {
    const base = 50 + ((hexagram % 20) - 10) * 2;
    const categoryModifier = getCategoryModifier(category);
    return base + categoryModifier;
  }
  
  return hexagramMeanings[hexagram][category] || 65;
}

function getChangingLinesInfluence(changingLines: number[], category: string): number {
  if (changingLines.length === 0) return 0;
  
  // Each changing line adds variation
  let influence = 0;
  changingLines.forEach(line => {
    influence += (line % 3) * 2 - 2; // -2, 0, or 2
  });
  
  return Math.max(-10, Math.min(10, influence));
}

function getElementalInfluence(hexagram: number, category: string): number {
  // Map hexagrams to five elements
  const elementMap: Record<number, string> = {
    1: 'metal', 2: 'earth', 3: 'wood', 4: 'water', 5: 'earth',
    6: 'fire', 7: 'earth', 8: 'water', 9: 'fire', 10: 'metal'
    // Simplified mapping - in reality each hexagram has complex elemental associations
  };
  
  const element = elementMap[hexagram % 10 + 1] || 'earth';
  
  const categoryElementAffinity: Record<string, Record<string, number>> = {
    money: { metal: 8, earth: 6, water: 4, wood: 2, fire: 0 },
    life: { earth: 8, wood: 6, water: 5, fire: 4, metal: 2 },
    love: { fire: 8, water: 6, wood: 5, earth: 3, metal: 1 },
    job: { metal: 7, earth: 6, fire: 5, wood: 4, water: 3 },
    problem: { water: 8, wood: 7, earth: 5, fire: 4, metal: 3 },
    all: { earth: 5, water: 5, wood: 5, fire: 5, metal: 5 }
  };
  
  const affinity = categoryElementAffinity[category] || categoryElementAffinity.all;
  return affinity[element] || 5;
}

function getCategoryModifier(category: string): number {
  const modifiers: Record<string, number> = {
    money: 5,
    life: 8,
    love: 3,
    job: 6,
    problem: -2,
    all: 5,
  };
  return modifiers[category] || 5;
}