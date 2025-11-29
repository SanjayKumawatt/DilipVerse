import React, { useState } from 'react';
import { Send, Eraser, CheckCircle } from 'lucide-react';

const ContactSection = () => {
  // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    mobile: '',
    email: '',
    company: '',
    website: '',
    requirement: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  // Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Handle Form Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    // Yahan API call aayegi future mein
    console.log('Form Submitted:', formData);
    setIsSubmitted(true);
    
    // --- MAIN CHANGE: Clear form data immediately on submit ---
    setFormData({
      fullName: '',
      mobile: '',
      email: '',
      company: '',
      website: '',
      requirement: ''
    });
    
    // Reset submission status message after 3 seconds
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  // Clear Form Manually
  const handleClear = () => {
    setFormData({
      fullName: '',
      mobile: '',
      email: '',
      company: '',
      website: '',
      requirement: ''
    });
  };

  return (
    <section className="py-16 bg-blue-50/50 min-h-screen flex justify-center items-center">
      <div className="w-full max-w-3xl px-4">
        
        {/* Header Section */}
        <div className="bg-white rounded-t-xl border-t-8 border-blue-800 p-8 shadow-sm mb-6">
          <h2 className="text-3xl md:text-4xl font-extrabold text-blue-900 mb-2">
            Get in touch with us
          </h2>
          <p className="text-gray-600 mb-4">
            Fill out the form below and our team will get back to you within 24 hours.
          </p>
          <p className="text-red-500 text-sm font-medium">
            * Indicates required question
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          <InputCard 
            label="What is your full name?" 
            name="fullName" 
            value={formData.fullName} 
            onChange={handleChange} 
            placeholder="Your answer" 
            required 
          />

          <InputCard 
            label="What is your mobile number? (With country code)" 
            name="mobile" 
            type="tel"
            value={formData.mobile} 
            onChange={handleChange} 
            placeholder="Your answer" 
            required 
          />

          <InputCard 
            label="What is your E-mail address?" 
            name="email" 
            type="email"
            value={formData.email} 
            onChange={handleChange} 
            placeholder="Your answer" 
            required 
          />

          <InputCard 
            label="What is your company name?" 
            name="company" 
            value={formData.company} 
            onChange={handleChange} 
            placeholder="Your answer" 
          />

          <InputCard 
            label="Please mention your website" 
            name="website" 
            type="url"
            value={formData.website} 
            onChange={handleChange} 
            placeholder="Your answer" 
          />

          {/* Text Area Card */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300">
            <label className="block text-base font-medium text-gray-800 mb-4">
              Please mention your requirement <span className="text-red-500">*</span>
            </label>
            <textarea
              name="requirement"
              value={formData.requirement}
              onChange={handleChange}
              rows="4"
              className="w-full border-b border-gray-300 focus:border-blue-600 outline-none transition-colors py-2 text-gray-700 placeholder-gray-400 resize-none bg-transparent"
              placeholder="Your answer"
              required
            ></textarea>
          </div>

          {/* Buttons Section */}
          <div className="flex items-center justify-between mt-8 pt-4">
            <button
              type="submit"
              className="flex items-center gap-2 bg-blue-900 text-white px-8 py-3 rounded-md font-bold hover:bg-orange-500 transition-colors duration-300 shadow-lg"
            >
              {isSubmitted ? (
                <>Submitted <CheckCircle className="h-5 w-5" /></>
              ) : (
                <>Submit <Send className="h-5 w-5" /></>
              )}
            </button>

            <button
              type="button"
              onClick={handleClear}
              className="flex items-center gap-2 text-blue-900 font-semibold hover:text-red-500 transition-colors text-sm md:text-base"
            >
              <Eraser className="h-4 w-4" />
              Clear form
            </button>
          </div>

        </form>
      </div>
    </section>
  );
};

// --- Helper Component for Inputs (Internal) ---
const InputCard = ({ label, name, type = "text", value, onChange, placeholder, required = false }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300">
      <label className="block text-base font-medium text-gray-800 mb-4">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        className="w-full border-b border-gray-300 focus:border-blue-600 outline-none transition-colors py-2 text-gray-700 placeholder-gray-400 bg-transparent"
        placeholder={placeholder}
        required={required}
      />
    </div>
  );
};

export default ContactSection;