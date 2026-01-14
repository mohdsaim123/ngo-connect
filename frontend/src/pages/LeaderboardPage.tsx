import { useState } from "react";
import { Trophy, Medal, Award, Filter, MapPin, Target } from "lucide-react";
import { Link } from "react-router-dom";

/* FIX: Inline mock data (same shape your code already uses) */
const categories = ["All", "Environment", "Education", "Food"];

const mockNGOs = [
  {
    id: 1,
    name: "Green Earth Foundation",
    logo: "🌱",
    category: "Environment",
    location: "Delhi",
    impactScore: 92,
    volunteers: 1240,
  },
  {
    id: 2,
    name: "Food For All",
    logo: "🍲",
    category: "Food",
    location: "Mumbai",
    impactScore: 85,
    volunteers: 980,
  },
  {
    id: 3,
    name: "Teach Tomorrow",
    logo: "📚",
    category: "Education",
    location: "Bangalore",
    impactScore: 78,
    volunteers: 640,
  },
];

export function LeaderboardPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedLocation, setSelectedLocation] = useState("All");

  const sortedNGOs = [...mockNGOs].sort(
    (a, b) => b.impactScore - a.impactScore
  );

  const filteredNGOs = sortedNGOs.filter((ngo) => {
    const categoryMatch =
      selectedCategory === "All" || ngo.category === selectedCategory;
    const locationMatch =
      selectedLocation === "All" || ngo.location === selectedLocation;
    return categoryMatch && locationMatch;
  });

  const locations = [
    "All",
    ...Array.from(new Set(mockNGOs.map((ngo) => ngo.location))),
  ];

  const getRankIcon = (index: number) => {
    if (index === 0)
      return <Trophy className="w-8 h-8 text-yellow-500" fill="#EAB308" />;
    if (index === 1)
      return <Medal className="w-8 h-8 text-gray-400" fill="#9CA3AF" />;
    if (index === 2)
      return <Award className="w-8 h-8 text-orange-600" fill="#EA580C" />;
    return (
      <div className="w-8 h-8 flex items-center justify-center text-gray-400 font-semibold">
        #{index + 1}
      </div>
    );
  };

  const getRankBadge = (index: number) => {
    if (index === 0)
      return "bg-gradient-to-r from-yellow-400 to-yellow-600 text-white";
    if (index === 1)
      return "bg-gradient-to-r from-gray-300 to-gray-500 text-white";
    if (index === 2)
      return "bg-gradient-to-r from-orange-400 to-orange-600 text-white";
    return "bg-white border-2 border-gray-200";
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl mb-2 text-gray-900">NGO Leaderboard</h1>
          <p className="text-gray-600">
            Top-performing organizations ranked by impact score
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-5 h-5 text-gray-600" />
            <span className="text-gray-900">Filter by</span>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-600 mb-2">
                Category
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none"
              >
                {categories.map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-2">
                Location
              </label>
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none"
              >
                {locations.map((location) => (
                  <option key={location}>{location}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Top 3 */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {filteredNGOs.slice(0, 3).map((ngo, index) => (
            <Link
              key={ngo.id}
              to={`/ngo/${ngo.id}`}
              className={`${getRankBadge(
                index
              )} rounded-2xl p-6 shadow-lg`}
            >
              <div className="flex justify-between items-start mb-4">
                <div className="text-5xl">{ngo.logo}</div>
                {getRankIcon(index)}
              </div>

              <h3 className="text-lg mb-2">{ngo.name}</h3>
              <div className="text-3xl mb-1">{ngo.impactScore}</div>
              <div className="text-sm">Impact Score</div>
            </Link>
          ))}
        </div>

        {/* Full Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full">
            <tbody>
              {filteredNGOs.map((ngo, index) => (
                <tr key={ngo.id} className="border-b border-gray-100">
                  <td className="px-6 py-4">#{index + 1}</td>
                  <td className="px-6 py-4">{ngo.name}</td>
                  <td className="px-6 py-4">{ngo.category}</td>
                  <td className="px-6 py-4">{ngo.location}</td>
                  <td className="px-6 py-4">{ngo.impactScore}</td>
                  <td className="px-6 py-4">
                    {ngo.volunteers.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
