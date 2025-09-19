import React from 'react';
import {
  Users,
  Globe,
  UserCheck,
  CheckCircle,
  TrendingUp,
  Clock,
  Shield,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  Menu,
  X,
  Send,
  Star,
  Play,
  Zap,
  Target,
  Award,
  Sparkles,
  Moon,
  Sun,
  Brain
} from 'lucide-react';

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [isDarkMode, setIsDarkMode] = React.useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('darkMode');
      return saved ? JSON.parse(saved) : false;
    }
    return false;
  });
  const [scrollY, setScrollY] = React.useState(0);
  const [currentTestimonial, setCurrentTestimonial] = React.useState(0);
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  // Data definitions
  const uniqueFeatures = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: "AI-Powered Compliance",
      description: "Our intelligent system automatically adapts to local labor laws and regulations across 190+ countries, ensuring 100% compliance without the complexity.",
      color: "from-primary-500 to-secondary-500"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Lightning-Fast Onboarding",
      description: "Get your global team up and running in under 24 hours with our streamlined digital onboarding process and automated document generation.",
      color: "from-secondary-500 to-accent-500"
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Predictive Analytics",
      description: "Make data-driven decisions with our advanced analytics that predict hiring costs, identify top talent markets, and optimize your global workforce strategy.",
      color: "from-accent-500 to-primary-500"
    }
  ];

  const services = [
    {
      icon: <UserCheck className="w-10 h-10 text-primary-500" />,
      title: "HR + Payroll",
      description: "Complete HR management and payroll processing for your global workforce, with automated tax calculations and local compliance.",
      benefits: [
        "Multi-currency payroll processing",
        "Automated tax compliance",
        "Benefits administration",
        "Performance management tools"
      ]
    },
    {
      icon: <Users className="w-10 h-10 text-secondary-500" />,
      title: "Remote Employee Hiring",
      description: "Hire individual contractors and employees anywhere in the world with full legal compliance and streamlined onboarding.",
      benefits: [
        "Global talent sourcing",
        "Legal entity services",
        "Visa and work permit assistance",
        "Cultural integration support"
      ]
    },
    {
      icon: <Globe className="w-10 h-10 text-accent-500" />,
      title: "Remote Team Hiring",
      description: "Scale entire teams across multiple countries with centralized management and unified workforce analytics.",
      benefits: [
        "Team collaboration tools",
        "Unified reporting dashboard",
        "Cross-border project management",
        "Multi-timezone coordination"
      ]
    }
  ];

  const testimonials = [
    {
      content: "GlobalHR transformed how we scale our engineering teams internationally. What used to take months now takes days. The compliance automation alone has saved us countless hours and legal headaches.",
      name: "Sarah Chen",
      role: "VP of Engineering",
      company: "TechFlow Inc.",
      rating: 5,
      avatar: "SC"
    },
    {
      content: "The platform's AI-powered compliance features are game-changing. We expanded to 15 new countries in 6 months with zero compliance issues. The cost savings compared to traditional methods are remarkable.",
      name: "Marcus Rodriguez",
      role: "Global Operations Director",
      company: "ScaleUp Solutions",
      rating: 5,
      avatar: "MR"
    },
    {
      content: "From payroll processing to talent acquisition, everything is seamlessly integrated. Our global team feels truly connected despite being across 4 continents. The analytics dashboard provides insights we never had before.",
      name: "Emma Thompson",
      role: "Chief People Officer",
      company: "GlobalTech Innovations",
      rating: 5,
      avatar: "ET"
    }
  ];

  const stats = [
    { number: "50K+", label: "Global Employees", subtitle: "Successfully managed" },
    { number: "190+", label: "Countries", subtitle: "Full compliance coverage" },
    { number: "99.9%", label: "Uptime", subtitle: "Reliable platform" },
    { number: "24hrs", label: "Average Setup", subtitle: "From hire to payroll" }
  ];

  // Dark mode persistence
  React.useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Scroll effect
  React.useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Auto-rotate testimonials
  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setFormData({ name: '', email: '', company: '', message: '' });
  };

  const keyFeatures = [
    { icon: <Shield className="w-6 h-6 text-primary-500" />, label: "Global Compliance" },
    { icon: <TrendingUp className="w-6 h-6 text-primary-500" />, label: "Fast Onboarding" },
    { icon: <Clock className="w-6 h-6 text-primary-500" />, label: "24/7 Support" },
    { icon: <UserCheck className="w-6 h-6 text-primary-500" />, label: "No Legal Entity Needed" }
  ];

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'bg-dark-50 text-white' : 'bg-warm-50 text-neutral-900'
      }`}>
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrollY > 50
          ? isDarkMode
            ? 'bg-dark-100/95 backdrop-blur-lg border-b border-dark-400'
            : 'bg-white/95 backdrop-blur-lg border-b border-warm-200 shadow-lg'
          : 'bg-transparent'
        }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <Globe className="w-8 h-8 text-primary-500 mr-3" />
              <span className={`text-xl font-bold transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-neutral-800'
                }`}>GlobalHR</span>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <a
                href="#features"
                className={`font-medium hover:text-primary-500 transition-colors ${isDarkMode ? 'text-dark-700 hover:text-primary-400' : 'text-neutral-600'
                  }`}
              >
                Features
              </a>
              <a
                href="#services"
                className={`font-medium hover:text-primary-500 transition-colors ${isDarkMode ? 'text-dark-700 hover:text-primary-400' : 'text-neutral-600'
                  }`}
              >
                Services
              </a>
              <a
                href="#contact"
                className={`font-medium hover:text-primary-500 transition-colors ${isDarkMode ? 'text-dark-700 hover:text-primary-400' : 'text-neutral-600'
                  }`}
              >
                Contact
              </a>

              {/* Dark Mode Toggle */}
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className={`p-2 rounded-lg transition-all duration-300 ${isDarkMode
                    ? 'bg-dark-200 text-warm-400 hover:bg-dark-300'
                    : 'bg-warm-100 text-warm-600 hover:bg-warm-200'
                  }`}
              >
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              <button className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-6 py-2 rounded-lg hover:opacity-90 font-semibold transition-all duration-200 transform hover:-translate-y-0.5">
                Get Started
              </button>
            </div>

            <div className="md:hidden flex items-center space-x-4">
              {/* Dark Mode Toggle Mobile */}
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className={`p-2 rounded-lg transition-all duration-300 ${isDarkMode
                    ? 'bg-dark-200 text-warm-400 hover:bg-dark-300'
                    : 'bg-warm-100 text-warm-600 hover:bg-warm-200'
                  }`}
              >
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`p-2 transition-colors ${isDarkMode ? 'text-white' : 'text-neutral-800'
                  }`}
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className={`md:hidden transition-colors duration-300 ${isDarkMode ? 'bg-dark-100 border-t border-dark-400' : 'bg-white border-t border-warm-200'
            }`}>
            <div className="px-4 py-2 space-y-1">
              <a
                href="#features"
                className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${isDarkMode
                    ? 'text-dark-700 hover:text-primary-400 hover:bg-dark-200'
                    : 'text-neutral-600 hover:text-primary-500 hover:bg-warm-50'
                  }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Features
              </a>
              <a
                href="#services"
                className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${isDarkMode
                    ? 'text-dark-700 hover:text-primary-400 hover:bg-dark-200'
                    : 'text-neutral-600 hover:text-primary-500 hover:bg-warm-50'
                  }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Services
              </a>
              <a
                href="#contact"
                className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${isDarkMode
                    ? 'text-dark-700 hover:text-primary-400 hover:bg-dark-200'
                    : 'text-neutral-600 hover:text-primary-500 hover:bg-warm-50'
                  }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact
              </a>
              <div className="pt-2">
                <button className="w-full bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-4 py-2 rounded-lg hover:opacity-90 font-semibold">
                  Get Started
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className={`relative min-h-screen flex items-center overflow-hidden transition-colors duration-300 ${isDarkMode
          ? 'bg-gradient-to-br from-dark-50 via-dark-100 to-dark-200'
          : 'bg-gradient-to-br from-warm-50 via-white to-primary-50'
        }`}>
        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className={`absolute top-20 right-20 w-72 h-72 rounded-full opacity-30 filter blur-3xl animate-pulse ${isDarkMode
              ? 'bg-gradient-to-r from-primary-600 to-secondary-600'
              : 'bg-gradient-to-r from-primary-200 to-secondary-200'
            }`} style={{ animationDuration: '4s' }}></div>
          <div className={`absolute bottom-20 left-20 w-96 h-96 rounded-full opacity-20 filter blur-3xl animate-pulse ${isDarkMode
              ? 'bg-gradient-to-r from-secondary-600 to-accent-600'
              : 'bg-gradient-to-r from-secondary-200 to-accent-200'
            }`} style={{ animationDuration: '6s', animationDelay: '2s' }}></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              {/* Announcement Badge */}
              <div className={`inline-flex items-center rounded-full px-6 py-2 mb-8 transition-colors duration-300 ${isDarkMode
                  ? 'bg-gradient-to-r from-dark-200 to-dark-300 border border-dark-400'
                  : 'bg-gradient-to-r from-warm-100 to-primary-100'
                }`}>
                <Sparkles className={`w-5 h-5 mr-2 transition-colors duration-300 ${isDarkMode ? 'text-primary-400' : 'text-primary-500'
                  }`} />
                <span className={`text-sm font-semibold transition-colors duration-300 ${isDarkMode ? 'text-primary-400' : 'text-primary-600'
                  }`}>Now supporting 190+ countries worldwide</span>
              </div>

              <h1 className={`text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-8 transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-neutral-800'
                }`}>
                <span className="block">Hire & Manage</span>
                <span className="bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 bg-clip-text text-transparent">
                  Global Teams
                </span>
                <span className="block">Effortlessly</span>
              </h1>

              <p className={`text-xl leading-relaxed mb-12 max-w-xl transition-colors duration-300 ${isDarkMode ? 'text-dark-700' : 'text-neutral-600'
                }`}>
                Scale your workforce across the globe with our comprehensive platform for
                international hiring, payroll management, and compliance automation.
              </p>

              <div className="flex flex-col sm:flex-row gap-6">
                <button className="group bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-10 py-4 rounded-2xl hover:from-primary-600 hover:to-secondary-600 font-bold text-lg shadow-2xl hover:shadow-primary-500/25 transform hover:-translate-y-1 transition-all duration-300">
                  <span className="flex items-center justify-center">
                    Start Free Trial
                    <ArrowRight className="w-6 h-6 ml-3 group-hover:translate-x-1 transition-transform" />
                  </span>
                </button>
                <button className={`group border-2 px-10 py-4 rounded-2xl font-bold text-lg transition-all duration-300 hover:shadow-xl ${isDarkMode
                    ? 'border-dark-400 text-white hover:bg-dark-200'
                    : 'border-warm-300 text-neutral-700 hover:bg-warm-50'
                  }`}>
                  <span className="flex items-center justify-center">
                    Watch Demo
                    <Play className="w-5 h-5 ml-3 group-hover:scale-110 transition-transform" />
                  </span>
                </button>
              </div>

              <div className="mt-12 flex flex-wrap gap-6">
                {keyFeatures.map((feature, index) => (
                  <div
                    key={index}
                    className={`flex items-center rounded-lg px-4 py-2 transition-colors duration-300 ${isDarkMode
                        ? 'bg-dark-200/50 border border-dark-400/30'
                        : 'bg-white/70 border border-warm-200/50'
                      }`}
                  >
                    {feature.icon}
                    <span className={`ml-3 font-medium transition-colors duration-300 ${isDarkMode ? 'text-dark-700' : 'text-neutral-700'
                      }`}>{feature.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className={`absolute inset-0 rounded-3xl transform rotate-6 transition-colors duration-300 ${isDarkMode
                  ? 'bg-gradient-to-r from-primary-600 to-secondary-600'
                  : 'bg-gradient-to-r from-primary-100 to-secondary-100'
                }`}></div>
              <div className={`relative rounded-3xl p-8 shadow-2xl transition-colors duration-300 ${isDarkMode ? 'bg-dark-200 border border-dark-400' : 'bg-white'
                }`}>
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center">
                        <Users className="w-6 h-6 text-white" />
                      </div>
                      <div className="ml-4">
                        <h3 className={`font-bold transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-neutral-800'
                          }`}>Global Workforce</h3>
                        <p className={`text-sm transition-colors duration-300 ${isDarkMode ? 'text-dark-700' : 'text-neutral-600'
                          }`}>Active employees worldwide</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`text-2xl font-bold transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-neutral-800'
                        }`}>2,847</div>
                      <div className="text-green-500 text-sm font-medium">↗ +12%</div>
                    </div>
                  </div>

                  <div className={`h-2 rounded-full overflow-hidden transition-colors duration-300 ${isDarkMode ? 'bg-dark-300' : 'bg-warm-100'
                    }`}>
                    <div className="h-full bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full animate-pulse" style={{ width: '78%' }}></div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className={`text-lg font-bold transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-neutral-800'
                        }`}>150+</div>
                      <div className={`text-xs transition-colors duration-300 ${isDarkMode ? 'text-dark-600' : 'text-neutral-500'
                        }`}>Countries</div>
                    </div>
                    <div>
                      <div className={`text-lg font-bold transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-neutral-800'
                        }`}>99.9%</div>
                      <div className={`text-xs transition-colors duration-300 ${isDarkMode ? 'text-dark-600' : 'text-neutral-500'
                        }`}>Uptime</div>
                    </div>
                    <div>
                      <div className={`text-lg font-bold transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-neutral-800'
                        }`}>24h</div>
                      <div className={`text-xs transition-colors duration-300 ${isDarkMode ? 'text-dark-600' : 'text-neutral-500'
                        }`}>Setup</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className={`py-20 relative overflow-hidden transition-colors duration-300 ${isDarkMode ? 'bg-dark-100' : 'bg-white'
        }`}>
        <div className={`absolute inset-0 transition-colors duration-300 ${isDarkMode
            ? 'bg-gradient-to-r from-dark-200/50 to-dark-300/50'
            : 'bg-gradient-to-r from-warm-50/50 to-primary-50/50'
          }`}></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className={`inline-flex items-center rounded-full px-6 py-2 mb-6 transition-colors duration-300 ${isDarkMode
                ? 'bg-gradient-to-r from-dark-200 to-dark-300 border border-dark-400'
                : 'bg-gradient-to-r from-warm-100 to-primary-100'
              }`}>
              <Sparkles className={`w-5 h-5 mr-2 transition-colors duration-300 ${isDarkMode ? 'text-primary-400' : 'text-primary-500'
                }`} />
              <span className={`text-sm font-semibold transition-colors duration-300 ${isDarkMode ? 'text-primary-400' : 'text-primary-600'
                }`}>What Makes Us Different</span>
            </div>
            <h2 className={`text-4xl sm:text-5xl font-bold mb-6 transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-neutral-800'
              }`}>
              Built for the <span className="bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent">Future of Work</span>
            </h2>
            <p className={`text-xl max-w-3xl mx-auto transition-colors duration-300 ${isDarkMode ? 'text-dark-700' : 'text-neutral-600'
              }`}>
              Experience the next generation of global workforce management with cutting-edge features designed for modern businesses.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {uniqueFeatures.map((feature, index) => (
              <div
                key={index}
                className={`group relative rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 border overflow-hidden ${isDarkMode
                    ? 'bg-dark-200 border-dark-400 hover:bg-dark-300'
                    : 'bg-white border-warm-200'
                  }`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                <div className={`relative z-10 w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <div className="text-white">
                    {feature.icon}
                  </div>
                </div>
                <h3 className={`text-2xl font-bold mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-primary-500 group-hover:to-secondary-500 group-hover:bg-clip-text transition-all duration-300 ${isDarkMode ? 'text-white' : 'text-neutral-800'
                  }`}>
                  {feature.title}
                </h3>
                <p className={`text-lg leading-relaxed transition-colors duration-300 ${isDarkMode ? 'text-dark-700' : 'text-neutral-600'
                  }`}>
                  {feature.description}
                </p>
                <div className={`absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r ${feature.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500`}></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className={`py-20 transition-colors duration-300 ${isDarkMode
          ? 'bg-gradient-to-br from-dark-200 to-dark-300'
          : 'bg-gradient-to-br from-warm-50 to-primary-50'
        }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={`text-4xl sm:text-5xl font-bold mb-6 transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-neutral-800'
              }`}>
              Three Pillars of <span className="bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent">Global Success</span>
            </h2>
            <p className={`text-xl max-w-3xl mx-auto transition-colors duration-300 ${isDarkMode ? 'text-dark-700' : 'text-neutral-600'
              }`}>
              From payroll processing to remote team scaling, we provide comprehensive solutions
              that eliminate complexity and ensure compliance worldwide.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className={`group relative backdrop-blur-sm p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-6 border overflow-hidden ${isDarkMode
                    ? 'bg-dark-200/80 border-dark-400/50 hover:bg-dark-300/80'
                    : 'bg-white/80 border-white/50'
                  }`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary-400/5 via-secondary-400/5 to-accent-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="relative z-10 mb-6">
                  <div className={`w-20 h-20 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg ${isDarkMode
                      ? 'bg-gradient-to-br from-dark-400 to-dark-500'
                      : 'bg-gradient-to-br from-warm-100 to-primary-100'
                    }`}>
                    {service.icon}
                  </div>
                  <div className="absolute inset-0 w-20 h-20 bg-gradient-to-br from-primary-400 to-secondary-400 rounded-2xl opacity-0 group-hover:opacity-20 animate-ping"></div>
                </div>

                <h3 className={`text-2xl font-bold mb-4 group-hover:text-primary-500 transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-neutral-800'
                  }`}>
                  {service.title}
                </h3>
                <p className={`mb-8 leading-relaxed text-lg transition-colors duration-300 ${isDarkMode ? 'text-dark-700' : 'text-neutral-600'
                  }`}>
                  {service.description}
                </p>

                <div className="space-y-4">
                  {service.benefits.map((benefit, idx) => (
                    <div
                      key={idx}
                      className="flex items-center group-hover:translate-x-2 transition-transform duration-300"
                      style={{ transitionDelay: `${idx * 0.1}s` }}
                    >
                      <div className="w-8 h-8 bg-gradient-to-r from-secondary-400 to-accent-400 rounded-full flex items-center justify-center mr-4 shadow-lg">
                        <CheckCircle className="w-5 h-5 text-white" />
                      </div>
                      <span className={`font-medium transition-colors duration-300 ${isDarkMode ? 'text-dark-700' : 'text-neutral-700'
                        }`}>{benefit}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8">
                  <button className="w-full bg-gradient-to-r from-primary-500 to-secondary-500 text-white py-3 px-6 rounded-xl font-semibold opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 hover:shadow-lg">
                    Learn More
                    <ArrowRight className="w-5 h-5 ml-2 inline group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary-400 to-secondary-400 opacity-10 transform rotate-45 translate-x-10 -translate-y-10 group-hover:scale-150 transition-transform duration-500"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className={`py-20 relative overflow-hidden transition-colors duration-300 ${isDarkMode ? 'bg-dark-100' : 'bg-white'
        }`}>
        <div className={`absolute inset-0 transition-colors duration-300 ${isDarkMode
            ? 'bg-gradient-to-r from-dark-200/30 to-dark-300/30'
            : 'bg-gradient-to-r from-warm-50/30 to-primary-50/30'
          }`}></div>
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className={`inline-flex items-center rounded-full px-6 py-2 mb-6 transition-colors duration-300 ${isDarkMode
                ? 'bg-gradient-to-r from-warm-800/50 to-accent-800/50 border border-warm-600/30'
                : 'bg-gradient-to-r from-warm-100 to-accent-100'
              }`}>
              <Star className={`w-5 h-5 mr-2 transition-colors duration-300 ${isDarkMode ? 'text-warm-400' : 'text-warm-500'
                }`} />
              <span className={`text-sm font-semibold transition-colors duration-300 ${isDarkMode ? 'text-warm-400' : 'text-accent-700'
                }`}>Customer Success Stories</span>
            </div>
            <h2 className={`text-4xl sm:text-5xl font-bold mb-6 transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-neutral-800'
              }`}>
              Loved by <span className="bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent">Industry Leaders</span>
            </h2>
          </div>

          <div className="relative">
            <div className="flex transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${currentTestimonial * 100}%)` }}>
              {testimonials.map((testimonial, index) => (
                <div key={index} className="w-full flex-shrink-0 px-4">
                  <div className={`backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-2xl border relative overflow-hidden transition-colors duration-300 ${isDarkMode
                      ? 'bg-dark-200/80 border-dark-400/50'
                      : 'bg-white/80 border-white/50'
                    }`}>
                    <div className={`absolute top-6 left-6 text-6xl font-serif transition-colors duration-300 ${isDarkMode ? 'text-primary-400/30' : 'text-primary-200'
                      }`}>"</div>

                    <div className="relative z-10">
                      <div className="flex mb-6 justify-center">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-6 h-6 text-warm-400 fill-current" />
                        ))}
                      </div>

                      <blockquote className={`text-xl md:text-2xl text-center leading-relaxed mb-8 italic transition-colors duration-300 ${isDarkMode ? 'text-dark-700' : 'text-neutral-700'
                        }`}>
                        {testimonial.content}
                      </blockquote>

                      <div className="flex items-center justify-center">
                        <div className="w-16 h-16 bg-gradient-to-r from-primary-400 to-secondary-400 rounded-full flex items-center justify-center text-white font-bold text-xl mr-4 shadow-lg">
                          {testimonial.avatar}
                        </div>
                        <div className="text-left">
                          <div className={`font-bold text-lg transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-neutral-800'
                            }`}>{testimonial.name}</div>
                          <div className="text-primary-500 font-medium">{testimonial.role}</div>
                          <div className={`text-sm transition-colors duration-300 ${isDarkMode ? 'text-dark-600' : 'text-neutral-500'
                            }`}>{testimonial.company}</div>
                        </div>
                      </div>
                    </div>

                    <div className={`absolute bottom-0 right-0 w-32 h-32 rounded-full transform translate-x-16 translate-y-16 transition-colors duration-300 ${isDarkMode
                        ? 'bg-gradient-to-tl from-primary-600/20 to-secondary-600/20'
                        : 'bg-gradient-to-tl from-warm-100 to-primary-100 opacity-50'
                      }`}></div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-center mt-8 space-x-3">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentTestimonial
                      ? 'bg-primary-500 scale-125'
                      : isDarkMode
                        ? 'bg-dark-500 hover:bg-primary-400'
                        : 'bg-neutral-300 hover:bg-primary-400'
                    }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-gradient-to-br from-neutral-900 via-dark-50 to-neutral-900 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-2 h-2 bg-primary-400 rounded-full animate-ping opacity-75"></div>
          <div className="absolute top-40 right-32 w-1 h-1 bg-secondary-400 rounded-full animate-pulse opacity-60"></div>
          <div className="absolute bottom-32 left-1/3 w-1.5 h-1.5 bg-accent-400 rounded-full animate-ping opacity-50" style={{ animationDelay: '2s' }}></div>
          <div className="absolute bottom-20 right-20 w-2 h-2 bg-warm-300 rounded-full animate-pulse opacity-40" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-6 py-2 mb-6">
              <TrendingUp className="w-5 h-5 text-primary-400 mr-2" />
              <span className="text-sm font-semibold text-primary-200">Real Impact, Real Results</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Trusted by <span className="bg-gradient-to-r from-primary-400 to-secondary-400 bg-clip-text text-transparent">Global Leaders</span>
            </h2>
            <p className="text-xl text-neutral-300 max-w-3xl mx-auto">
              Our platform delivers measurable results that drive business growth across industries and continents.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="group text-center">
                <div className="relative bg-white/5 backdrop-blur-sm rounded-3xl p-8 hover:bg-white/10 transition-all duration-500 border border-white/10 hover:border-white/20 hover:shadow-2xl hover:shadow-primary-500/20 transform hover:-translate-y-2">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary-500/10 to-secondary-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  <div className="relative z-10">
                    <div className="text-5xl sm:text-6xl font-bold mb-3 group-hover:scale-110 transition-transform duration-300">
                      <span className="bg-gradient-to-r from-primary-400 via-secondary-400 to-accent-400 bg-clip-text text-transparent animate-pulse">
                        {stat.number}
                      </span>
                    </div>

                    <div className="flex items-center justify-center mb-2">
                      <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center mr-3 group-hover:rotate-12 transition-transform duration-300">
                        <TrendingUp className="w-4 h-4 text-white" />
                      </div>
                      <div className="text-xl font-bold text-white group-hover:text-primary-300 transition-colors">
                        {stat.label}
                      </div>
                    </div>

                    <div className="text-neutral-400 group-hover:text-neutral-300 transition-colors">
                      {stat.subtitle}
                    </div>
                  </div>

                  <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary-500 to-secondary-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 rounded-b-3xl"></div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <button className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:from-primary-600 hover:to-secondary-600 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary-500/30">
              Join These Success Stories
              <ArrowRight className="w-6 h-6 ml-3 inline group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact" className={`py-20 transition-colors duration-300 ${isDarkMode ? 'bg-dark-100' : 'bg-white'
        }`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={`text-3xl sm:text-4xl font-bold mb-4 transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-neutral-700'
              }`}>
              Ready to Transform Your Global Workforce?
            </h2>
            <p className={`text-xl transition-colors duration-300 ${isDarkMode ? 'text-dark-700' : 'text-neutral-600'
              }`}>
              Get in touch with our experts to discuss your specific needs and discover how we can help you scale globally.
            </p>
          </div>

          <div className={`rounded-3xl p-8 md:p-12 transition-colors duration-300 ${isDarkMode
              ? 'bg-gradient-to-br from-dark-200 to-dark-300 border border-dark-400'
              : 'bg-gradient-to-br from-warm-50 to-primary-50'
            }`}>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className={`block text-sm font-semibold mb-2 transition-colors duration-300 ${isDarkMode ? 'text-dark-700' : 'text-neutral-700'
                    }`}>
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className={`w-full px-4 py-3 rounded-lg border focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-colors ${isDarkMode
                        ? 'border-dark-400 bg-dark-200 text-white placeholder-dark-600 focus:bg-dark-100'
                        : 'border-warm-200 bg-white text-neutral-900 placeholder-neutral-500'
                      }`}
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className={`block text-sm font-semibold mb-2 transition-colors duration-300 ${isDarkMode ? 'text-dark-700' : 'text-neutral-700'
                    }`}>
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className={`w-full px-4 py-3 rounded-lg border focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-colors ${isDarkMode
                        ? 'border-dark-400 bg-dark-200 text-white placeholder-dark-600 focus:bg-dark-100'
                        : 'border-warm-200 bg-white text-neutral-900 placeholder-neutral-500'
                      }`}
                    placeholder="Enter your email address"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="company" className={`block text-sm font-semibold mb-2 transition-colors duration-300 ${isDarkMode ? 'text-dark-700' : 'text-neutral-700'
                  }`}>
                  Company Name
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 rounded-lg border focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-colors ${isDarkMode
                      ? 'border-dark-400 bg-dark-200 text-white placeholder-dark-600 focus:bg-dark-100'
                      : 'border-warm-200 bg-white text-neutral-900 placeholder-neutral-500'
                    }`}
                  placeholder="Enter your company name"
                />
              </div>

              <div>
                <label htmlFor="message" className={`block text-sm font-semibold mb-2 transition-colors duration-300 ${isDarkMode ? 'text-dark-700' : 'text-neutral-700'
                  }`}>
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={5}
                  className={`w-full px-4 py-3 rounded-lg border focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-colors resize-none ${isDarkMode
                      ? 'border-dark-400 bg-dark-200 text-white placeholder-dark-600 focus:bg-dark-100'
                      : 'border-warm-200 bg-white text-neutral-900 placeholder-neutral-500'
                    }`}
                  placeholder="Tell us about your global workforce needs..."
                />
              </div>

              <div className="text-center">
                <button
                  type="submit"
                  className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-8 py-4 rounded-lg hover:opacity-90 font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 inline-flex items-center"
                >
                  Send Message
                  <Send className="w-5 h-5 ml-2" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary-500 via-secondary-500 to-accent-500 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-32 h-32 bg-white/10 rounded-full animate-pulse filter blur-xl"></div>
          <div className="absolute bottom-20 right-20 w-40 h-40 bg-white/5 rounded-full animate-ping filter blur-2xl"></div>
          <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-white/15 rounded-full animate-bounce filter blur-lg" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8">
            <div className="inline-flex items-center bg-white/20 backdrop-blur-sm rounded-full px-6 py-2 mb-6">
              <Sparkles className="w-5 h-5 text-white mr-2 animate-spin" style={{ animationDuration: '3s' }} />
              <span className="text-sm font-semibold text-white">Start Your Global Journey Today</span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6 leading-tight">
              Ready to <span className="text-warm-200">Transform</span> Your
              <br />Global Workforce?
            </h2>
            <p className="text-xl text-white/90 mb-8 leading-relaxed max-w-3xl mx-auto">
              Join thousands of companies that trust GlobalHR to manage their worldwide workforce.
              Start hiring, managing, and paying your global team in minutes, not months.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button className="group bg-white text-primary-500 px-10 py-4 rounded-2xl hover:bg-warm-50 font-bold text-lg shadow-2xl hover:shadow-white/25 transform hover:-translate-y-1 transition-all duration-300 min-w-[200px]">
              <span className="flex items-center justify-center">
                Get Started Free
                <ArrowRight className="w-6 h-6 ml-3 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
            <button className="group border-2 border-white text-white px-10 py-4 rounded-2xl hover:bg-white hover:text-primary-500 font-bold text-lg transition-all duration-300 min-w-[200px] hover:shadow-2xl">
              <span className="flex items-center justify-center">
                Book Demo
                <Play className="w-5 h-5 ml-3 group-hover:scale-110 transition-transform" />
              </span>
            </button>
          </div>

          <div className="mt-12 flex flex-wrap justify-center items-center gap-8 opacity-80">
            <div className="flex items-center">
              <Shield className="w-6 h-6 text-white mr-2" />
              <span className="text-white font-medium">Enterprise Security</span>
            </div>
            <div className="flex items-center">
              <Award className="w-6 h-6 text-white mr-2" />
              <span className="text-white font-medium">ISO Certified</span>
            </div>
            <div className="flex items-center">
              <Clock className="w-6 h-6 text-white mr-2" />
              <span className="text-white font-medium">24/7 Support</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-1">
              <div className="flex items-center mb-4">
                <Globe className="w-8 h-8 text-primary-400 mr-3" />
                <span className="text-xl font-bold">GlobalHR</span>
              </div>
              <p className="text-neutral-400 leading-relaxed">
                Empowering companies to build and manage global teams with confidence,
                compliance, and ease.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-neutral-400">
                <li><a href="#" className="hover:text-white transition-colors">HR + Payroll</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Remote Employee Hiring</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Remote Team Hiring</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Compliance Management</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-neutral-400">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Press</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Partners</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Contact</h4>
              <div className="space-y-3 text-neutral-400">
                <div className="flex items-center">
                  <Mail className="w-5 h-5 mr-3" />
                  <span>hello@globalhr.com</span>
                </div>
                <div className="flex items-center">
                  <Phone className="w-5 h-5 mr-3" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="w-5 h-5 mr-3" />
                  <span>San Francisco, CA</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-neutral-800 pt-8 mt-8 text-center text-neutral-400">
            <p>&copy; 2025 GlobalHR. All rights reserved. | Privacy Policy | Terms of Service</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;