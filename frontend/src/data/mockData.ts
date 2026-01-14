// src/data/mockData.ts

export const mockNGOs = [
  {
    id: 1,
    name: "Green Earth Initiative",
    verified: true,
    category: "Environment",
    location: "Global",
    logo: "🌍",
    banner:
      "https://images.unsplash.com/photo-1708596082640-6395c6906752?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbnZpcm9ubWVudGFsJTIwY29uc2VydmF0aW9ufGVufDF8fHx8MTc2NzgxMDA3MXww&ixlib=rb-4.1.0&q=80&w=1080",
    description:
      "Working towards sustainable environmental solutions and climate action.",
    impactScore: 95,
    volunteers: 2500,
    eventsCompleted: 145,
    tasksCompleted: 3200,
  },
  {
    id: 2,
    name: "Education for All",
    verified: true,
    category: "Education",
    location: "India",
    logo: "📚",
    banner:
      "https://images.unsplash.com/photo-1569420626546-55b02c8376b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZHVjYXRpb24lMjBjaGlsZHJlbnxlbnwxfHx8fDE3Njc4NDcxOTZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    description:
      "Providing quality education and resources to underprivileged children.",
    impactScore: 92,
    volunteers: 1800,
    eventsCompleted: 98,
    tasksCompleted: 2100,
  },
  {
    id: 3,
    name: "Community Health Network",
    verified: true,
    category: "Healthcare",
    location: "USA",
    logo: "🏥",
    banner:
      "https://images.unsplash.com/photo-1706806595136-5afefb45da1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwY29tbXVuaXR5fGVufDF8fHx8MTc2Nzc3NzY3M3ww&ixlib=rb-4.1.0&q=80&w=1080",
    description:
      "Making healthcare accessible to underserved communities.",
    impactScore: 88,
    volunteers: 1200,
    eventsCompleted: 67,
    tasksCompleted: 1500,
  },
  {
    id: 4,
    name: "Youth Empowerment Foundation",
    verified: true,
    category: "Youth Development",
    location: "Kenya",
    logo: "🌟",
    banner:
      "https://images.unsplash.com/photo-1758599668178-d9716bbda9d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtd29yayUyMHZvbHVudGVlcnN8ZW58MXx8fHwxNzY3ODgyNTkxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    description:
      "Empowering young people through skill development and mentorship.",
    impactScore: 85,
    volunteers: 950,
    eventsCompleted: 54,
    tasksCompleted: 1100,
  },
  {
    id: 5,
    name: "Food Security Alliance",
    verified: true,
    category: "Food & Nutrition",
    location: "Brazil",
    logo: "🍎",
    banner:
      "https://images.unsplash.com/photo-1626117036246-49f0d6949186?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZ28lMjBzb2NpYWwlMjBpbXBhY3R8ZW58MXx8fHwxNzY3ODgyNTkxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    description:
      "Fighting hunger and ensuring food security for vulnerable populations.",
    impactScore: 82,
    volunteers: 750,
    eventsCompleted: 42,
    tasksCompleted: 890,
  },
];

export const mockPosts = [
  {
    id: 1,
    ngoId: 1,
    ngoName: "Green Earth Initiative",
    ngoLogo: "🌍",
    verified: true,
    content:
      "Successful tree plantation drive completed! 5,000 saplings planted across 3 locations. Thank you to all our amazing volunteers! 🌱",
    image:
      "https://images.unsplash.com/photo-1708596082640-6395c6906752?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbnZpcm9ubWVudGFsJTIwY29uc2VydmF0aW9ufGVufDF8fHx8MTc2NzgxMDA3MXww&ixlib=rb-4.1.0&q=80&w=1080",
    likes: 342,
    comments: 45,
    volunteers: 120,
    timestamp: "2 hours ago",
  },
  {
    id: 2,
    ngoId: 2,
    ngoName: "Education for All",
    ngoLogo: "📚",
    verified: true,
    content:
      "Our digital literacy program reached 500 students this month! Empowering the next generation with technology skills.",
    image:
      "https://images.unsplash.com/photo-1569420626546-55b02c8376b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZHVjYXRpb24lMjBjaGlsZHJlbnxlbnwxfHx8fDE3Njc4NDcxOTZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    likes: 278,
    comments: 32,
    volunteers: 85,
    timestamp: "5 hours ago",
  },
  {
    id: 3,
    ngoId: 3,
    ngoName: "Community Health Network",
    ngoLogo: "🏥",
    verified: true,
    content:
      "Free health checkup camp organized! 300+ community members benefited from comprehensive health screenings.",
    image:
      "https://images.unsplash.com/photo-1706806595136-5afefb45da1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwY29tbXVuaXR5fGVufDF8fHx8MTc2Nzc3NzY3M3ww&ixlib=rb-4.1.0&q=80&w=1080",
    likes: 195,
    comments: 28,
    volunteers: 45,
    timestamp: "1 day ago",
  },
  {
    id: 4,
    ngoId: 4,
    ngoName: "Youth Empowerment Foundation",
    ngoLogo: "🌟",
    verified: true,
    content:
      "Proud to announce 50 youth completed our leadership training program! Ready to make positive change in their communities.",
    image:
      "https://images.unsplash.com/photo-1758599668178-d9716bbda9d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtd29yayUyMHZvbHVudGVlcnN8ZW58MXx8fHwxNzY3ODgyNTkxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    likes: 224,
    comments: 19,
    volunteers: 62,
    timestamp: "2 days ago",
  },
  {
    id: 5,
    ngoId: 1,
    ngoName: "Green Earth Initiative",
    ngoLogo: "🌍",
    verified: true,
    content:
      "Join us for our beach cleanup drive this weekend! Let's make our coasts cleaner together. Register now!",
    image:
      "https://images.unsplash.com/photo-1626117036246-49f0d6949186?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZ28lMjBzb2NpYWwlMjBpbXBhY3R8ZW58MXx8fHwxNzY3ODgyNTkxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    likes: 412,
    comments: 67,
    volunteers: 156,
    timestamp: "3 days ago",
  },
];

export const categories = [
  "All",
  "Environment",
  "Education",
  "Healthcare",
  "Youth Development",
  "Food & Nutrition",
  "Animal Welfare",
  "Women Empowerment",
];

export const complaintCategories = [
  "Fraud or Scam",
  "Misinformation",
  "Inappropriate Content",
  "Volunteer Treatment",
  "Transparency Issues",
  "Other",
];
