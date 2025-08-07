// 토정비결 (Tojeong Secret) - Korean traditional divination system
export function calculateTojeongScore(birthDate: Date, category: string): number {
  // Traditional Korean sexagenary cycle (60-year cycle)
  const year = birthDate.getFullYear();
  const month = birthDate.getMonth() + 1;
  const day = birthDate.getDate();
  
  // Calculate based on birth year in the 60-year cycle
  const sexagenaryYear = (year - 4) % 60;
  
  // Traditional 10 heavenly stems and 12 earthly branches
  const heavenlyStems = ["갑", "을", "병", "정", "무", "기", "경", "신", "임", "계"];
  const earthlyBranches = ["자", "축", "인", "묘", "진", "사", "오", "미", "신", "유", "술", "해"];
  
  const stem = heavenlyStems[sexagenaryYear % 10];
  const branch = earthlyBranches[sexagenaryYear % 12];
  
  // Calculate fortune based on traditional elements and relationships
  let baseScore = 50;
  
  // Five elements (오행) influence
  const elementScore = calculateElementScore(stem, branch, category);
  baseScore += elementScore;
  
  // Monthly influence (음력 - lunar calendar approximation)
  const monthlyInfluence = calculateMonthlyInfluence(month, category);
  baseScore += monthlyInfluence;
  
  // Daily influence
  const dailyInfluence = calculateDailyInfluence(day, category);
  baseScore += dailyInfluence;
  
  // Ensure score is within valid range
  return Math.max(1, Math.min(100, Math.round(baseScore)));
}

function calculateElementScore(stem: string, branch: string, category: string): number {
  // Five elements relationships
  const elementMap: Record<string, string> = {
    "갑": "wood", "을": "wood",
    "병": "fire", "정": "fire",
    "무": "earth", "기": "earth",
    "경": "metal", "신": "metal",
    "임": "water", "계": "water"
  };
  
  const branchElementMap: Record<string, string> = {
    "인": "wood", "묘": "wood",
    "사": "fire", "오": "fire",
    "진": "earth", "술": "earth", "축": "earth", "미": "earth",
    "신": "metal", "유": "metal",
    "자": "water", "해": "water"
  };
  
  const stemElement = elementMap[stem];
  const branchElement = branchElementMap[branch];
  
  // Category-element affinity
  const categoryElementAffinity: Record<string, Record<string, number>> = {
    money: { metal: 15, earth: 10, water: 5, wood: 0, fire: -5 },
    life: { earth: 15, wood: 10, water: 8, fire: 5, metal: 0 },
    love: { fire: 15, water: 10, wood: 8, earth: 3, metal: -3 },
    job: { metal: 12, earth: 10, fire: 8, wood: 5, water: 0 },
    problem: { water: 15, wood: 12, earth: 8, fire: 5, metal: 0 },
  };
  
  const affinity = categoryElementAffinity[category] || categoryElementAffinity.life;
  return (affinity[stemElement] || 0) + (affinity[branchElement] || 0) / 2;
}

function calculateMonthlyInfluence(month: number, category: string): number {
  // Traditional lunar month influences
  const monthlyInfluences: Record<number, Record<string, number>> = {
    1: { money: 5, life: 8, love: 3, job: 6, problem: 4 },
    2: { money: 3, life: 6, love: 8, job: 4, problem: 5 },
    3: { money: 7, life: 5, love: 6, job: 8, problem: 3 },
    4: { money: 6, life: 7, love: 9, job: 5, problem: 4 },
    5: { money: 8, life: 6, love: 7, job: 9, problem: 5 },
    6: { money: 5, life: 8, love: 5, job: 6, problem: 7 },
    7: { money: 4, life: 5, love: 4, job: 7, problem: 8 },
    8: { money: 9, life: 4, love: 6, job: 8, problem: 3 },
    9: { money: 7, life: 6, love: 8, job: 5, problem: 4 },
    10: { money: 6, life: 7, love: 5, job: 6, problem: 6 },
    11: { money: 8, life: 5, love: 3, job: 7, problem: 7 },
    12: { money: 9, life: 6, love: 4, job: 5, problem: 6 },
  };
  
  return monthlyInfluences[month]?.[category] || 5;
}

function calculateDailyInfluence(day: number, category: string): number {
  // Traditional daily cycle influences
  const dailyCycle = day % 10;
  const dailyInfluences: Record<number, number> = {
    0: 5, 1: 7, 2: 4, 3: 8, 4: 6,
    5: 9, 6: 3, 7: 7, 8: 5, 9: 6
  };
  
  return dailyInfluences[dailyCycle] || 5;
}
