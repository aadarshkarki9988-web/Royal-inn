export const RESTAURANT = {
  name: "New Royal Inn Palpa",
  tagline: "Eat, Drink & Chill 🍻",
  address: "Tundikhel Road, Tansen 32500, Palpa, Nepal",
  phone: "+977 984-7003162",
  hours: "10:00 AM – 10:00 PM daily",
  rating: 4.3,
  reviews: 130,
  photos: [
    "https://lh3.googleusercontent.com/place-photos/AJRVUZOQZtKDPNZmKo5vNqJPDfMOYIx6r1BlKH3IHjZe4k1-Anvo9FrpgxaOdSRlscy38O1oQfSfBYPDgO-z9JdgitJVN1qercSRLegwyNXf0HX4X_vP6u2Tl-5dIcbAWUilTU_FeOnbSW_LH5-fMw=s4800-w800-h600",
    "https://lh3.googleusercontent.com/place-photos/AJRVUZNKhQdqRcg2OWmAGfos3Lqi8wDKpiwPDyoumurob6ROeudQK4z6hUvMEgmXBJwhhc5OKPN-SnTrGrpAXJD5JT837bMuU0XVYPDV26xLmv603wTV83WxcdGxC3RfFms7vc3D8ekLKOuVOCcFxA=s4800-w800-h600",
    "https://lh3.googleusercontent.com/place-photos/AJRVUZNscIZBB8qAIdIexdC0Qr8eTt9uuBus4bXsDzbQuuCNTpNVeqkbOfhdWOFuZDP9xS4CWH2X95eojwfoWvjtlu-lIB4qHSLDyIjkhPETsCZNBtNS97R-6TI_e5AT1fbfRqI4Hlp6OJvfif54Kg=s4800-w800-h600",
    "https://lh3.googleusercontent.com/place-photos/AJRVUZNdn7Ly1nXCnUDSF2fYcTpv--s3uwJR0v70BTXdu_mLv-tkyDztGiDILa3P0_4Xj1Jh9Rpxe8GVy2_dKeZRTpDJ7TXfiO-6pVgJX2EBskBm2Qd0n9U6OYxOhnQq_uKvjPAkpievBswqe5_oKRE=s4800-w800-h600",
    "https://lh3.googleusercontent.com/place-photos/AJRVUZMjVXeOHtPnEOilejAx033srKEk4VKoqb5pXDhkp1ozmewyT-dMZgbc8ZYg1k7EgGHHCMZw7R6q3U4AeUcMJw5BNjbr2wz8pQO_qSM0dXDobUpJTd9elLq9--kQ5dQlTkwXBkmS7eyIlTWDqg=s4800-w800-h600"
  ]
};

