"use client";

import { useState, useEffect } from "react";
import {
  Menu,
  X,
  Battery,
  Feather,
  Smartphone,
  FoldHorizontal,
  Shield,
  AlertTriangle,
  Zap,
  Power,
  Play,
  Square,
  Lock,
  CheckCircle,
  Wrench,
  Eye,
  Lightbulb,
  ChevronDown,
  ChevronUp,
  Mail,
  Phone,
  QrCode,
} from "lucide-react";
import Note from "@/components/Note";

const ElectricBikeManual = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  // Navigation items
  const navItems = [
    { id: "home", label: "Home", href: "#home" },
    { id: "features", label: "Features", href: "#features" },
    { id: "safety", label: "Safety", href: "#safety" },
    { id: "usage", label: "Usage", href: "#usage" },
    { id: "maintenance", label: "Maintenance", href: "#maintenance" },
    { id: "faq", label: "FAQ", href: "#faq" },
    { id: "contact", label: "Contact", href: "#contact" },
  ];

  // Smooth scroll to section
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  // Update active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map((item) => item.id);
      const scrollPosition = window.scrollY + 100;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // FAQ data
  const faqData = [
    {
      question: "How long does it take to charge?",
      answer:
        "A full charge typically takes 4-6 hours. We recommend using the original charger and ensuring good ventilation during charging.",
    },
    {
      question: "Is the electric bike waterproof?",
      answer:
        "Our electric bike has IPX4 waterproof rating, which can handle light rain, but we don't recommend riding in heavy rain or submerging the vehicle in water.",
    },
    {
      question: "What is the battery lifespan?",
      answer:
        "Under normal use, the battery can last 2-3 years or 500-800 charge cycles. Regular maintenance and proper charging can extend battery life.",
    },
    {
      question: "What is the maximum load capacity?",
      answer:
        "The recommended maximum load is 120kg, including the rider and carried items. Exceeding this limit may affect performance and safety.",
    },
    {
      question: "Can I ride in the rain?",
      answer:
        "Light rain is acceptable, but we recommend reducing speed and staying alert. Avoid riding in heavy rain, thunderstorms, or flooded roads.",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header Navigation */}
      <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-gray-200 z-50">
        <div className="container-max section-padding">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">BOSHC</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-sm font-medium transition-colors duration-200 hover:text-primary-600 ${
                    activeSection === item.id
                      ? "text-primary-600"
                      : "text-gray-600"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <nav className="section-padding py-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`block w-full text-left py-2 text-base font-medium transition-colors duration-200 hover:text-primary-600 ${
                    activeSection === item.id
                      ? "text-primary-600"
                      : "text-gray-600"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="pt-16 min-h-screen flex items-center bg-gradient-to-br from-primary-50 to-white"
      >
        <div className="container-max section-padding py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                Safe, Eco-Friendly
                <span className="block text-primary-600">Ride Freely</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                BOSHC electric bike provides you with the safest and most
                eco-friendly riding experience. This user manual will help you
                understand product features, safety guidelines, usage
                instructions, and maintenance.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => scrollToSection("features")}
                  className="btn-primary px-8 py-3 text-lg"
                >
                  Learn More
                </button>
                <button
                  onClick={() => scrollToSection("safety")}
                  className="btn-secondary px-8 py-3 text-lg"
                >
                  Safety Guide
                </button>
              </div>
            </div>
            <div className="relative animate-fade-in">
              <div className="relative w-full h-auto max-w-lg mx-auto lg:max-w-none">
                <img
                  src="/helo.png"
                  alt="BOSHC Electric Bike"
                  className="hero-image rounded-2xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="container-max section-padding">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Product Features
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              BOSHC electric bike combines advanced technology with
              human-centered design to deliver an exceptional riding experience
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Battery,
                title: "Long-lasting Battery",
                description:
                  "High-capacity lithium battery with up to 80km range, perfect for daily commuting",
              },
              {
                icon: Feather,
                title: "Lightweight Frame",
                description:
                  "Aerospace-grade aluminum alloy construction, weighing only 18kg for easy handling",
              },
              {
                icon: Smartphone,
                title: "Smart Display",
                description:
                  "LED digital display showing real-time speed, battery level, distance, and more",
              },
              {
                icon: FoldHorizontal,
                title: "Foldable Design",
                description:
                  "3-second quick fold, saves 50% storage space, perfect for urban living",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="text-center group hover:transform hover:scale-105 transition-all duration-300"
              >
                <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary-200 transition-colors duration-300">
                  <feature.icon className="w-8 h-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Guide Section */}
      <section id="safety" className="py-20 bg-gray-50">
        <div className="container-max section-padding">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Safety Guidelines
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Safe riding is our top priority. Please follow these safety
              guidelines
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: "Wear a Helmet",
                description:
                  "Always wear a safety-standard helmet while riding to protect your head",
                color: "bg-green-100 text-green-600",
              },
              {
                icon: Battery,
                title: "Check Battery",
                description:
                  "Ensure sufficient battery charge before departure to avoid running out of power",
                color: "bg-blue-100 text-blue-600",
              },
              {
                icon: AlertTriangle,
                title: "Avoid High Speed in Rain",
                description:
                  "Wet roads are slippery, reduce speed and maintain safe distance",
                color: "bg-yellow-100 text-yellow-600",
              },
              {
                icon: Eye,
                title: "Stay Alert",
                description:
                  "Always be aware of surrounding traffic conditions and follow traffic rules",
                color: "bg-purple-100 text-purple-600",
              },
              {
                icon: Lightbulb,
                title: "Check Lights",
                description:
                  "Ensure front and rear lights are working properly for night riding safety",
                color: "bg-orange-100 text-orange-600",
              },
              {
                icon: Wrench,
                title: "Regular Inspection",
                description:
                  "Regularly check brakes, tires, and other important components to ensure good condition",
                color: "bg-red-100 text-red-600",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow duration-300"
              >
                <div
                  className={`w-12 h-12 ${item.color} rounded-xl flex items-center justify-center mb-4`}
                >
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Usage Guide Section */}
      <section id="usage" className="py-20 bg-white">
        <div className="container-max section-padding">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How to Use
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Simple four steps to easily get started with your BOSHC electric
              bike
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                icon: Power,
                title: "Power On",
                description:
                  "Press and hold the power button for 3 seconds to turn on, the display will show battery level and mode",
              },
              {
                step: "02",
                icon: Play,
                title: "Start",
                description:
                  "Select the appropriate riding mode, gently pedal to activate electric assistance",
              },
              {
                step: "03",
                icon: Zap,
                title: "Ride",
                description:
                  "Maintain balance, control speed through pedaling, enjoy a smooth riding experience",
              },
              {
                step: "04",
                icon: Lock,
                title: "Park & Lock",
                description:
                  "Turn off power after parking, use bike lock to ensure vehicle security",
              },
            ].map((step, index) => (
              <div key={index} className="relative">
                <div className="text-center">
                  <div className="relative mb-6">
                    <div className="w-20 h-20 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <step.icon className="w-10 h-10 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-gray-900 text-white rounded-full flex items-center justify-center text-sm font-bold">
                      {step.step}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
                {index < 3 && (
                  <div className="hidden lg:block absolute top-10 left-full w-full h-0.5 bg-gray-200 -translate-y-1/2" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Maintenance Section */}
      <section id="maintenance" className="py-20 bg-gray-50">
        <div className="container-max section-padding">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Maintenance
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Regular maintenance extends your bike's lifespan and ensures the
              best riding experience
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-8">
                Daily Inspection Items
              </h3>
              <div className="space-y-6">
                {[
                  {
                    item: "Tires",
                    description:
                      "Check tire pressure is appropriate and tire tread is not worn",
                  },
                  {
                    item: "Battery",
                    description:
                      "Ensure battery connection is secure and charging port is clean",
                  },
                  {
                    item: "Brakes",
                    description:
                      "Test brake sensitivity and check brake cable tension",
                  },
                  {
                    item: "Lights",
                    description:
                      "Ensure front and rear lights, turn signals are working properly",
                  },
                  {
                    item: "Chain",
                    description: "Keep chain clean and properly lubricated",
                  },
                ].map((maintenance, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900">
                        {maintenance.item}
                      </h4>
                      <p className="text-gray-600 mt-1">
                        {maintenance.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                Maintenance Schedule
              </h3>
              <div className="space-y-4">
                <div className="border-l-4 border-green-500 pl-4">
                  <h4 className="font-semibold text-gray-900">Weekly Check</h4>
                  <p className="text-gray-600">
                    Battery level, tire condition, light functions
                  </p>
                </div>
                <div className="border-l-4 border-blue-500 pl-4">
                  <h4 className="font-semibold text-gray-900">Monthly Check</h4>
                  <p className="text-gray-600">
                    Brake system, chain lubrication, bolt tightening
                  </p>
                </div>
                <div className="border-l-4 border-orange-500 pl-4">
                  <h4 className="font-semibold text-gray-900">
                    Quarterly Check
                  </h4>
                  <p className="text-gray-600">
                    Professional service center comprehensive inspection and
                    deep cleaning
                  </p>
                </div>
              </div>

              <Note title="Reminder">
                If you notice any abnormal conditions, please stop using
                immediately and contact customer service.
              </Note>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-white">
        <div className="container-max section-padding">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Answers to your questions about BOSHC electric bikes
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            {faqData.map((faq, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-lg mb-4 overflow-hidden"
              >
                <button
                  className="w-full px-6 py-4 text-left bg-white hover:bg-gray-50 flex items-center justify-between transition-colors duration-200"
                  onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                >
                  <span className="font-semibold text-gray-900">
                    {faq.question}
                  </span>
                  {openFAQ === index ? (
                    <ChevronUp className="w-5 h-5 text-gray-500" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-500" />
                  )}
                </button>
                {openFAQ === index && (
                  <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                    <p className="text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-900 text-white">
        <div className="container-max section-padding">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Contact Us</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Need assistance? Our professional team is here to serve you
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="bg-gray-800 rounded-2xl p-8">
              <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Email</h3>
              <p className="text-gray-300 mb-4">support@BOSHC-ebike.com</p>
              <p className="text-sm text-gray-400">Response within 24 hours</p>
            </div>

            <div className="bg-gray-800 rounded-2xl p-8">
              <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Phone className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Customer Service</h3>
              <p className="text-gray-300 mb-4">0800-123-456</p>
              <p className="text-sm text-gray-400">
                Monday to Friday 9:00-18:00
              </p>
            </div>

            <div className="bg-gray-800 rounded-2xl p-8">
              <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <QrCode className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4">
                After-Sales Service
              </h3>
              <div className="w-24 h-24 bg-white rounded-lg mx-auto mb-4 flex items-center justify-center">
                <span className="text-xs text-gray-500">QR Code</span>
              </div>
              <p className="text-sm text-gray-400">
                Scan QR code for more services
              </p>
            </div>
          </div>

          <div className="text-center mt-16 pt-8 border-t border-gray-800">
            <p className="text-gray-400">
              © 2024 BOSHC Electric Bike. All rights reserved.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ElectricBikeManual;
