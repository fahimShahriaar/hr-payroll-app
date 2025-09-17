import React from 'react';
import {
  Users,
  Globe,
  UserCheck,
  Building2,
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
  Send
} from 'lucide-react';

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({ name: '', email: '', company: '', message: '' });
  };

  const services = [
    {
      icon: <Building2 className="w-8 h-8 text-primary-600" />,
      title: "HR + Payroll",
      description: "Streamline your global workforce management with compliant payroll processing, benefits administration, and HR operations in 150+ countries.",
      benefits: ["Global compliance", "Automated payroll", "Benefits management", "Tax handling"]
    },
    {
      icon: <UserCheck className="w-8 h-8 text-primary-600" />,
      title: "Remote Employee Hiring",
      description: "Hire top talent anywhere in the world without setting up legal entities. We handle contracts, compliance, and onboarding seamlessly.",
      benefits: ["No legal entity needed", "Compliant contracts", "Quick onboarding", "Local expertise"]
    },
    {
      icon: <Users className="w-8 h-8 text-primary-600" />,
      title: "Remote Team Hiring",
      description: "Scale your remote teams rapidly with our end-to-end hiring solution. From sourcing to onboarding, we make global team building effortless.",
      benefits: ["Faster scaling", "Quality sourcing", "Team integration", "Ongoing support"]
    }
  ];

  const stats = [
    { number: "75%", label: "Faster Hiring", subtitle: "vs traditional methods" },
    { number: "40%", label: "Cost Savings", subtitle: "on HR operations" },
    { number: "150+", label: "Countries", subtitle: "supported globally" },
    { number: "99.9%", label: "Compliance Rate", subtitle: "across all regions" }
  ];

  const keyFeatures = [
    {
      icon: <Shield className="w-6 h-6 text-primary-600" />, label: "Global Compliance"
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-primary-600" />, label: "Fast Onboarding"
    },
    {
      icon: <Clock className="w-6 h-6 text-primary-600" />, label: "24/7 Support"
    },
    {
      icon: <UserCheck className="w-6 h-6 text-primary-600" />, label: "No Legal Entity Needed"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b border-neutral-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Globe className="w-8 h-8 text-primary-600 mr-3" />
              <span className="text-xl font-bold text-neutral-900">GlobalHR</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <a href="#" className="text-primary-600 font-medium">Home</a>
                <a href="#services" className="text-neutral-700 hover:text-primary-600 transition-colors">Services</a>
                <a href="#" className="text-neutral-700 hover:text-primary-600 transition-colors">About</a>
                <a href="#contact" className="text-neutral-700 hover:text-primary-600 transition-colors">Contact</a>
              </div>
            </div>

            <div className="hidden md:block">
              <button className="bg-gradient-primary text-white px-6 py-2 rounded-lg hover:opacity-90 transition-all font-medium">
                Get Started
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-neutral-700 hover:text-primary-600"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-neutral-100">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <a href="#" className="block px-3 py-2 text-primary-600 font-medium">Home</a>
              <a href="#services" className="block px-3 py-2 text-neutral-700 hover:text-primary-600">Services</a>
              <a href="#" className="block px-3 py-2 text-neutral-700 hover:text-primary-600">About</a>
              <a href="#contact" className="block px-3 py-2 text-neutral-700 hover:text-primary-600">Contact</a>
              <div className="px-3 py-2">
                {/* <button className="w-full bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors font-medium"> */}
                <button className="w-full bg-gradient-primary text-white px-6 py-2 rounded-lg hover:opacity-90 transition-all font-medium">
                  Get Started
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-secondary-50 min-h-[95vh] flex flex-col justify-center relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 mb-6 leading-tight">
              Simplify Global HR &amp;
              <span className="text-gradient-primary"> Remote Hiring</span>
            </h1>
            <p className="text-xl sm:text-2xl text-neutral-600 mb-8 leading-relaxed">
              Power your global workforce with compliant HR solutions, seamless payroll processing,
              and rapid remote hiring across 150+ countries.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              {/* bg-gradient-primary text-white px-6 py-2 rounded-lg hover:opacity-90 transition-all font-medium */}
              {/* <button className="bg-primary-600 text-white px-8 py-4 rounded-lg hover:bg-primary-700 transition-colors font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"> */}
              <button className="bg-gradient-primary text-white px-8 py-4 rounded-lg hover:opacity-90 font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200">
                Start Hiring Globally
                <ArrowRight className="w-5 h-5 ml-2 inline" />
              </button>
              <button className="border-2 border-neutral-300 text-neutral-700 px-8 py-4 rounded-lg hover:border-primary-600 hover:text-primary-600 transition-colors font-semibold text-lg">
                Schedule Demo
              </button>
            </div>

            {/* Key Features Row */}
            <div className="mt-10 flex flex-wrap justify-center gap-6">
              {keyFeatures.map((feature, idx) => (
                <div
                  key={idx}
                  className="flex items-center bg-white/80 rounded-xl shadow border border-neutral-100 px-5 py-3 gap-3 min-w-[180px] hover:shadow-md transition-all"
                >
                  {feature.icon}
                  <span className="text-base font-medium text-neutral-800">{feature.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="flex flex-col items-center">
            <span className="text-sm text-neutral-600 mb-2 font-medium">Scroll to explore</span>
            <div className="w-6 h-10 border-2 border-neutral-400 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-neutral-600 rounded-full mt-2 animate-pulse"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 mb-4">
              Three Ways We Power Your Global Team
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              From payroll processing to remote team scaling, we provide comprehensive solutions
              that eliminate complexity and ensure compliance.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-sm border border-neutral-100 hover:shadow-lg hover:border-primary-200 transition-all duration-300 group"
              >
                <div className="mb-6 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-neutral-900 mb-4">{service.title}</h3>
                <p className="text-neutral-600 mb-6 leading-relaxed">{service.description}</p>
                <div className="space-y-3">
                  {service.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-secondary-500 mr-3 flex-shrink-0" />
                      <span className="text-neutral-700">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 mb-4">
              Trusted by Growing Companies Worldwide
            </h2>
            <p className="text-xl text-neutral-600">
              Our platform delivers measurable results that drive business growth
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <div className="text-4xl sm:text-5xl font-bold text-gradient-primary mb-2 group-hover:scale-110 transition-transform duration-300">
                    {stat.number}
                  </div>
                  <div className="text-xl font-semibold text-neutral-900 mb-1">{stat.label}</div>
                  <div className="text-neutral-600">{stat.subtitle}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 mb-4">
              Ready to Transform Your Global Workforce?
            </h2>
            <p className="text-xl text-neutral-600">
              Get in touch with our experts to discuss your specific needs and discover how we can help you scale globally.
            </p>
          </div>

          <div className="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-3xl p-8 md:p-12">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-neutral-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-neutral-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-colors bg-white"
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-neutral-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-neutral-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-colors bg-white"
                    placeholder="Enter your email address"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="company" className="block text-sm font-semibold text-neutral-700 mb-2">
                  Company Name
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-lg border border-neutral-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-colors bg-white"
                  placeholder="Enter your company name"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-neutral-700 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg border border-neutral-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-colors bg-white resize-none"
                  placeholder="Tell us about your global workforce needs..."
                />
              </div>

              <div className="text-center">
                <button
                  type="submit"
                  className="bg-gradient-primary text-white px-8 py-4 rounded-lg hover:opacity-90 font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 inline-flex items-center"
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
      <section className="py-20 bg-gradient-to-br from-primary-50 to-secondary-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-600 mb-6">
            Ready to Scale Your Global Team?
          </h2>
          <p className="text-xl text-neutral-600 mb-8 leading-relaxed">
            Join hundreds of companies that trust GlobalHR to manage their worldwide workforce.
            Start hiring, managing, and paying your global team in minutes, not months.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-white text-primary-600 px-8 py-4 rounded-lg hover:bg-neutral-50 font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200">
              Get Started Today
              <ArrowRight className="w-5 h-5 ml-2 inline" />
            </button>
            <button className="bg-white text-primary-600 px-8 py-4 rounded-lg hover:bg-neutral-50 font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200">
              Schedule Consultation
            </button>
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