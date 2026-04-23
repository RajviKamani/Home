// Roommates
export const ROOMMATES = [
  { id: "r1", name: "Rajvi",    avatar: "RJ" },
  { id: "r2", name: "Khushi",   avatar: "KH" },
  { id: "r3", name: "Sneha",    avatar: "SN" },
  { id: "r4", name: "Mansi",    avatar: "MN" },
  { id: "r5", name: "Himanshi", avatar: "HI" },
  { id: "r6", name: "Drashti",  avatar: "DR" },
];

// 3 pairs — Rajvi+Khushi, Sneha+Mansi, Himanshi+Drashti
export const PAIRS = [
  { id: "pair1", name: "Rajvi & Khushi",    members: ["r1", "r2"] },
  { id: "pair2", name: "Sneha & Mansi",     members: ["r3", "r4"] },
  { id: "pair3", name: "Himanshi & Drashti", members: ["r5", "r6"] },
];

export const TASKS = [
  { id: "cooking", label: "🍱 Cooking Tiffin", icon: "🍱" },
  { id: "utensils", label: "🍽️ Washing Utensils", icon: "🍽️" },
  { id: "cleaning", label: "🧹 Jadu-Pocha", icon: "🧹" },
];

// Rotation schedule: each week, which pair does which task
// rotation[weekIndex % 3] gives the assignment for that week
// assignment[taskIndex] = pairIndex
export const ROTATION = [
  // Week 0: pair1=cooking, pair2=utensils, pair3=cleaning
  { cooking: "pair1", utensils: "pair2", cleaning: "pair3" },
  // Week 1: pair2=cooking, pair3=utensils, pair1=cleaning
  { cooking: "pair2", utensils: "pair3", cleaning: "pair1" },
  // Week 2: pair3=cooking, pair1=utensils, pair2=cleaning
  { cooking: "pair3", utensils: "pair1", cleaning: "pair2" },
];
