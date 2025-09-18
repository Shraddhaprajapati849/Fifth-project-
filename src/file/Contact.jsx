import React, { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      alert("Please fill all fields!");
      return;
    }

    // Yaha aap backend API connect kar sakte ho
    console.log("Form submitted:", form);

    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section className="min-h-screen bg-gray-50 py-16 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800">Contact Us</h1>
          <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
            Have questions about Vita Bio products or need support?  
            Reach out to us — we’d love to hear from you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Contact Info */}
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-gray-800">Our Office</h2>
              <p className="mt-2 text-gray-600">
                305, Arenja Corner, Plot No. 71, Sector 17, Vashi.
NAVI MUMBAI - 400 703. INDIA.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-800">Call Us</h2>
              <p className="mt-2 text-gray-600"> +91 22 2789 0000 </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-800">Email Us</h2>
              <p className="mt-2 text-gray-600">vitabio15@gmail.com / shri@vitabio.in</p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-800">Working Hours</h2>
              <p className="mt-2 text-gray-600">Mon - Sat: 9:00 AM – 6:00 PM</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    className="mt-1 w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="mt-1 w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows="4"
                    placeholder="Write your message..."
                    className="mt-1 w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition"
                >
                  Send Message
                </button>
              </form>
            ) : (
              <div className="text-center">
                <h2 className="text-lg font-semibold text-green-600">
                  🎉 Thank you for reaching out!
                </h2>
                <p className="text-gray-600 mt-2">
                  Our team will get back to you shortly.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
