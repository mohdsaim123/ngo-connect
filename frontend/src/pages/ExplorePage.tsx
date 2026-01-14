import { Heart, MessageCircle, Users, BadgeCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { api } from "../services/api";  



/* FIX 1: Inline mock data (same structure you were using) */
const mockPosts = [
  {
    id: 1,
    ngoId: "green-earth",
    ngoName: "Green Earth Foundation",
    ngoLogo: "🌱",
    verified: true,
    timestamp: "2 hours ago",
    content:
      "We planted 500 trees today with the help of amazing volunteers.",
    image:
      "https://images.unsplash.com/photo-1501004318641-b39e6451bec6",
    likes: 124,
    comments: 18,
    volunteers: 42,
  },
];

export function ExplorePage() {
  
  const [posts, setPosts] = useState<any[]>([]);

useEffect(() => {
  api
    .get("/ngos")
    .then((res) => {
      const formatted = res.data.map((ngo: any) => ({
        id: ngo._id,
        ngoId: ngo._id,
        ngoName: ngo.name,
        ngoLogo: "🏢",
        verified: ngo.verified,
        timestamp: "Just now",
        content: ngo.description,
        image: ngo.banner,
        likes: 0,
        comments: 0,
        volunteers: ngo.volunteers || 0,
      }));

      setPosts(formatted);
    })
    .catch((err) => {
      console.error("Failed to fetch NGOs:", err);
    });
}, []);


  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl mb-2 text-gray-900">
            Explore NGO Posts
          </h1>
          <p className="text-gray-600">
            Stay updated with the latest activities from verified organizations
          </p>
        </div>

        {/* Posts Feed */}
        <div className="space-y-6">
          {posts.map((post) => (

            <article
              key={post.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-shadow"
            >

              {/* Post Header */}
              <div className="p-6 pb-4">
                <div className="flex items-start justify-between">
                  <Link
                    to={`/ngo/${post.ngoId}`}
                    className="flex items-center gap-3 group"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-blue-100 rounded-full flex items-center justify-center text-2xl">
                      {post.ngoLogo}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="group-hover:text-green-600 transition-colors">
                          {post.ngoName}
                        </span>
                        {post.verified && (
                          <BadgeCheck className="w-5 h-5 text-blue-500 fill-blue-100" />
                        )}
                      </div>
                      <span className="text-sm text-gray-500">
                        {post.timestamp}
                      </span>
                    </div>
                  </Link>
                </div>
              </div>

              {/* Post Content */}
              <div className="px-6 pb-4">
                <p className="text-gray-700 leading-relaxed">
                  {post.content}
                </p>
              </div>

              {/* Post Image */}
              {post.image && (
                <div className="relative aspect-video bg-gray-100">
                  <img
                    src={post.image}
                    alt={post.ngoName}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              {/* Post Actions */}
              <div className="p-6 pt-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-6">

                    <button className="flex items-center gap-2 text-gray-600 hover:text-red-600 transition-colors group">
                      <Heart className="w-5 h-5 group-hover:fill-red-600" />
                      <span className="text-sm">{post.likes}</span>
                    </button>

                    <button className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors">
                      <MessageCircle className="w-5 h-5" />
                      <span className="text-sm">{post.comments}</span>
                    </button>

                    <div className="flex items-center gap-2 text-gray-600">
                      <Users className="w-5 h-5" />
                      <span className="text-sm">
                        {post.volunteers} volunteers
                      </span>
                    </div>
                  </div>

                  <Link
                    to="/volunteer"
                    className="px-4 py-2 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg hover:opacity-90 transition-opacity text-sm"
                  >
                    Join Activity
                  </Link>
                </div>
              </div>

            </article>
          ))}
        </div>

      </div>
    </div>
  );
}
