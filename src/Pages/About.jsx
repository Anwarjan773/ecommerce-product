// src/pages/About.jsx
import React, { useState } from "react";
import {
  Users,
  Target,
  Award,
  Shield,
  Truck,
  RefreshCw,
  Heart,
  Globe,
  Clock,
  TrendingUp,
  Star,
  CheckCircle,
  ChevronRight,
  MessageSquare,
  Package,
  CreditCard,
  MapPin,
  Phone,
  Mail,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  ArrowRight,
} from "lucide-react";

const About = () => {
  const [activeTab, setActiveTab] = useState("story");
  const [teamHover, setTeamHover] = useState(null);

  const teamMembers = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "CEO & Founder",
      bio: "Former retail executive with 15+ years of experience in e-commerce",
      image:
        "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop",
      social: { linkedin: "#", twitter: "#" },
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "CTO",
      bio: "Tech entrepreneur specializing in scalable e-commerce solutions",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
      social: { linkedin: "#", twitter: "#" },
    },
    {
      id: 3,
      name: "Emma Rodriguez",
      role: "Head of Design",
      bio: "Award-winning UX designer focused on creating seamless shopping experiences",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
      social: { linkedin: "#", twitter: "#" },
    },
    {
      id: 4,
      name: "David Park",
      role: "Operations Director",
      bio: "Supply chain expert ensuring smooth logistics and delivery",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
      social: { linkedin: "#", twitter: "#" },
    },
  ];

  const milestones = [
    {
      year: "2020",
      title: "Founded",
      description:
        "ShopNow was born with a vision to revolutionize online shopping",
    },
    {
      year: "2021",
      title: "First 10K Customers",
      description: "Reached milestone of serving 10,000 satisfied customers",
    },
    {
      year: "2022",
      title: "Mobile App Launch",
      description: "Released award-winning mobile shopping application",
    },
    {
      year: "2023",
      title: "Global Expansion",
      description: "Started shipping to 50+ countries worldwide",
    },
    {
      year: "2024",
      title: "AI Integration",
      description: "Implemented AI-powered recommendation engine",
    },
  ];

  const values = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Customer First",
      description:
        "Every decision is made with our customers' best interests in mind",
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Trust & Transparency",
      description: "We believe in honest pricing and clear communication",
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Continuous Innovation",
      description: "Constantly improving our platform and services",
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Sustainability",
      description: "Committed to eco-friendly practices and packaging",
    },
  ];

  const stats = [
    {
      number: "500K+",
      label: "Happy Customers",
      icon: <Users className="w-6 h-6" />,
    },
    {
      number: "50+",
      label: "Countries Served",
      icon: <Globe className="w-6 h-6" />,
    },
    {
      number: "98.5%",
      label: "Satisfaction Rate",
      icon: <Star className="w-6 h-6" />,
    },
    {
      number: "24/7",
      label: "Customer Support",
      icon: <Clock className="w-6 h-6" />,
    },
  ];

  const benefits = [
    {
      icon: <Truck className="w-10 h-10 text-blue-600" />,
      title: "Free & Fast Shipping",
      description: "Free delivery on all orders over $50 with 2-3 day delivery",
    },
    {
      icon: <RefreshCw className="w-10 h-10 text-green-600" />,
      title: "Easy Returns",
      description: "30-day return policy with no questions asked",
    },
    {
      icon: <Shield className="w-10 h-10 text-purple-600" />,
      title: "Secure Shopping",
      description: "Bank-level security for all transactions",
    },
    {
      icon: <Award className="w-10 h-10 text-yellow-600" />,
      title: "Quality Guarantee",
      description: "All products vetted for quality and authenticity",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 text-white py-20">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fadeIn">
              Our Story, Your Trust
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
              From a simple idea to becoming a trusted shopping destination for
              millions worldwide
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="px-8 py-3 bg-white text-blue-900 rounded-full font-semibold hover:bg-gray-100 transition transform hover:-translate-y-1">
                Shop Now
              </button>
              <button className="px-8 py-3 border-2 border-white text-white rounded-full font-semibold hover:bg-white/10 transition">
                Meet Our Team
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="relative -mt-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-xl p-6 text-center transform hover:-translate-y-2 transition-all duration-300"
            >
              <div className="flex justify-center mb-4 text-blue-600">
                {stat.icon}
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">
                {stat.number}
              </div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="border-b border-gray-200">
          <nav className="flex flex-wrap -mb-px">
            {[
              { id: "story", label: "Our Story", icon: <Users /> },
              { id: "mission", label: "Mission & Values", icon: <Target /> },
              { id: "team", label: "Our Team", icon: <Users /> },
              { id: "benefits", label: "Why Choose Us", icon: <Award /> },
              { id: "contact", label: "Contact", icon: <MessageSquare /> },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center px-6 py-4 font-medium text-sm md:text-base border-b-2 transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Tab Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Our Story Tab */}
        {activeTab === "story" && (
          <div className="space-y-16 animate-fadeIn">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Our Journey
                </h2>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Founded in 2020, ShopNow began as a simple idea between
                  friends who were frustrated with the complexity of online
                  shopping. Today, we're proud to serve over 500,000 customers
                  across 50+ countries.
                </p>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  Our journey has been guided by a simple principle: make
                  shopping easy, enjoyable, and accessible for everyone. From
                  our carefully curated product selection to our seamless
                  checkout process, every aspect of ShopNow is designed with you
                  in mind.
                </p>
                <button className="flex items-center text-blue-600 font-semibold hover:text-blue-800">
                  Read our full story
                  <ArrowRight className="ml-2" size={20} />
                </button>
              </div>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop"
                  alt="Our Office"
                  className="rounded-2xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl">
                  <div className="text-4xl font-bold text-blue-600">4+</div>
                  <div className="text-gray-600">Years of Excellence</div>
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-8">
                Our Milestones
              </h3>
              <div className="relative">
                <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-blue-200"></div>
                {milestones.map((milestone, index) => (
                  <div
                    key={index}
                    className={`relative mb-12 flex flex-col md:flex-row items-center ${
                      index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    <div className="md:w-1/2 md:px-8">
                      <div
                        className={`bg-white p-6 rounded-2xl shadow-lg ${
                          index % 2 === 0 ? "md:text-right" : ""
                        }`}
                      >
                        <div className="text-2xl font-bold text-blue-600 mb-2">
                          {milestone.year}
                        </div>
                        <h4 className="text-xl font-semibold mb-2">
                          {milestone.title}
                        </h4>
                        <p className="text-gray-600">{milestone.description}</p>
                      </div>
                    </div>
                    <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 w-8 h-8 bg-blue-600 rounded-full border-4 border-white shadow-lg"></div>
                    <div className="md:w-1/2"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Mission & Values Tab */}
        {activeTab === "mission" && (
          <div className="space-y-16 animate-fadeIn">
            <div className="text-center max-w-3xl mx-auto">
              <Target className="w-16 h-16 text-blue-600 mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Our Mission
              </h2>
              <p className="text-xl text-gray-600">
                To make premium shopping accessible, enjoyable, and effortless
                for everyone, while setting new standards for customer
                satisfaction and service excellence.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="text-blue-600 mb-4">{value.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 md:p-12 text-white">
              <div className="max-w-3xl mx-auto text-center">
                <h3 className="text-2xl font-bold mb-6">Our Commitment</h3>
                <p className="text-lg mb-8">
                  We're committed to not just selling products, but building
                  relationships. Every interaction is an opportunity to exceed
                  expectations and create lasting value.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {[
                    "100% Authentic Products",
                    "Transparent Pricing",
                    "Ethical Business Practices",
                  ].map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-center"
                    >
                      <CheckCircle className="w-5 h-5 mr-2" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Team Tab */}
        {activeTab === "team" && (
          <div className="animate-fadeIn">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Meet Our Team
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                A diverse team of passionate professionals dedicated to making
                your shopping experience exceptional.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {teamMembers.map((member) => (
                <div
                  key={member.id}
                  className="group relative bg-white rounded-2xl shadow-lg overflow-hidden"
                  onMouseEnter={() => setTeamHover(member.id)}
                  onMouseLeave={() => setTeamHover(null)}
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div
                      className={`absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent transition-opacity duration-300 ${
                        teamHover === member.id ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">
                      {member.name}
                    </h3>
                    <p className="text-blue-600 font-medium mb-3">
                      {member.role}
                    </p>
                    <p className="text-gray-600 text-sm mb-4">{member.bio}</p>

                    <div className="flex space-x-4">
                      <a
                        href={member.social.linkedin}
                        className="text-gray-400 hover:text-blue-600 transition"
                      >
                        <Linkedin size={20} />
                      </a>
                      <a
                        href={member.social.twitter}
                        className="text-gray-400 hover:text-blue-400 transition"
                      >
                        <Twitter size={20} />
                      </a>
                    </div>
                  </div>

                  {/* Hover Card */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br from-blue-900/95 to-indigo-900/95 text-white p-6 flex flex-col justify-center transition-opacity duration-300 ${
                      teamHover === member.id
                        ? "opacity-100"
                        : "opacity-0 pointer-events-none"
                    }`}
                  >
                    <h3 className="text-xl font-bold mb-2">{member.name}</h3>
                    <p className="text-blue-200 mb-4">{member.role}</p>
                    <p className="text-sm mb-6">{member.bio}</p>
                    <button className="mt-auto px-4 py-2 bg-white text-blue-900 rounded-lg font-medium hover:bg-gray-100 transition">
                      Connect
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <button className="px-8 py-3 border-2 border-blue-600 text-blue-600 rounded-full font-semibold hover:bg-blue-50 transition">
                View All Team Members
              </button>
            </div>
          </div>
        )}

        {/* Benefits Tab */}
        {activeTab === "benefits" && (
          <div className="animate-fadeIn">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Why Choose ShopNow?
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Discover what sets us apart and makes us the preferred choice
                for millions of shoppers.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                >
                  <div className="mb-4">{benefit.icon}</div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{benefit.description}</p>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-3xl p-8 md:p-12">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">
                    Our Quality Promise
                  </h3>
                  <ul className="space-y-4">
                    {[
                      "Every product is carefully vetted and quality checked",
                      "Direct partnerships with trusted brands and manufacturers",
                      "Regular quality audits and customer feedback integration",
                      "Transparent product reviews and ratings",
                    ].map((item, index) => (
                      <li key={index} className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-1 flex-shrink-0" />
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="relative">
                  <img
                    src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop"
                    alt="Quality Assurance"
                    className="rounded-2xl shadow-lg"
                  />
                  <div className="absolute -bottom-4 -right-4 bg-white p-4 rounded-2xl shadow-xl">
                    <div className="flex items-center">
                      <Award className="w-8 h-8 text-yellow-600 mr-3" />
                      <div>
                        <div className="font-bold">Award Winning</div>
                        <div className="text-sm text-gray-600">
                          Service Excellence 2024
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Contact Tab */}
        {activeTab === "contact" && (
          <div className="animate-fadeIn">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Get in Touch
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                We're here to help! Reach out to us through any of these
                channels.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Call Us
                </h3>
                <p className="text-gray-600 mb-4">Mon-Fri, 9AM-6PM EST</p>
                <a
                  href="tel:+15551234567"
                  className="text-blue-600 font-semibold hover:text-blue-800"
                >
                  +1 (555) 123-4567
                </a>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Email Us
                </h3>
                <p className="text-gray-600 mb-4">Response within 24 hours</p>
                <a
                  href="mailto:support@shopnow.com"
                  className="text-green-600 font-semibold hover:text-green-800"
                >
                  support@shopnow.com
                </a>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageSquare className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Live Chat
                </h3>
                <p className="text-gray-600 mb-4">24/7 Support Available</p>
                <button className="px-6 py-2 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition">
                  Start Chat
                </button>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-900 to-indigo-900 rounded-3xl p-8 md:p-12 text-white">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <h3 className="text-2xl font-bold mb-6">
                    Visit Our Headquarters
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <MapPin className="w-5 h-5 mr-3" />
                      <span>123 Commerce Street, San Francisco, CA 94107</span>
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-5 h-5 mr-3" />
                      <span>Monday - Friday: 9:00 AM - 6:00 PM</span>
                    </div>
                    <div className="flex items-center">
                      <Phone className="w-5 h-5 mr-3" />
                      <span>+1 (555) 123-4567</span>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                    <h4 className="text-lg font-semibold mb-4">
                      Connect With Us
                    </h4>
                    <div className="flex space-x-4">
                      {[
                        { icon: <Facebook />, color: "hover:text-blue-400" },
                        { icon: <Twitter />, color: "hover:text-blue-300" },
                        { icon: <Instagram />, color: "hover:text-pink-400" },
                        { icon: <Linkedin />, color: "hover:text-blue-500" },
                        { icon: <Youtube />, color: "hover:text-red-500" },
                      ].map((social, index) => (
                        <a
                          key={index}
                          href="#"
                          className={`w-12 h-12 bg-white/10 rounded-full flex items-center justify-center transition-colors ${social.color}`}
                        >
                          {social.icon}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Ready to Experience Premium Shopping?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust ShopNow for quality
            products and exceptional service.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-white text-blue-600 rounded-full font-semibold hover:bg-gray-100 transition shadow-lg hover:shadow-xl">
              Start Shopping Now
            </button>
            <button className="px-8 py-3 border-2 border-white text-white rounded-full font-semibold hover:bg-white/10 transition">
              Schedule a Demo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
