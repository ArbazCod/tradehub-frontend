// src/pages/Support.jsx
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  MessageSquare, Mail, HelpCircle, BookOpen, Clock, Send, CheckCircle2, ArrowLeft, ChevronDown, AlertCircle
} from "lucide-react";

const Support = () => {
  const [activeFaq, setActiveFaq] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    document.title = "Support | TradeHub";
  }, []);

  const faqs = [
    {
      id: 1,
      question: "How do I start trading on TradeHub?",
      answer: "Create an account, complete your profile, and explore our dashboard. You can use virtual funds to practice trading, analyze stocks, and build your portfolio before investing real money."
    },
    {
      id: 2,
      question: "Is my financial data secure?",
      answer: "Absolutely. We use AES-256 encryption, secure APIs, and never store sensitive financial credentials. All data is encrypted both in transit and at rest."
    },
    {
      id: 3,
      question: "Can I export my portfolio data?",
      answer: "Yes! Go to Settings → Export Data to download your portfolio history, transaction records, and analytics in CSV or PDF format."
    },
    {
      id: 4,
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards, PayPal, and bank transfers for premium subscriptions. Enterprise plans can be invoiced."
    },
    {
      id: 5,
      question: "How do I reset my password?",
      answer: "Click 'Forgot Password' on the login page, enter your email, and follow the reset link sent to your inbox. Links expire after 1 hour."
    },
    {
      id: 6,
      question: "Is there a mobile app available?",
      answer: "Yes! TradeHub is available on iOS and Android. Download from the App Store or Google Play. The mobile app syncs seamlessly with the web platform."
    }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!formData.subject) {
      newErrors.subject = "Please select a topic";
    }
    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: "loading", message: "Sending your message..." });

    try {
      const formDataObj = new FormData();
      formDataObj.append("access_key", "52a0df4a-afc9-473b-8163-b9958456adad");
      formDataObj.append("name", formData.name);
      formDataObj.append("email", formData.email);
      formDataObj.append("subject", `TradeHub Support - ${formData.subject}`);
      formDataObj.append("message", formData.message);
      formDataObj.append("from_name", "TradeHub Support");

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formDataObj,
      });

      const result = await response.json();

      if (result.success) {
        setStatus({
          type: "success",
          message: "Message sent successfully! We'll get back to you within 24 hours.",
        });
        setFormData({ name: "", email: "", subject: "", message: "" });
        setErrors({});
        
        setTimeout(() => {
          setStatus({ type: "", message: "" });
        }, 5000);
      } else {
        throw new Error(result.message || "Submission failed");
      }
    } catch (error) {
      setStatus({
        type: "error",
        message: "Failed to send message. Please try again later.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-900 to-violet-950/30 border-b border-slate-800">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-violet-500/10 via-transparent to-transparent" />
        
        <div className="relative max-w-4xl mx-auto px-6 py-16 lg:py-20">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-8 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </Link>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <MessageSquare className="w-8 h-8 text-violet-400" />
              <h1 className="text-4xl lg:text-5xl font-bold text-white">
                Support Center
              </h1>
            </div>
            <p className="text-slate-400 text-lg max-w-2xl">
              Need help with TradeHub? We're here to assist you with any questions about your stock trading dashboard, portfolio, or account.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12 lg:py-16">
        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16"
        >
          {[
            { icon: <BookOpen className="w-5 h-5" />, title: "Documentation", desc: "API & guides" },
            { icon: <HelpCircle className="w-5 h-5" />, title: "FAQ", desc: "Common questions" },
            { icon: <Mail className="w-5 h-5" />, title: "Email Us", desc: "support@tradehub.com" },
            { icon: <Clock className="w-5 h-5" />, title: "Response Time", desc: "Within 24 hours" }
          ].map((item, index) => (
            <div
              key={index}
              className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 text-center hover:border-violet-500/50 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-violet-500/10 rounded-xl flex items-center justify-center text-violet-400 mx-auto mb-4">
                {item.icon}
              </div>
              <h3 className="text-white font-semibold mb-1">{item.title}</h3>
              <p className="text-slate-400 text-sm">{item.desc}</p>
            </div>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* FAQ Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-8">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <div
                  key={faq.id}
                  className="bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden"
                >
                  <button
                    onClick={() => setActiveFaq(activeFaq === faq.id ? null : faq.id)}
                    className="w-full flex items-center justify-between p-5 text-left hover:bg-slate-900/80 transition-colors"
                  >
                    <span className="text-white font-medium pr-4">{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 flex-shrink-0 transition-transform duration-300 ${
                        activeFaq === faq.id ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence>
                    {activeFaq === faq.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 text-slate-400 leading-relaxed">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Contact Form - NOW WITH REAL WEB3FORMS INTEGRATION */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-8">
              Send Us a Message
            </h2>
            
            <AnimatePresence mode="wait">
              {status.type === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-8 text-center"
                >
                  <CheckCircle2 className="w-16 h-16 text-emerald-400 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-white mb-2">Message Sent!</h3>
                  <p className="text-slate-300 mb-6">{status.message}</p>
                  <button
                    onClick={() => setStatus({ type: "", message: "" })}
                    className="text-emerald-400 hover:text-emerald-300 transition-colors"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  onSubmit={handleSubmit}
                  className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 lg:p-8 space-y-5"
                >
                  {/* Name Field */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="text-slate-300 text-sm font-medium">Your Name</label>
                      {errors.name && <span className="text-red-400 text-xs">{errors.name}</span>}
                    </div>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      className={`w-full bg-slate-800 border rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none transition-colors ${
                        errors.name ? "border-red-500 focus:border-red-400" : "border-slate-700 focus:border-violet-500"
                      }`}
                      placeholder="John Doe"
                    />
                  </div>

                  {/* Email Field */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="text-slate-300 text-sm font-medium">Email Address</label>
                      {errors.email && <span className="text-red-400 text-xs">{errors.email}</span>}
                    </div>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      className={`w-full bg-slate-800 border rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none transition-colors ${
                        errors.email ? "border-red-500 focus:border-red-400" : "border-slate-700 focus:border-violet-500"
                      }`}
                      placeholder="john@example.com"
                    />
                  </div>

                  {/* Subject Field */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="text-slate-300 text-sm font-medium">Subject</label>
                      {errors.subject && <span className="text-red-400 text-xs">{errors.subject}</span>}
                    </div>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      className={`w-full bg-slate-800 border rounded-xl px-4 py-3 text-white focus:outline-none transition-colors ${
                        errors.subject ? "border-red-500 focus:border-red-400" : "border-slate-700 focus:border-violet-500"
                      }`}
                    >
                      <option value="" className="bg-slate-800">Select a topic</option>
                      <option value="Account Issues" className="bg-slate-800">Account Issues</option>
                      <option value="Billing" className="bg-slate-800">Billing & Subscription</option>
                      <option value="Technical Support" className="bg-slate-800">Technical Support</option>
                      <option value="Feature Request" className="bg-slate-800">Feature Request</option>
                      <option value="Other" className="bg-slate-800">Other</option>
                    </select>
                  </div>

                  {/* Message Field */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="text-slate-300 text-sm font-medium">Message</label>
                      {errors.message && <span className="text-red-400 text-xs">{errors.message}</span>}
                    </div>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      rows={4}
                      className={`w-full bg-slate-800 border rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none transition-colors resize-none ${
                        errors.message ? "border-red-500 focus:border-red-400" : "border-slate-700 focus:border-violet-500"
                      }`}
                      placeholder="Describe your issue or question..."
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-violet-500 text-white px-6 py-3 rounded-xl font-medium hover:bg-violet-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                        />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </button>

                  {/* Error Message */}
                  {status.type === "error" && (
                    <div className="flex items-center gap-2 text-red-400 bg-red-500/10 border border-red-500/30 rounded-xl p-3">
                      <AlertCircle className="w-4 h-4" />
                      <span className="text-sm">{status.message}</span>
                    </div>
                  )}
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Support;