import { useState } from "react";
import { Flag, AlertTriangle, CheckCircle2, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

/* FIX: inline required mock data */
const mockNGOs = [
  { id: 1, name: "Green Earth Foundation", logo: "🌱" },
  { id: 2, name: "Helping Hands", logo: "🤝" },
  { id: 3, name: "EduCare Society", logo: "📚" },
];

const complaintCategories = [
  "Misuse of Funds",
  "Lack of Transparency",
  "Fake Activities",
  "Volunteer Mismanagement",
  "Other",
];

export function ReportPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    ngoId: "",
    category: "",
    description: "",
    anonymous: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);

    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({
        ngoId: "",
        category: "",
        description: "",
        anonymous: false,
      });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value, type } = e.target;
    setFormData({
      ...formData,
      [name]:
        type === "checkbox"
          ? (e.target as HTMLInputElement).checked
          : value,
    });
  };

  if (formSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-12 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-12 h-12 text-green-600" />
          </div>
          <h2 className="text-3xl mb-4 text-gray-900">
            Report Submitted
          </h2>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Thank you for bringing this to our attention. Our team will review your report and take appropriate action.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-xl hover:opacity-90 transition-opacity"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Flag className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl mb-4 text-gray-900">
            Report a Concern
          </h1>
          <p className="text-xl text-gray-600">
            Help us maintain transparency and trust
          </p>
        </div>

        {/* Alert */}
        <div className="bg-orange-50 border border-orange-200 rounded-2xl p-6 mb-8">
          <div className="flex gap-3">
            <AlertTriangle className="w-6 h-6 text-orange-600 mt-1" />
            <div>
              <h3 className="text-orange-900 mb-2">
                Important Notice
              </h3>
              <p className="text-orange-800 text-sm leading-relaxed">
                Please ensure your report is factual and based on genuine concerns.
              </p>
            </div>
          </div>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 md:p-12"
        >
          <div className="space-y-6">
            <div>
              <label className="block text-gray-700 mb-2">
                Select NGO *
              </label>
              <select
                name="ngoId"
                required
                value={formData.ngoId}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-200"
              >
                <option value="">Choose an organization</option>
                {mockNGOs.map((ngo) => (
                  <option key={ngo.id} value={ngo.id}>
                    {ngo.logo} {ngo.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">
                Concern Category *
              </label>
              <select
                name="category"
                required
                value={formData.category}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-200"
              >
                <option value="">Select a category</option>
                {complaintCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">
                Description *
              </label>
              <textarea
                name="description"
                rows={6}
                required
                value={formData.description}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-200"
              />
            </div>

            <label className="flex gap-3 items-start">
              <input
                type="checkbox"
                name="anonymous"
                checked={formData.anonymous}
                onChange={handleChange}
              />
              <span className="text-gray-700">
                Submit anonymously
              </span>
            </label>

            <button
              type="submit"
              className="w-full py-4 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-xl"
            >
              Submit Report
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
