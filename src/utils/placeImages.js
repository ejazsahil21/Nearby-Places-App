export function getPlaceImage(name = "", address = "") {
  const text = `${name} ${address}`.toLowerCase();

  const groups = [
    {
      keys: ["pizza", "pizzeria", "domino", "italian"],
      img: "https://images.unsplash.com/photo-1594007654729-407eedc4be65?w=200"
    },
    {
      keys: ["burger", "kfc", "patty", "sandwich"],
      img: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=200"
    },
    {
      keys: ["cafe", "coffee", "starbucks", "espresso"],
      img: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=200"
    },
    {
      keys: ["biryani", "mughlai", "hyderabadi"],
      img: "https://images.unsplash.com/photo-1603894584373-5caa8b29f07f?w=200"
    },
    {
      keys: ["tandoori", "kebab", "bbq", "grill", "chicken"],
      img: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=200"
    },
    {
      keys: ["sweets", "mithai", "haldiram", "dessert", "cake"],
      img: "https://images.unsplash.com/photo-1608198093002-ad4e005484d2?w=200"
    },
    {
      keys: ["south indian", "idli", "dosa", "uttapam", "sambar"],
      img: "https://images.unsplash.com/photo-1601042879364-f3947d3f9a3c?w=200"
    },
    {
      keys: ["chinese", "noodle", "hakka", "momos", "asian"],
      img: "https://images.unsplash.com/photo-1609334767757-9b2c9bf7be3c?w=200"
    },
    {
      keys: ["juice", "shake", "smoothie", "ice cream"],
      img: "https://images.unsplash.com/photo-1501436513145-30c70b7d7d1c?w=200"
    },
    {
  keys: ["sweet", "sweets", "mithai", "haldiram", "laddu", "jalebi", "bakery"],
  img: "https://images.unsplash.com/photo-1608198093002-ad4e005484d2?w=200"
}
  ];

 for (const g of groups) {
  if (g.keys.some(k => text.includes(k))) {
    return g.img;
  }
}


  // Fallback: category based on mood
  if (text.includes("restaurant"))
    return "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=200";

  // Final guaranteed default
  // Final guaranteed fallback — small variety to avoid repeats
const fallbackImages = [
  "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=200",
  "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=200",
  "https://images.unsplash.com/photo-1550547660-d9450f859349?w=200"
];

return fallbackImages[Math.floor(Math.random() * fallbackImages.length)];
}