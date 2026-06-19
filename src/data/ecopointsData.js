export const impactStats = [
  { label: 'EcoPoints', value: '12,840', detail: '+840 this month', tone: 'green' },
  { label: 'CO2 saved', value: '184 kg', detail: 'Equal to 9 trees', tone: 'blue' },
  { label: 'Recycled', value: '326 kg', detail: 'Plastic, cans, paper', tone: 'mint' },
  { label: 'Rewards', value: '18', detail: 'Redeemed vouchers', tone: 'gold' },
]

export const recentActivities = [
  { title: 'Plastic bottles dropped off', meta: 'GreenLoop Center', points: '+320 pts', time: 'Today' },
  { title: 'Rice voucher redeemed', meta: 'FreshMart Grocery', points: '-1,200 pts', time: 'Yesterday' },
  { title: 'Pickup completed', meta: 'Barangay 12 route', points: '+740 pts', time: 'Jun 16' },
  { title: 'Daily eco check-in', meta: 'Challenge streak', points: '+25 pts', time: 'Jun 15' },
]

export const quickActions = [
  { label: 'Scan QR', path: '/scanner', helper: 'Log recycling' },
  { label: 'Book Pickup', path: '/pickup', helper: 'Doorstep collection' },
  { label: 'Redeem', path: '/rewards', helper: 'Grocery rewards' },
  { label: 'Impact', path: '/dashboard', helper: 'Track footprint' },
]

export const rewardCategories = ['All', 'Groceries', 'School', 'Bills', 'Mobile Load']

export const rewards = [
  { name: '5 kg Rice Pack', category: 'Groceries', points: '2,800', partner: 'FreshMart', tag: 'Popular' },
  { name: 'Grocery Voucher', category: 'Groceries', points: '1,500', partner: 'Green Basket', tag: 'Instant' },
  { name: 'School Supplies Kit', category: 'School', points: '2,200', partner: 'LearnWell', tag: 'Family' },
  { name: 'Mobile Load Credit', category: 'Mobile Load', points: '650', partner: 'TelcoPay', tag: 'Digital' },
  { name: 'Utility Bill Credit', category: 'Bills', points: '3,400', partner: 'PayLight', tag: 'Monthly' },
]

export const nearbyCenters = [
  { name: 'GreenLoop Recycling Hub', distance: '0.8 km', status: 'Open until 8 PM', materials: 'Plastic, cans, paper' },
  { name: 'EcoBay Collection Point', distance: '1.6 km', status: 'Busy now', materials: 'Glass, e-waste, cartons' },
  { name: 'Barangay MRF Station', distance: '2.1 km', status: 'Pickup available', materials: 'Mixed recyclables' },
]

export const transactions = [
  { material: 'PET Plastic', weight: '8.4 kg', rate: '40 pts/kg', points: '+336', date: 'Jun 18' },
  { material: 'Aluminum Cans', weight: '3.2 kg', rate: '65 pts/kg', points: '+208', date: 'Jun 17' },
  { material: 'Paper Bundle', weight: '12 kg', rate: '18 pts/kg', points: '+216', date: 'Jun 16' },
]

export const pickupSteps = [
  { label: 'Requested', status: 'Done', detail: 'Jun 18, 8:12 AM' },
  { label: 'Collector assigned', status: 'Done', detail: 'Maria Santos' },
  { label: 'On the way', status: 'Active', detail: 'Arriving 2:30 PM' },
  { label: 'Weigh and credit', status: 'Next', detail: 'Points after pickup' },
]

export const leaderboard = [
  { rank: 1, name: 'Mika Reyes', points: '28,450', badge: 'Eco Champion' },
  { rank: 2, name: 'Juan Cruz', points: '24,980', badge: 'Plastic Saver' },
  { rank: 3, name: 'You', points: '12,840', badge: 'Rising Recycler' },
  { rank: 4, name: 'Lina Gomez', points: '11,730', badge: 'Compost Hero' },
]

export const achievements = [
  { title: '100 kg Milestone', progress: 82, reward: '+500 bonus points' },
  { title: '7-Day Check-in', progress: 100, reward: 'Unlocked grocery coupon' },
  { title: 'Monthly Plastic Challenge', progress: 64, reward: 'Tree badge' },
]

export const notifications = [
  { title: 'Pickup update', message: 'Your collector is on the way.', type: 'Logistics' },
  { title: 'Reward promo', message: 'FreshMart vouchers are 10% off today.', type: 'Rewards' },
  { title: 'Challenge reminder', message: 'Recycle 2 kg more to finish June challenge.', type: 'Challenge' },
]

export const partners = [
  { name: 'FreshMart Grocery', type: 'Groceries', perk: 'Rice packs and vouchers' },
  { name: 'PayLight Utilities', type: 'Bills', perk: 'Bill credits' },
  { name: 'LearnWell Supplies', type: 'School', perk: 'Student kits' },
]

export const tips = [
  { title: 'Rinse containers first', readTime: '3 min read' },
  { title: 'Separate caps from bottles', readTime: '2 min read' },
  { title: 'How points are computed by weight', readTime: '4 min read' },
]
