import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const Contact = () => {
  const [formData, setFormData] = useState({
    message: "",
  });

  const user = localStorage.getItem("user");
  const parsedUser = JSON.parse(user);

  const token = localStorage.getItem("token");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:8080/api/conflict/postMessage",
        {
          fullName: parsedUser.fullName,
          email: parsedUser.email,
          role: parsedUser.role,
          message: formData.message,
        },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("Feedback submitted:", response.data);
      toast.success("Thank you for your feedback!");

      // Reset form
      setFormData({ message: "" });
    } catch (error) {
      console.error("Error:", error.response?.data || error.message);
      toast.error("Failed to send feedback.");
    }
  };

  return (
    <div className="container mx-auto max-w-md p-6 bg-white shadow-md rounded mt-10">
      <h2 className="text-xl font-bold mb-4 text-center">
        Send Feedback to Admin
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-1">
            Your Name
          </label>
          <input
            type="text"
            name="name"
            id="name"
            value={parsedUser.fullName}
            disabled
            className="form-control w-full py-2 px-3 border border-gray-300 rounded text-sm bg-gray-100"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-1">
            Your Email
          </label>
          <input
            type="email"
            name="email"
            id="email"
            value={parsedUser.email}
            disabled
            className="form-control w-full py-2 px-3 border border-gray-300 rounded text-sm bg-gray-100"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-1">
            Your Role
          </label>
          <input
            type="email"
            name="email"
            id="email"
            value={parsedUser.role}
            disabled
            className="form-control w-full py-2 px-3 border border-gray-300 rounded text-sm bg-gray-100"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium mb-1">
            Your Message
          </label>
          <textarea
            name="message"
            id="message"
            required
            rows="5"
            value={formData.message}
            onChange={handleChange}
            className="form-control w-full py-2 px-3 border border-gray-300 rounded text-sm"
            placeholder="Type your message"
          ></textarea>
        </div>

        <button
          type="submit"
          className="btn btn-primary w-full py-2 text-sm font-semibold"
        >
          Send Feedback
        </button>
      </form>
    </div>
  );
};

export default Contact;
