
import React, { useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase/config";
import Sakura from "../components/Sakura";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [statusType, setStatusType] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setStatus("");
    setStatusType("");

    try {
      await addDoc(collection(db, "contact_messages"), {
        name: formData.name.trim(),
        email: formData.email.trim(),
        message: formData.message.trim(),
        createdAt: serverTimestamp(),
      });

      setStatus("Thank you! Your message has been sent successfully.");
      setStatusType("success");

      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      console.error("Contact form error:", error);

      setStatus("Sorry, something went wrong. Please try again.");
      setStatusType("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="min-h-screen flex items-center justify-center px-5 py-16"
    >
      <div
        className="w-full max-w-6xl bg-[#101c36]/70 backdrop-blur-md
        border border-white/10 hover:border-[#EBB2D6]/50
        transition-all duration-300 rounded-[40px]
        px-8 md:px-16 py-12 shadow-xl"
      >
        {/* Title */}
        <h2
          className="font-playfait text-4xl md:text-5xl
          font-bold text-white mb-8"
        >
          Let's chat.
        </h2>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

          {/* LEFT - Sakura Area */}
          <div className="relative min-h-[400px]">
            <Sakura />
          </div>

          {/* RIGHT - Contact Form */}
          <div className="flex flex-col gap-7">

            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-7"
            >
              {/* Name */}
              <div>
                <label
                  htmlFor="contact-name"
                  className="block mb-3 font-medium text-white"
                >
                  Your Name
                </label>

                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  maxLength={100}
                  className="w-full h-13 border border-[#A8CEAD]
                  bg-white text-gray-900 px-4 outline-none
                  focus:border-fuchsia-600 transition"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="contact-email"
                  className="block mb-3 font-medium text-white"
                >
                  Your Email
                </label>

                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="example@email.com"
                  required
                  maxLength={254}
                  className="w-full h-13 border border-[#A8CEAD]
                  bg-white text-gray-900 px-4 outline-none
                  focus:border-fuchsia-600 transition"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="block mb-3 font-medium text-white"
                >
                  Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  required
                  maxLength={3000}
                  className="w-full border border-[#A8CEAD]
                  bg-white text-gray-900 p-4 outline-none
                  focus:border-fuchsia-600 resize-none transition"
                />
              </div>

              {/* Status Message */}
              {status && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`text-sm ${
                    statusType === "success"
                      ? "text-green-300"
                      : "text-red-300"
                  }`}
                >
                  {status}
                </p>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="self-start bg-black text-white
                px-7 py-4 rounded-xl tracking-wide
                hover:bg-fuchsia-900 transition duration-300
                disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Sending..." : "Send message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
