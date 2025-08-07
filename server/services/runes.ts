// Runes - Ancient Norse divination system
export function calculateRunesScore(birthDate: Date, category: string): number {
  const year = birthDate.getFullYear();
  const month = birthDate.getMonth() + 1;
  const day = birthDate.getDate();
  const hour = birthDate.getHours();
  
  // Draw three runes (past, present, future)
  const pastRune = drawRune(year + month, category);
  const presentRune = drawRune(month + day, category);
  const futureRune = drawRune(day + hour, category);
  
  // Calculate base score from the three runes
  let baseScore = (getRuneScore(pastRune, category) + getRuneScore(presentRune, category) * 2 + getRuneScore(futureRune, category)) / 4;
  
  // Apply runic combinations influence
  baseScore += getRunicCombination(pastRune, presentRune, futureRune, category);
  
  // Apply seasonal influence (Norse calendar)
  baseScore += getSeasonalInfluence(birthDate, category);
  
  // Ensure score is within valid range
  return Math.max(1, Math.min(100, Math.round(baseScore)));
}

function drawRune(seed: number, category: string): number {
  // 24 Elder Futhark runes (0-23)
  return seed % 24;
}

function getRuneScore(runeIndex: number, category: string): number {
  // Elder Futhark rune meanings for different categories
  const runeMeanings: Record<number, Record<string, number>> = {
    0: { money: 85, life: 80, love: 70, job: 75, problem: 65, all: 75 }, // Fehu - Wealth
    1: { money: 70, life: 85, love: 75, job: 80, problem: 70, all: 76 }, // Uruz - Strength
    2: { money: 60, life: 75, love: 65, job: 85, problem: 80, all: 73 }, // Thurisaz - Giant/Conflict
    3: { money: 75, life: 70, love: 85, job: 65, problem: 60, all: 71 }, // Ansuz - Divine message
    4: { money: 80, life: 85, love: 80, job: 90, problem: 75, all: 82 }, // Raidho - Journey
    5: { money: 65, life: 70, love: 90, job: 60, problem: 55, all: 68 }, // Kenaz - Torch/Knowledge
    6: { money: 88, life: 75, love: 65, job: 70, problem: 80, all: 75 }, // Gebo - Gift
    7: { money: 72, life: 88, love: 85, job: 78, problem: 82, all: 81 }, // Wunjo - Joy
    8: { money: 55, life: 60, love: 50, job: 65, problem: 85, all: 63 }, // Hagalaz - Hail/Disruption
    9: { money: 60, life: 65, love: 55, job: 70, problem: 80, all: 66 }, // Nauthiz - Need/Constraint
    10: { money: 58, life: 62, love: 48, job: 55, problem: 75, all: 59 }, // Isa - Ice/Standstill
    11: { money: 78, life: 82, love: 75, job: 85, problem: 70, all: 78 }, // Jera - Harvest/Year
    12: { money: 70, life: 85, love: 90, job: 75, problem: 80, all: 80 }, // Eihwaz - Yew tree/Endurance
    13: { money: 72, life: 68, love: 80, job: 65, problem: 75, all: 72 }, // Perthro - Dice cup/Fate
    14: { money: 85, life: 75, love: 60, job: 80, problem: 70, all: 74 }, // Algiz - Elk/Protection
    15: { money: 82, life: 90, love: 88, job: 85, problem: 75, all: 84 }, // Sowilo - Sun
    16: { money: 75, life: 80, love: 70, job: 88, problem: 85, all: 79 }, // Tiwaz - Tyr/Justice
    17: { money: 80, life: 85, love: 82, job: 75, problem: 70, all: 78 }, // Berkano - Birch/Growth
    18: { money: 78, life: 82, love: 85, job: 80, problem: 75, all: 80 }, // Ehwaz - Horse/Movement
    19: { money: 70, life: 88, love: 85, job: 70, problem: 80, all: 78 }, // Mannaz - Man/Self
    20: { money: 88, life: 75, love: 70, job: 65, problem: 60, all: 71 }, // Laguz - Lake/Water
    21: { money: 85, life: 90, love: 88, job: 85, problem: 80, all: 85 }, // Ingwaz - Ing/Fertility
    22: { money: 75, life: 85, love: 80, job: 90, problem: 88, all: 83 }, // Othala - Heritage
    23: { money: 82, life: 88, love: 85, job: 80, problem: 75, all: 82 }, // Dagaz - Day/Breakthrough
  };
  
  return runeMeanings[runeIndex]?.[category] || 65;
}

function getRunicCombination(past: number, present: number, future: number, category: string): number {
  // Certain runic combinations create synergy
  const combinations = [past, present, future].sort();
  
  // Powerful combinations
  if (combinations.includes(0) && combinations.includes(6)) return 8; // Fehu + Gebo (wealth + gift)
  if (combinations.includes(15) && combinations.includes(21)) return 10; // Sowilo + Ingwaz (sun + fertility)
  if (combinations.includes(4) && combinations.includes(23)) return 7; // Raidho + Dagaz (journey + breakthrough)
  if (combinations.includes(14) && combinations.includes(16)) return 6; // Algiz + Tiwaz (protection + justice)
  
  // Challenging combinations
  if (combinations.includes(8) && combinations.includes(10)) return -5; // Hagalaz + Isa (disruption + stagnation)
  if (combinations.includes(2) && combinations.includes(9)) return -3; // Thurisaz + Nauthiz (conflict + constraint)
  
  // Neutral combinations get slight variation
  return (past + present + future) % 7 - 3; // -3 to +3
}

function getSeasonalInfluence(birthDate: Date, category: string): number {
  const month = birthDate.getMonth() + 1;
  
  // Norse seasonal influences
  const seasonalInfluences: Record<number, Record<string, number>> = {
    12: { money: 5, life: 3, love: 2, job: 4, problem: 6, all: 4 }, // Jól (Winter Solstice)
    1: { money: 3, life: 2, love: 1, job: 2, problem: 4, all: 2 }, // Deep winter
    2: { money: 4, life: 3, love: 2, job: 3, problem: 5, all: 3 }, // Late winter
    3: { money: 6, life: 8, love: 7, job: 7, problem: 5, all: 6 }, // Spring awakening
    4: { money: 8, life: 9, love: 9, job: 8, problem: 6, all: 8 }, // Spring growth
    5: { money: 9, life: 10, love: 10, job: 9, problem: 7, all: 9 }, // Late spring
    6: { money: 8, life: 9, love: 8, job: 7, problem: 5, all: 7 }, // Midsummer
    7: { money: 7, life: 8, love: 7, job: 6, problem: 4, all: 6 }, // High summer
    8: { money: 8, life: 7, love: 6, job: 8, problem: 6, all: 7 }, // Late summer
    9: { money: 9, life: 6, love: 5, job: 9, problem: 7, all: 7 }, // Harvest
    10: { money: 6, life: 5, love: 4, job: 6, problem: 8, all: 5 }, // Late autumn
    11: { money: 4, life: 4, love: 3, job: 5, problem: 7, all: 4 }, // Early winter
  };
  
  return seasonalInfluences[month]?.[category] || 5;
}