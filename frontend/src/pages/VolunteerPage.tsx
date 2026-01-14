import { useState } from "react";
import {
  User,
  Mail,
  Calendar,
  MessageSquare,
  CheckCircle2,
  ArrowLeft,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function VolunteerPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    skills: "",
    availability: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);

    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({
        name: "",
        email: "",
        skills: "",
        availability: "",
        message: "",
      });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  if (formSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-50 to-white flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-12 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-12 h-12 text-green-600" />
          </div>
          <h2 className="text-3xl mb-4 text-gray-900">
            Application Submitted!
          </h2>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Thank you for your interest in volunteering. We'll review your
            application and get back to you soon.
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
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <User className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl mb-4 text-gray-900">
            Become a Volunteer
          </h1>
          <p className="text-xl text-gray-600">
            Join our community and make a difference
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 md:p-12"
        >
          <div className="space-y-6">
            {/* Name */}
            <div>
              <label className="flex items-center gap-2 text-gray-700 mb-2">
                <User className="w-5 h-5" />
                <span>Full Name *</span>
              </label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-200"
              />
            </div>

            {/* Email */}
            <div>
              <label className="flex items-center gap-2 text-gray-700 mb-2">
                <Mail className="w-5 h-5" />
                <span>Email Address *</span>
              </label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-200"
              />
            </div>

            {/* Skills */}
            <div>
              <label className="flex items-center gap-2 text-gray-700 mb-2">
                <CheckCircle2 className="w-5 h-5" />
                <span>Skills *</span>
              </label>
              <input
                type="text"
                name="skills"
                required
                value={formData.skills}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-200"
              />
            </div>

            {/* Availability */}
            <div>
              <label className="flex items-center gap-2 text-gray-700 mb-2">
                <Calendar className="w-5 h-5" />
                <span>Availability *</span>
              </label>
              <select
                name="availability"
                required
                value={formData.availability}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-200"
              >
                <option value="">Select</option>
                <option value="weekdays">Weekdays</option>
                <option value="weekends">Weekends</option>
                <option value="flexible">Flexible</option>
                <option value="full-time">Full Time</option>
                <option value="part-time">Part Time</option>
              </select>
            </div>

            {/* Message */}
            <div>
              <label className="flex items-center gap-2 text-gray-700 mb-2">
                <MessageSquare className="w-5 h-5" />
                <span>Message</span>
              </label>
              <textarea
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-200"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-xl"
            >
              Submit Application
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
