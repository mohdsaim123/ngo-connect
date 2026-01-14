import { useParams, Link } from "react-router-dom";
import {
  MapPin,
  BadgeCheck,
  Users,
  Calendar,
  Target,
  Mail,
  Flag,
} from "lucide-react";

/* FIX: Inline mockNGOs with required fields */
const mockNGOs = [
  {
    id: 1,
    name: "Green Earth Foundation",
    logo: "🌱",
    verified: true,
    category: "Environment",
    location: "Delhi",
    description:
      "Green Earth Foundation works towards environmental sustainability through tree plantation, awareness campaigns, and community-driven initiatives.",
    banner:
      "https://images.unsplash.com/photo-1501004318641-b39e6451bec6",
    impactScore: 92,
    volunteers: 1240,
    eventsCompleted: 48,
    tasksCompleted: 120,
  },
];

export function NGOProfilePage() {
  const { id } = useParams();
  const ngo = mockNGOs.find((n) => n.id === Number(id));

  if (!ngo) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl mb-2 text-gray-900">NGO Not Found</h2>
          <Link to="/explore" className="text-green-600 hover:underline">
            Back to Explore
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Banner */}
      <div className="relative h-64 bg-gradient-to-r from-green-600 to-blue-600">
        <img
          src={ngo.banner}
          alt={ngo.name}
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative">
        {/* Profile Header */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 mb-8">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="w-24 h-24 bg-white rounded-2xl shadow-lg flex items-center justify-center text-5xl border-4 border-white">
              {ngo.logo}
            </div>

            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <h1 className="text-3xl text-gray-900">{ngo.name}</h1>
                    {ngo.verified && (
                      <BadgeCheck className="w-7 h-7 text-blue-500 fill-blue-100" />
                    )}
                  </div>
                  <div className="flex items-center gap-4 text-gray-600">
                    <div className="flex items-center gap-1">
                      <Target className="w-4 h-4" />
                      <span className="text-sm">{ngo.category}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">{ngo.location}</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Link
                    to="/volunteer"
                    className="px-6 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-xl hover:opacity-90 transition-opacity shadow-lg"
                  >
                    Volunteer Now
                  </Link>
                  <button className="p-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors">
                    <Mail className="w-5 h-5" />
                  </button>
                  <Link
                    to="/report"
                    className="p-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors"
                  >
                    <Flag className="w-5 h-5" />
                  </Link>
                </div>
              </div>

              <p className="text-gray-600 leading-relaxed">
                {ngo.description}
              </p>
            </div>
          </div>
        </div>

        {/* Impact Metrics */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-3">
              <Target className="w-6 h-6 text-green-700" />
              <span className="text-sm text-gray-500">Score</span>
            </div>
            <div className="text-3xl mb-1 text-gray-900">
              {ngo.impactScore}
            </div>
            <div className="text-sm text-gray-600">Impact Score</div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-3">
              <Users className="w-6 h-6 text-blue-700" />
              <span className="text-sm text-gray-500">Active</span>
            </div>
            <div className="text-3xl mb-1 text-gray-900">
              {ngo.volunteers.toLocaleString()}
            </div>
            <div className="text-sm text-gray-600">Volunteers</div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-3">
              <Calendar className="w-6 h-6 text-purple-700" />
              <span className="text-sm text-gray-500">Hosted</span>
            </div>
            <div className="text-3xl mb-1 text-gray-900">
              {ngo.eventsCompleted}
            </div>
            <div className="text-sm text-gray-600">Events</div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-3">
              <Target className="w-6 h-6 text-orange-700" />
              <span className="text-sm text-gray-500">Done</span>
            </div>
            <div className="text-3xl mb-1 text-gray-900">
              {ngo.tasksCompleted}
            </div>
            <div className="text-sm text-gray-600">Tasks</div>
          </div>
        </div>
      </div>
    </div>
  );
}