export const MENU = [
  { id: 1, category: "Starters", name: "Chicken Wings", price: 380, emoji: "🍗", popular: true, description: "Crispy golden wings with special sauce" },
  { id: 2, category: "Starters", name: "Pork Tala Sekuwa", price: 420, emoji: "🥩", popular: true, description: "Traditional Nepali style grilled pork" },
  { id: 3, category: "Starters", name: "Pork Tawa Sekuwa", price: 400, emoji: "🥩", popular: false, description: "Juicy tawa-grilled pork with spices" },
  { id: 4, category: "Starters", name: "Whole Grilled Chicken", price: 850, emoji: "🍗", popular: true, description: "Full chicken marinated and grilled to perfection" },
  { id: 5, category: "Starters", name: "Chopsy", price: 220, emoji: "🍜", popular: false, description: "Classic Nepali chopsy with crispy noodles" },
  { id: 6, category: "Starters", name: "Wings on Fire", price: 450, emoji: "🔥", popular: true, description: "Extra spicy wings for the bold ones!" },
  { id: 7, category: "Main Course", name: "Chicken Biryani", price: 350, emoji: "🍛", popular: true, description: "Aromatic basmati rice with tender chicken" },
  { id: 8, category: "Main Course", name: "Pork Biryani", price: 380, emoji: "🍛", popular: false, description: "Fragrant biryani with succulent pork" },
  { id: 9, category: "Main Course", name: "Dal Bhat Tarkari", price: 250, emoji: "🫕", popular: false, description: "Traditional Nepali thali with dal and veggies" },
  { id: 10, category: "Main Course", name: "Fried Rice", price: 280, emoji: "🍚", popular: false, description: "Wok-fried rice with eggs and veggies" },
  { id: 11, category: "Main Course", name: "Chow Mein", price: 200, emoji: "🍜", popular: true, description: "Stir-fried noodles Nepali style" },
  { id: 12, category: "Main Course", name: "Buff Momo (8 pcs)", price: 180, emoji: "🥟", popular: true, description: "Steamed dumplings with spiced buff filling" },
  { id: 13, category: "Main Course", name: "Chicken Momo (8 pcs)", price: 200, emoji: "🥟", popular: true, description: "Juicy chicken momos with tomato sauce" },
  { id: 14, category: "Drinks", name: "Chocolate Shake", price: 220, emoji: "🍫", popular: true, description: "Rich creamy chocolate milkshake" },
  { id: 15, category: "Drinks", name: "Mojito", price: 280, emoji: "🍹", popular: true, description: "Fresh mint lime mojito — refreshing!" },
  { id: 16, category: "Drinks", name: "Fresh Lime Soda", price: 150, emoji: "🍋", popular: false, description: "Classic lime soda, sweet or salted" },
  { id: 17, category: "Drinks", name: "Mango Lassi", price: 180, emoji: "🥭", popular: false, description: "Thick creamy mango yogurt drink" },
  { id: 18, category: "Drinks", name: "Cold Coffee", price: 200, emoji: "☕", popular: false, description: "Chilled coffee with milk and ice" },
  { id: 19, category: "Hookah", name: "Classic Hookah", price: 800, emoji: "💨", popular: true, description: "Smooth classic shisha flavors" },
  { id: 20, category: "Hookah", name: "Premium Hookah", price: 1200, emoji: "✨", popular: false, description: "Premium imported flavors for the connoisseur" },
];

export const USERS = [
  { id: 1, role: "customer", name: "Aadarsh Karki", phone: "9847003162", password: "123456", address: "Tansen, Palpa" },
  { id: 2, role: "customer", name: "Sita Sharma", phone: "9812345678", password: "123456", address: "Palpa Bazar" },
  { id: 3, role: "rider", name: "Ram Bahadur", phone: "9800001111", password: "rider123", bike: "Ba 4 Kha 1234", rating: 4.8, deliveries: 145 },
  { id: 4, role: "rider", name: "Krishna Thapa", phone: "9800002222", password: "rider123", bike: "Lu 2 Cha 5678", rating: 4.6, deliveries: 89 },
  { id: 5, role: "admin", name: "Royal Inn Admin", phone: "9847003162", password: "royalinn2024" },
  { id: 6, role: "superadmin", name: "Super Admin", phone: "9800000000", password: "super2024" },
];

export const SAMPLE_ORDERS = [
  { id: "RI001", customer: "Aadarsh Karki", phone: "9847003162", items: [{ name: "Chicken Wings", qty: 2, price: 380 }, { name: "Mojito", qty: 2, price: 280 }], total: 1380, status: "Delivered", payment: "eSewa", address: "Tansen Bazar", time: "2024-01-15 7:30 PM", rider: "Ram Bahadur" },
  { id: "RI002", customer: "Sita Sharma", phone: "9812345678", items: [{ name: "Buff Momo (8 pcs)", qty: 2, price: 180 }, { name: "Cold Coffee", qty: 1, price: 200 }], total: 610, status: "Preparing", payment: "Cash on Delivery", address: "Palpa Bazar", time: "2024-01-15 8:00 PM", rider: "Krishna Thapa" },
  { id: "RI003", customer: "Bikash Rai", phone: "9823456789", items: [{ name: "Pork Tala Sekuwa", qty: 1, price: 420 }, { name: "Classic Hookah", qty: 1, price: 800 }], total: 1270, status: "Pending", payment: "Khalti", address: "Srinagar Palpa", time: "2024-01-15 8:15 PM", rider: null },
];

export const DELIVERY_FEE = 50;
export const CATEGORIES = ["All", "Starters", "Main Course", "Drinks", "Hookah"];
