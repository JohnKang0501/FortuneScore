// Tarot-inspired scoring system with consistent daily seeds
export function calculateTarotScore(birthDate: string, category: string): number {
  // Create a seed based on birth date for consistency
  const birthSeed = createSeedFromDate(birthDate);
  
  // Draw three cards for past, present, future
  const pastCard = drawCard(birthSeed + 1, category);
  const presentCard = drawCard(birthSeed + 2, category);
  const futureCard = drawCard(birthSeed + 3, category);
  
  // Calculate composite score
  const pastWeight = 0.2;
  const presentWeight = 0.5;
  const futureWeight = 0.3;
  
  const compositeScore = 
    (pastCard.score * pastWeight) +
    (presentCard.score * presentWeight) +
    (futureCard.score * futureWeight);
  
  return Math.round(compositeScore);
}

function createSeedFromDate(dateString: string): number {
  // Create consistent seed from date string
  let hash = 0;
  for (let i = 0; i < dateString.length; i++) {
    const char = dateString.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return Math.abs(hash);
}

function drawCard(seed: number, category: string): { name: string; score: number; meaning: string } {
  // Major Arcana cards with their traditional meanings and scores
  const majorArcana = [
    { name: "The Fool", baseScore: 60, meanings: { money: 45, life: 70, love: 55, job: 50, problem: 65 } },
    { name: "The Magician", baseScore: 85, meanings: { money: 90, life: 80, love: 75, job: 95, problem: 85 } },
    { name: "The High Priestess", baseScore: 75, meanings: { money: 65, life: 85, love: 80, job: 70, problem: 75 } },
    { name: "The Empress", baseScore: 80, meanings: { money: 85, life: 90, love: 95, job: 75, problem: 70 } },
    { name: "The Emperor", baseScore: 85, meanings: { money: 95, life: 80, love: 70, job: 90, problem: 85 } },
    { name: "The Hierophant", baseScore: 70, meanings: { money: 75, life: 80, love: 85, job: 85, problem: 80 } },
    { name: "The Lovers", baseScore: 85, meanings: { money: 70, life: 85, love: 95, job: 75, problem: 80 } },
    { name: "The Chariot", baseScore: 90, meanings: { money: 85, life: 90, love: 80, job: 95, problem: 90 } },
    { name: "Strength", baseScore: 85, meanings: { money: 75, life: 95, love: 85, job: 85, problem: 90 } },
    { name: "The Hermit", baseScore: 70, meanings: { money: 60, life: 85, love: 65, job: 70, problem: 85 } },
    { name: "Wheel of Fortune", baseScore: 75, meanings: { money: 80, life: 75, love: 70, job: 75, problem: 75 } },
    { name: "Justice", baseScore: 80, meanings: { money: 85, life: 80, love: 75, job: 85, problem: 90 } },
    { name: "The Hanged Man", baseScore: 65, meanings: { money: 55, life: 70, love: 60, job: 60, problem: 75 } },
    { name: "Death", baseScore: 70, meanings: { money: 60, life: 75, love: 65, job: 70, problem: 85 } },
    { name: "Temperance", baseScore: 80, meanings: { money: 75, life: 90, love: 85, job: 80, problem: 80 } },
    { name: "The Devil", baseScore: 55, meanings: { money: 70, life: 50, love: 45, job: 55, problem: 40 } },
    { name: "The Tower", baseScore: 45, meanings: { money: 35, life: 40, love: 30, job: 45, problem: 60 } },
    { name: "The Star", baseScore: 90, meanings: { money: 85, life: 95, love: 90, job: 85, problem: 90 } },
    { name: "The Moon", baseScore: 65, meanings: { money: 60, life: 70, love: 75, job: 60, problem: 65 } },
    { name: "The Sun", baseScore: 95, meanings: { money: 90, life: 100, love: 95, job: 90, problem: 95 } },
    { name: "Judgement", baseScore: 85, meanings: { money: 80, life: 90, love: 85, job: 85, problem: 90 } },
    { name: "The World", baseScore: 100, meanings: { money: 95, life: 100, love: 95, job: 100, problem: 95 } },
  ];
  
  // Use seed to select card consistently
  const cardIndex = seed % majorArcana.length;
  const selectedCard = majorArcana[cardIndex];
  
  const score = selectedCard.meanings[category as keyof typeof selectedCard.meanings] || selectedCard.baseScore;
  
  return {
    name: selectedCard.name,
    score,
    meaning: getTarotMeaning(selectedCard.name, category),
  };
}

function getTarotMeaning(cardName: string, category: string): string {
  const meanings: Record<string, Record<string, string>> = {
    "The Fool": {
      money: "New financial beginnings and opportunities await.",
      life: "Embrace new adventures and trust your journey.",
      love: "Take a leap of faith in matters of the heart.",
      job: "Career changes and new opportunities are coming.",
      problem: "Approach challenges with fresh perspective."
    },
    "The Magician": {
      money: "You have the power to manifest financial success.",
      life: "All resources are available to achieve your goals.",
      love: "You can attract the love you desire.",
      job: "Professional success through skill and determination.",
      problem: "You have all the tools needed to solve this."
    },
    "The Sun": {
      money: "Abundant financial blessings and prosperity.",
      life: "Joy, vitality, and positive energy surround you.",
      love: "Happiness and fulfillment in romantic relationships.",
      job: "Success, recognition, and achievement in career.",
      problem: "Clear solutions and positive outcomes ahead."
    },
    // Add more card meanings as needed...
  };
  
  return meanings[cardName]?.[category] || "The cards hold wisdom for your path forward.";
}
