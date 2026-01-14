import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Users, Target, TrendingUp } from "lucide-react";

export function HomePage() {
  const stats = [
    { label: "NGOs Registered", value: "1,250+", icon: CheckCircle2 },
    { label: "Volunteers Active", value: "12,500+", icon: Users },
    { label: "Tasks Completed", value: "48,000+", icon: Target },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50/50 to-white">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm">
              <TrendingUp className="w-4 h-4" />
              <span>Trusted by 1000+ Organizations</span>
            </div>

            <h1 className="text-5xl sm:text-6xl leading-tight">
              <span className="block text-gray-900">Verified Impact.</span>
              <span className="block bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                Real Change.
              </span>
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed">
              Connect with verified NGOs, track your volunteer impact, and be part of meaningful change in communities around the world.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/explore"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-green-200"
              >
                <span>Explore NGOs</span>
                <ArrowRight className="w-5 h-5" />
              </Link>

              <Link
                to="/volunteer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-gray-700 rounded-xl border-2 border-gray-200 hover:border-green-600 transition-colors"
              >
                <span>Become a Volunteer</span>
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1761666507437-9fb5a6ef7b0a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                alt="Volunteers helping community"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>

            {/* Floating Stats Card */}
            <div className="absolute -bottom-6 left-6 right-6 bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl mb-1">🌍</div>
                  <div className="text-sm text-gray-600">Global</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl mb-1">✅</div>
                  <div className="text-sm text-gray-600">Verified</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl mb-1">📊</div>
                  <div className="text-sm text-gray-600">Transparent</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 border border-gray-100 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <stat.icon className="w-10 h-10 text-green-600" />
                <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-blue-100 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-green-700" />
                </div>
              </div>
              <div className="text-4xl mb-2 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl mb-4 text-gray-900">
            Why Choose NGO Connect?
          </h2>
          <p className="text-xl text-gray-600">
            Transparency, engagement, and impact tracking at your fingertips
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: "✅",
              title: "Verified NGOs",
              description: "All organizations are thoroughly verified to ensure credibility and trust",
            },
            {
              icon: "📊",
              title: "Impact Tracking",
              description: "Monitor your volunteer hours and see the real-world impact of your contributions",
            },
            {
              icon: "🤝",
              title: "Easy Engagement",
              description: "Find opportunities that match your skills and passions in just a few clicks",
            },
          ].map((feature, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-white to-green-50/30 rounded-2xl p-8 border border-gray-100 hover:border-green-200 transition-colors"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl mb-3 text-gray-900">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-3xl p-12 text-center text-white shadow-2xl">
          <h2 className="text-4xl mb-4">Ready to Make a Difference?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of volunteers creating positive change worldwide
          </p>
          <Link
            to="/volunteer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-green-700 rounded-xl hover:bg-gray-50 transition-colors"
          >
            <span>Start Volunteering Today</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
