import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  Code, 
  Users, 
  FileText, 
  TrendingUp, 
  Globe, 
  Smartphone,
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  CheckCircle,
  Star,
  Zap,
  Shield,
  Target
} from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const services = [
    {
      icon: <FileText className="w-8 h-8" />,
      title: "Resume Building",
      description: "Professional resume crafting that showcases your skills and experience to land your dream job.",
      features: ["ATS-Optimized", "Industry-Specific", "Expert Review"],
      gradient: "from-[#00D4FF] to-[#0176D3]"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Personality Development",
      description: "Comprehensive training programs to enhance your professional presence and communication skills.",
      features: ["Soft Skills Training", "Interview Preparation", "Leadership Development"],
      gradient: "from-[#FF6B35] to-[#F39800]"
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: "Custom Projects",
      description: "End-to-end project development tailored to your business needs and technical requirements.",
      features: ["Agile Methodology", "Quality Assurance", "Timely Delivery"],
      gradient: "from-[#7F39FB] to-[#5B2C87]"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Research & Analysis",
      description: "In-depth market research and technical analysis to drive informed business decisions.",
      features: ["Market Intelligence", "Technical Research", "Data Analytics"],
      gradient: "from-[#11B584] to-[#0B8043]"
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Website Development",
      description: "Modern, responsive websites that drive engagement and deliver exceptional user experiences.",
      features: ["Responsive Design", "SEO Optimized", "Performance Focused"],
      gradient: "from-[#E74694] to-[#C73B5C]"
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Mobile App Development",
      description: "Native and cross-platform mobile applications that engage users and grow your business.",
      features: ["iOS & Android", "Cross-Platform", "User-Centric Design"],
      gradient: "from-[#FFB946] to-[#FF9500]"
    }
  ];

  const stats = [
    { number: "500+", label: "Projects Completed", icon: <Target className="w-6 h-6" /> },
    { number: "200+", label: "Happy Clients", icon: <Star className="w-6 h-6" /> },
    { number: "50+", label: "Team Members", icon: <Users className="w-6 h-6" /> },
    { number: "5+", label: "Years Experience", icon: <Zap className="w-6 h-6" /> }
  ];

  return (
    <div className="min-h-screen bg-[#FAFBFC]">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrollY > 50 
          ? 'bg-white/95 backdrop-blur-xl shadow-lg border-b border-[#E5E7EB]' 
          : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex-shrink-0 transform hover:scale-105 transition-transform duration-300">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-r from-[#0176D3] to-[#00D4FF] rounded-xl flex items-center justify-center shadow-lg">
                  <Code className="w-7 h-7 text-white" />
                </div>
                <span className="ml-4 text-2xl font-bold bg-gradient-to-r from-[#032D60] to-[#0176D3] bg-clip-text text-transparent">
                  RichandGroup
                </span>
              </div>
            </div>
            
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <a href="#home" className="text-[#032D60] hover:text-[#0176D3] transition-all duration-300 px-4 py-2 text-sm font-semibold relative group">
                  Home
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#0176D3] to-[#00D4FF] group-hover:w-full transition-all duration-300"></span>
                </a>
                <a href="#services" className="text-[#5A6C7D] hover:text-[#0176D3] transition-all duration-300 px-4 py-2 text-sm font-semibold relative group">
                  Services
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#0176D3] to-[#00D4FF] group-hover:w-full transition-all duration-300"></span>
                </a>
                <a href="#about" className="text-[#5A6C7D] hover:text-[#0176D3] transition-all duration-300 px-4 py-2 text-sm font-semibold relative group">
                  About
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#0176D3] to-[#00D4FF] group-hover:w-full transition-all duration-300"></span>
                </a>
                <a href="#contact" className="text-[#5A6C7D] hover:text-[#0176D3] transition-all duration-300 px-4 py-2 text-sm font-semibold relative group">
                  Contact
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#0176D3] to-[#00D4FF] group-hover:w-full transition-all duration-300"></span>
                </a>
                <button className="bg-gradient-to-r from-[#0176D3] to-[#00D4FF] text-white px-8 py-3 rounded-full hover:shadow-xl hover:scale-105 transition-all duration-300 font-semibold">
                  Get Started
                </button>
              </div>
            </div>
            
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-[#5A6C7D] hover:text-[#032D60] focus:outline-none transform hover:scale-110 transition-all duration-300"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden animate-fadeIn">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white/95 backdrop-blur-xl border-b border-[#E5E7EB] shadow-lg">
              <a href="#home" className="text-[#032D60] block px-4 py-3 text-base font-semibold hover:bg-[#F3F4F6] rounded-lg transition-colors">Home</a>
              <a href="#services" className="text-[#5A6C7D] hover:text-[#032D60] block px-4 py-3 text-base font-semibold hover:bg-[#F3F4F6] rounded-lg transition-colors">Services</a>
              <a href="#about" className="text-[#5A6C7D] hover:text-[#032D60] block px-4 py-3 text-base font-semibold hover:bg-[#F3F4F6] rounded-lg transition-colors">About</a>
              <a href="#contact" className="text-[#5A6C7D] hover:text-[#032D60] block px-4 py-3 text-base font-semibold hover:bg-[#F3F4F6] rounded-lg transition-colors">Contact</a>
              <button className="w-full text-left bg-gradient-to-r from-[#0176D3] to-[#00D4FF] text-white px-4 py-3 rounded-full hover:shadow-lg transition-all duration-300 font-semibold mt-4">
                Get Started
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-20 bg-gradient-to-br from-[#FAFBFC] via-[#F8FAFC] to-[#EBF8FF] relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-[#00D4FF]/20 to-[#0176D3]/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-[#7F39FB]/20 to-[#0176D3]/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative">
          <div className="text-center animate-fadeInUp">
            <div className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-[#0176D3]/10 to-[#00D4FF]/10 border border-[#0176D3]/20 mb-8 animate-slideInDown">
              <Zap className="w-5 h-5 text-[#0176D3] mr-2" />
              <span className="text-[#0176D3] font-semibold text-sm">Transforming Businesses Since 2020</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-[#032D60] mb-8 leading-tight animate-fadeInUp delay-200">
              Empowering Your
              <span className="bg-gradient-to-r from-[#0176D3] to-[#00D4FF] bg-clip-text text-transparent block mt-2 animate-shimmer">
                Digital Future
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-[#5A6C7D] mb-12 max-w-4xl mx-auto leading-relaxed animate-fadeInUp delay-400">
              RichandGroup delivers comprehensive IT consulting and staffing solutions. From resume building to mobile app development, we transform your vision into reality with expert precision.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center animate-fadeInUp delay-600">
              <button className="bg-gradient-to-r from-[#0176D3] to-[#00D4FF] text-white px-10 py-5 rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300 font-semibold text-lg flex items-center justify-center group">
                Explore Services
                <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
              </button>
              <button className="border-2 border-[#0176D3] text-[#0176D3] px-10 py-5 rounded-full hover:bg-[#0176D3] hover:text-white hover:shadow-xl hover:scale-105 transition-all duration-300 font-semibold text-lg">
                Schedule Consultation
              </button>
            </div>
          </div>
          
          {/* Stats */}
          <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 animate-fadeInUp delay-800">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group hover:scale-110 transition-all duration-300">
                <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-[#E5E7EB]">
                  <div className="text-[#0176D3] mb-3 flex justify-center group-hover:scale-110 transition-transform duration-300">
                    {stat.icon}
                  </div>
                  <div className="text-3xl md:text-4xl font-bold text-[#032D60] mb-2 animate-countUp">{stat.number}</div>
                  <div className="text-[#5A6C7D] font-semibold">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 animate-fadeInUp">
            <div className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-[#0176D3]/10 to-[#00D4FF]/10 border border-[#0176D3]/20 mb-6">
              <Shield className="w-5 h-5 text-[#0176D3] mr-2" />
              <span className="text-[#0176D3] font-semibold text-sm">Premium Services</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#032D60] mb-6">Our Expert Services</h2>
            <p className="text-xl text-[#5A6C7D] max-w-3xl mx-auto leading-relaxed">
              Comprehensive solutions designed to accelerate your growth and success in the digital landscape.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="group bg-white rounded-3xl p-8 border border-[#E5E7EB] hover:border-transparent hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 animate-fadeInUp" style={{animationDelay: `${index * 100}ms`}}>
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${service.gradient} flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg`}>
                  <div className="text-white">
                    {service.icon}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-[#032D60] mb-4 group-hover:text-[#0176D3] transition-colors duration-300">{service.title}</h3>
                <p className="text-[#5A6C7D] mb-6 leading-relaxed">{service.description}</p>
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-[#5A6C7D]">
                      <CheckCircle className="w-5 h-5 text-[#11B584] mr-3 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className="text-[#0176D3] hover:text-[#00D4FF] font-semibold flex items-center group-hover:translate-x-2 transition-all duration-300">
                  Learn More
                  <ArrowRight className="ml-2 w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-gradient-to-br from-[#F8FAFC] to-[#EBF8FF] relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-br from-[#00D4FF]/10 to-[#0176D3]/10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 left-20 w-64 h-64 bg-gradient-to-br from-[#7F39FB]/10 to-[#0176D3]/10 rounded-full blur-3xl animate-float delay-1000"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="animate-fadeInLeft">
              <div className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-[#0176D3]/10 to-[#00D4FF]/10 border border-[#0176D3]/20 mb-8">
                <Target className="w-5 h-5 text-[#0176D3] mr-2" />
                <span className="text-[#0176D3] font-semibold text-sm">Why Choose Us</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold text-[#032D60] mb-8">
                Why Choose RichandGroup?
              </h2>
              <p className="text-xl text-[#5A6C7D] mb-12 leading-relaxed">
                With years of expertise in IT consulting and staffing, we've helped hundreds of professionals and businesses achieve their goals. Our comprehensive approach combines technical excellence with strategic thinking.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-start group hover:scale-105 transition-all duration-300">
                  <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-r from-[#FFB946] to-[#FF9500] rounded-2xl flex items-center justify-center shadow-lg group-hover:rotate-3 transition-all duration-300">
                    <Star className="w-8 h-8 text-white" />
                  </div>
                  <div className="ml-6">
                    <h3 className="text-xl font-bold text-[#032D60] mb-3 group-hover:text-[#0176D3] transition-colors duration-300">Expert Team</h3>
                    <p className="text-[#5A6C7D] leading-relaxed">Seasoned professionals with deep industry knowledge and proven track records across multiple domains.</p>
                  </div>
                </div>
                
                <div className="flex items-start group hover:scale-105 transition-all duration-300">
                  <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-r from-[#7F39FB] to-[#5B2C87] rounded-2xl flex items-center justify-center shadow-lg group-hover:rotate-3 transition-all duration-300">
                    <CheckCircle className="w-8 h-8 text-white" />
                  </div>
                  <div className="ml-6">
                    <h3 className="text-xl font-bold text-[#032D60] mb-3 group-hover:text-[#0176D3] transition-colors duration-300">Quality Assurance</h3>
                    <p className="text-[#5A6C7D] leading-relaxed">Rigorous quality control processes ensure exceptional results every time with continuous monitoring.</p>
                  </div>
                </div>
                
                <div className="flex items-start group hover:scale-105 transition-all duration-300">
                  <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-r from-[#11B584] to-[#0B8043] rounded-2xl flex items-center justify-center shadow-lg group-hover:rotate-3 transition-all duration-300">
                    <TrendingUp className="w-8 h-8 text-white" />
                  </div>
                  <div className="ml-6">
                    <h3 className="text-xl font-bold text-[#032D60] mb-3 group-hover:text-[#0176D3] transition-colors duration-300">Proven Results</h3>
                    <p className="text-[#5A6C7D] leading-relaxed">Track record of successful projects and satisfied clients across industries with measurable outcomes.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative animate-fadeInRight">
              <div className="bg-gradient-to-br from-[#0176D3] to-[#00D4FF] rounded-3xl p-10 text-white shadow-2xl transform hover:scale-105 transition-all duration-300 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-8 backdrop-blur-sm">
                    <Zap className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold mb-6">Ready to Get Started?</h3>
                  <p className="text-[#B3E5FC] mb-8 text-lg leading-relaxed">
                    Let's discuss how we can help you achieve your goals with our comprehensive IT solutions and expert guidance.
                  </p>
                  <button className="bg-white text-[#0176D3] px-8 py-4 rounded-full hover:bg-gray-100 hover:scale-105 transition-all duration-300 font-semibold text-lg shadow-lg">
                    Schedule a Consultation
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 animate-fadeInUp">
            <div className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-[#0176D3]/10 to-[#00D4FF]/10 border border-[#0176D3]/20 mb-6">
              <Mail className="w-5 h-5 text-[#0176D3] mr-2" />
              <span className="text-[#0176D3] font-semibold text-sm">Get In Touch</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#032D60] mb-6">Get In Touch</h2>
            <p className="text-xl text-[#5A6C7D] max-w-3xl mx-auto leading-relaxed">
              Ready to transform your business? Contact us today for a free consultation and discover how we can help you succeed.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 animate-fadeInLeft">
              <form className="bg-gradient-to-br from-[#F8FAFC] to-[#EBF8FF] rounded-3xl p-10 shadow-lg border border-[#E5E7EB]">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="group">
                    <label htmlFor="firstName" className="block text-sm font-semibold text-[#032D60] mb-3">
                      First Name
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      className="w-full px-6 py-4 border-2 border-[#E5E7EB] rounded-xl focus:ring-2 focus:ring-[#0176D3] focus:border-transparent transition-all duration-300 bg-white group-hover:border-[#0176D3]/50"
                      placeholder="John"
                    />
                  </div>
                  <div className="group">
                    <label htmlFor="lastName" className="block text-sm font-semibold text-[#032D60] mb-3">
                      Last Name
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      className="w-full px-6 py-4 border-2 border-[#E5E7EB] rounded-xl focus:ring-2 focus:ring-[#0176D3] focus:border-transparent transition-all duration-300 bg-white group-hover:border-[#0176D3]/50"
                      placeholder="Doe"
                    />
                  </div>
                </div>
                
                <div className="mb-6 group">
                  <label htmlFor="email" className="block text-sm font-semibold text-[#032D60] mb-3">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-6 py-4 border-2 border-[#E5E7EB] rounded-xl focus:ring-2 focus:ring-[#0176D3] focus:border-transparent transition-all duration-300 bg-white group-hover:border-[#0176D3]/50"
                    placeholder="john@example.com"
                  />
                </div>
                
                <div className="mb-6 group">
                  <label htmlFor="service" className="block text-sm font-semibold text-[#032D60] mb-3">
                    Service Interest
                  </label>
                  <select
                    id="service"
                    className="w-full px-6 py-4 border-2 border-[#E5E7EB] rounded-xl focus:ring-2 focus:ring-[#0176D3] focus:border-transparent transition-all duration-300 bg-white group-hover:border-[#0176D3]/50"
                  >
                    <option value="">Select a service</option>
                    <option value="resume">Resume Building</option>
                    <option value="personality">Personality Development</option>
                    <option value="projects">Custom Projects</option>
                    <option value="research">Research & Analysis</option>
                    <option value="website">Website Development</option>
                    <option value="mobile">Mobile App Development</option>
                  </select>
                </div>
                
                <div className="mb-8 group">
                  <label htmlFor="message" className="block text-sm font-semibold text-[#032D60] mb-3">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    className="w-full px-6 py-4 border-2 border-[#E5E7EB] rounded-xl focus:ring-2 focus:ring-[#0176D3] focus:border-transparent transition-all duration-300 resize-none bg-white group-hover:border-[#0176D3]/50"
                    placeholder="Tell us about your project or requirements..."
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[#0176D3] to-[#00D4FF] text-white px-8 py-4 rounded-xl hover:shadow-xl hover:scale-105 transition-all duration-300 font-semibold text-lg"
                >
                  Send Message
                </button>
              </form>
            </div>
            
            <div className="space-y-8 animate-fadeInRight">
              <div className="bg-gradient-to-br from-[#F8FAFC] to-[#EBF8FF] rounded-3xl p-8 shadow-lg border border-[#E5E7EB] hover:shadow-xl transition-all duration-300">
                <h3 className="text-2xl font-bold text-[#032D60] mb-6">Contact Information</h3>
                
                <div className="space-y-6">
                  <div className="flex items-center group hover:scale-105 transition-all duration-300">
                    <div className="w-12 h-12 bg-gradient-to-r from-[#0176D3] to-[#00D4FF] rounded-xl flex items-center justify-center mr-4 shadow-lg">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-[#5A6C7D] font-medium">info@richandgroup.com</span>
                  </div>
                  <div className="flex items-center group hover:scale-105 transition-all duration-300">
                    <div className="w-12 h-12 bg-gradient-to-r from-[#11B584] to-[#0B8043] rounded-xl flex items-center justify-center mr-4 shadow-lg">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-[#5A6C7D] font-medium">+1 (555) 123-4567</span>
                  </div>
                  <div className="flex items-start group hover:scale-105 transition-all duration-300">
                    <div className="w-12 h-12 bg-gradient-to-r from-[#E74694] to-[#C73B5C] rounded-xl flex items-center justify-center mr-4 shadow-lg flex-shrink-0">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-[#5A6C7D] font-medium">123 Business Avenue, Suite 100<br />City, State 12345</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-[#0176D3] to-[#00D4FF] rounded-3xl p-8 text-white shadow-2xl hover:scale-105 transition-all duration-300 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold mb-4">Quick Response</h3>
                  <p className="text-[#B3E5FC] mb-6 leading-relaxed">
                    We typically respond to inquiries within 24 hours. For urgent matters, please call us directly.
                  </p>
                  <div className="flex items-center text-[#B3E5FC]">
                    <CheckCircle className="w-6 h-6 mr-3" />
                    <span className="font-medium">Free consultation included</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#032D60] text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#032D60] to-[#0176D3]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-[#00D4FF] to-[#0176D3] rounded-xl flex items-center justify-center shadow-lg">
                  <Code className="w-7 h-7 text-white" />
                </div>
                <span className="ml-4 text-2xl font-bold">RichandGroup</span>
              </div>
              <p className="text-[#B3E5FC] mb-8 max-w-md leading-relaxed text-lg">
                Empowering businesses and professionals with comprehensive IT consulting and staffing solutions for the digital age.
              </p>
              <div className="text-[#B3E5FC]">
                <p>&copy; 2025 RichandGroup. All rights reserved.</p>
              </div>
            </div>
            
            <div>
              <h3 className="text-xl font-bold mb-6">Services</h3>
              <ul className="space-y-3 text-[#B3E5FC]">
                <li><a href="#" className="hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block">Resume Building</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block">Personality Development</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block">Custom Projects</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block">Research & Analysis</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block">Website Development</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block">Mobile App Development</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-xl font-bold mb-6">Company</h3>
              <ul className="space-y-3 text-[#B3E5FC]">
                <li><a href="#about" className="hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block">About Us</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block">Terms of Service</a></li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;