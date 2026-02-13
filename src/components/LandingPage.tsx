import { useState, useEffect, useRef } from 'react';
import { Home, Users, ImageIcon, HelpCircle, Mail, Shield, Award, Clock, CheckCircle, ArrowRight, Phone, MapPin } from 'lucide-react';
import companyLogo from 'figma:asset/7f3903323aa5c33f1926c704449e10e613df3397.png';
import heroBackground from 'figma:asset/4ce4234bf3f96db9210783a853561eed4bbe838f.png';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface LandingPageProps {
  onApplyClick: () => void;
  onLoginClick: () => void;
}

export function LandingPage({ onApplyClick, onLoginClick }: LandingPageProps) {
  const [activeSection, setActiveSection] = useState('home');
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // Refs for each section
  const homeRef = useRef<HTMLDivElement>(null);
  const ourStoryRef = useRef<HTMLDivElement>(null);
  const clientsRef = useRef<HTMLDivElement>(null);
  const faqsRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  const carouselImages = [
    "https://images.unsplash.com/photo-1761519609249-c0ca325f81db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWN1cml0eSUyMGNvbXBhbnklMjBzZXJ2aWNlc3xlbnwxfHx8fDE3NjI0NTM3NTZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1652148555073-4b1d2ecd664c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWN1cml0eSUyMHRlYW0lMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzYyNDUzNzU2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1760289028671-a31aa6da7ae7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidWlsZGluZyUyMHNlY3VyaXR5JTIwcGF0cm9sfGVufDF8fHx8MTc2MjQ1Mzc1Nnww&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1652148555073-4b1d2ecd664c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBzZWN1cml0eSUyMGd1YXJkfGVufDF8fHx8MTc2MjQ1Mzc1N3ww&ixlib=rb-4.1.0&q=80&w=1080",
  ];

  // Auto-advance carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev === carouselImages.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Smooth scroll to section
  const scrollToSection = (sectionId: string) => {
    const refs: Record<string, React.RefObject<HTMLDivElement>> = {
      home: homeRef,
      'our-story': ourStoryRef,
      clients: clientsRef,
      faqs: faqsRef,
      contact: contactRef,
    };
    
    refs[sectionId]?.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveSection(sectionId);
  };

  // Intersection Observer to track active section
  useEffect(() => {
    const options = {
      root: null,
      rootMargin: '-50% 0px -50% 0px',
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, options);

    const sections = [homeRef, ourStoryRef, clientsRef, faqsRef, contactRef];
    sections.forEach((ref) => {
      if (ref.current) observer.observe(ref.current);
    });

    return () => {
      sections.forEach((ref) => {
        if (ref.current) observer.unobserve(ref.current);
      });
    };
  }, []);

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'our-story', label: 'Our Story', icon: ImageIcon },
    { id: 'clients', label: 'Clients', icon: Users },
    { id: 'faqs', label: 'FAQs', icon: HelpCircle },
    { id: 'contact', label: 'Contact', icon: Mail },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Modern Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center gap-3 flex-shrink-0">
              <img src={companyLogo} alt="Jamila & Co. Logo" className="w-12 h-12 object-contain" />
              <span className="text-[#1d1912] text-lg lg:text-xl font-bold whitespace-nowrap hidden sm:block">
                Jamila & Co. Security Services
              </span>
              <span className="text-[#1d1912] text-base font-bold sm:hidden">
                Jamila & Co.
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex gap-8 items-center ml-auto">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-base font-medium transition-colors duration-200 ${
                    activeSection === item.id
                      ? 'text-[#d2a63c]'
                      : 'text-[#4a4338] hover:text-[#d2a63c]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button 
                onClick={onApplyClick}
                className="bg-[#d2a63c] hover:bg-[#c39640] text-white px-6 py-2.5 rounded-lg transition-all duration-200 font-medium shadow-sm hover:shadow-md"
              >
                Apply Now
              </button>
              <button 
                onClick={onLoginClick}
                className="bg-[#d2a63c] hover:bg-[#c39640] text-white px-6 py-2.5 rounded-lg transition-all duration-200 font-medium shadow-sm hover:shadow-md"
              >
                Login
              </button>
            </div>

            {/* Mobile Navigation */}
            <div className="flex lg:hidden gap-2 items-center ml-auto">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`p-2 rounded-lg transition-colors ${
                      activeSection === item.id
                        ? 'bg-[#d2a63c] text-white'
                        : 'text-[#4a4338] hover:bg-gray-100'
                    }`}
                    title={item.label}
                  >
                    <Icon className="w-5 h-5" />
                  </button>
                );
              })}
              <button 
                onClick={onApplyClick}
                className="bg-[#d2a63c] hover:bg-[#c39640] text-white px-3 py-2 rounded-lg transition-all text-sm font-medium"
              >
                Apply
              </button>
              <button 
                onClick={onLoginClick}
                className="bg-[#d2a63c] hover:bg-[#c39640] text-white px-3 py-2 rounded-lg transition-all text-sm font-medium"
              >
                Login
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Scrollable Content */}
      <div className="pt-20">
        {/* HOME Section - Hero */}
        <section
          id="home"
          ref={homeRef}
          className="relative min-h-screen flex items-center"
          style={{
            backgroundImage: `url(${heroBackground})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        >
          {/* Gradient Overlay - Black to Golden */}
          <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-[#1d1912]/70 to-[#d2a63c]/60" />
          
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div className="text-white">
                <div className="inline-block bg-[#d2a63c]/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-[#d2a63c]/30">
                  <span className="text-sm font-semibold text-[#d2a63c]">Professional Security Solutions</span>
                </div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                  Your Peace of Mind is Our Priority
                </h1>
                <p className="text-lg lg:text-xl mb-8 text-white/90 leading-relaxed">
                  We firmly believe that the security service industry is an ever-evolving need due to fast-changing times. 
                  Every property, business, or person entrusted to us represents years of persistence, passion, and determination.
                </p>
                <div className="flex flex-wrap gap-4">
                  <button 
                    onClick={onApplyClick}
                    className="w-full sm:w-auto bg-[#d2a63c] hover:bg-[#c39640] text-white px-10 py-4 rounded-xl font-semibold text-lg transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-3 group"
                  >
                    <Shield className="w-5 h-5" />
                    <span>Apply Now</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button 
                    onClick={() => scrollToSection('our-story')}
                    className="w-full sm:w-auto bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white px-8 py-4 rounded-xl font-semibold hover:bg-white/20 transition-all"
                  >
                    Learn More
                  </button>
                </div>
              </div>

              {/* Right Content - Stats */}
              <div className="grid grid-cols-2 gap-6">
                {/* Stats removed from here - moved to Clients section */}
              </div>
            </div>
          </div>
        </section>

        {/* OUR STORY Section */}
        <section
          id="our-story"
          ref={ourStoryRef}
          className="py-20 lg:py-32 bg-gray-50"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold text-[#1d1912] mb-4">
                Our Story
              </h2>
              <p className="text-xl text-[#4a4338] max-w-3xl mx-auto">
                Discover our journey of excellence in security services, protecting what matters most to you.
              </p>
            </div>

            <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
              {/* Carousel */}
              <div className="relative h-[400px] lg:h-[600px]">
                <img
                  src={carouselImages[currentSlide]}
                  alt={`Security Services ${currentSlide + 1}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                
                {/* Slide Indicators */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
                  {carouselImages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      className={`h-2 rounded-full transition-all ${
                        index === currentSlide ? 'bg-[#d2a63c] w-8' : 'bg-white/50 w-2'
                      }`}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>
              </div>

              <div className="p-8 lg:p-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="text-center lg:text-left">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-[#d2a63c]/10 rounded-full mb-4">
                      <Shield className="w-8 h-8 text-[#d2a63c]" />
                    </div>
                    <h3 className="text-xl font-bold text-[#1d1912] mb-2">Enhanced Security</h3>
                    <p className="text-[#4a4338]">
                      Real-time monitoring and rapid response ensure your safety at all times.
                    </p>
                  </div>
                  <div className="text-center lg:text-left">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-[#d2a63c]/10 rounded-full mb-4">
                      <Clock className="w-8 h-8 text-[#d2a63c]" />
                    </div>
                    <h3 className="text-xl font-bold text-[#1d1912] mb-2">Professional Team</h3>
                    <p className="text-[#4a4338]">
                      Highly trained security personnel with extensive backgrounds in protection services.
                    </p>
                  </div>
                  <div className="text-center lg:text-left">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-[#d2a63c]/10 rounded-full mb-4">
                      <Award className="w-8 h-8 text-[#d2a63c]" />
                    </div>
                    <h3 className="text-xl font-bold text-[#1d1912] mb-2">Trusted Service</h3>
                    <p className="text-[#4a4338]">
                      Proven track record of excellence with comprehensive security solutions.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CLIENTS Section */}
        <section
          id="clients"
          ref={clientsRef}
          className="py-20 lg:py-32 bg-white"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold text-[#1d1912] mb-4">
                Trusted by Leading Institutions
              </h2>
              <p className="text-xl text-[#4a4338] max-w-3xl mx-auto">
                Join hundreds of organizations using our security services
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              {[
                { 
                  title: 'Corporate Offices', 
                  desc: 'Fortune 500 companies trust us with their security needs',
                  image: 'https://images.unsplash.com/photo-1704423846283-f92ff6badea3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBvZmZpY2UlMjBidWlsZGluZ3xlbnwxfHx8fDE3NjI0MjgxNjB8MA&ixlib=rb-4.1.0&q=80&w=1080'
                },
                { 
                  title: 'Residential Communities', 
                  desc: 'Securing neighborhoods and keeping families safe',
                  image: 'https://images.unsplash.com/photo-1762344692868-1d302fc3c4fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXNpZGVudGlhbCUyMGNvbW11bml0eSUyMGhvbWVzfGVufDF8fHx8MTc2MjQ5NDc1N3ww&ixlib=rb-4.1.0&q=80&w=1080'
                },
                { 
                  title: 'Educational Institutions', 
                  desc: 'Protecting students and staff in learning environments',
                  image: 'https://images.unsplash.com/photo-1759889392317-596136db1982?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZHVjYXRpb25hbCUyMGluc3RpdHV0aW9uJTIwY2FtcHVzfGVufDF8fHx8MTc2MjQ5NDc1OHww&ixlib=rb-4.1.0&q=80&w=1080'
                },
                { 
                  title: 'Healthcare Facilities', 
                  desc: 'Specialized security for hospitals and medical centers',
                  image: 'https://images.unsplash.com/photo-1710074213379-2a9c2653046a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwaG9zcGl0YWwlMjBmYWNpbGl0eXxlbnwxfHx8fDE3NjI0OTQ3NTh8MA&ixlib=rb-4.1.0&q=80&w=1080'
                },
                { 
                  title: 'Retail Centers', 
                  desc: 'Comprehensive protection for shopping malls and stores',
                  image: 'https://images.unsplash.com/photo-1559133131-da8690ddd6dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaG9wcGluZyUyMG1hbGwlMjByZXRhaWx8ZW58MXx8fHwxNzYyNDgxNDgyfDA&ixlib=rb-4.1.0&q=80&w=1080'
                },
                { 
                  title: 'Government Buildings', 
                  desc: 'High-security solutions for public sector facilities',
                  image: 'https://images.unsplash.com/photo-1662728132385-11fee9b3db9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3Zlcm5tZW50JTIwYnVpbGRpbmclMjBhcmNoaXRlY3R1cmV8ZW58MXx8fHwxNzYyNDk0NzU5fDA&ixlib=rb-4.1.0&q=80&w=1080'
                },
              ].map((client, idx) => (
                <div 
                  key={idx} 
                  className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
                >
                  <div className="relative h-56 overflow-hidden">
                    <ImageWithFallback 
                      src={client.image} 
                      alt={client.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-[#1d1912] mb-2">{client.title}</h3>
                    <p className="text-[#4a4338]">{client.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
              <div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-shadow">
                <Shield className="w-12 h-12 text-[#d2a63c] mx-auto mb-4" />
                <div className="text-4xl font-bold text-[#1d1912] text-center mb-2">24/7</div>
                <div className="text-[#4a4338] font-medium text-center">Security Coverage</div>
              </div>
              <div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-shadow">
                <Award className="w-12 h-12 text-[#d2a63c] mx-auto mb-4" />
                <div className="text-4xl font-bold text-[#1d1912] text-center mb-2">15+</div>
                <div className="text-[#4a4338] font-medium text-center">Years Experience</div>
              </div>
              <div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-shadow">
                <Users className="w-12 h-12 text-[#d2a63c] mx-auto mb-4" />
                <div className="text-4xl font-bold text-[#1d1912] text-center mb-2">500+</div>
                <div className="text-[#4a4338] font-medium text-center">Satisfied Clients</div>
              </div>
              <div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-shadow">
                <CheckCircle className="w-12 h-12 text-[#d2a63c] mx-auto mb-4" />
                <div className="text-4xl font-bold text-[#1d1912] text-center mb-2">98%</div>
                <div className="text-[#4a4338] font-medium text-center">Client Retention</div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQS Section */}
        <section
          id="faqs"
          ref={faqsRef}
          className="py-20 lg:py-32 relative overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #f8f5ed 0%, #fef9ec 50%, #f5edd8 100%)',
          }}
        >
          {/* Decorative Elements */}
          <div className="absolute top-0 left-0 w-96 h-96 bg-[#d2a63c]/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#d2a63c]/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
          
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="inline-block bg-gradient-to-r from-[#d2a63c] to-[#c9a04d] text-transparent bg-clip-text mb-2">
                <HelpCircle className="w-12 h-12 mx-auto mb-3 text-[#d2a63c]" />
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-[#1d1912] mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-xl text-[#4a4338]">
                Have questions? We're here to help
              </p>
            </div>

            <div className="space-y-6">
              {[
                { 
                  q: 'What types of security services do you provide?', 
                  a: 'We offer comprehensive security solutions including on-site guards, surveillance systems, mobile patrols, executive protection, and customized security plans tailored to your specific needs.',
                  icon: Shield
                },
                { 
                  q: 'How experienced are your security personnel?', 
                  a: 'All our security professionals undergo rigorous training and background verification. Many have backgrounds in law enforcement or military service with years of field experience in various security scenarios.',
                  icon: Award
                },
                { 
                  q: 'Do you provide 24/7 security services?', 
                  a: 'Yes, we offer round-the-clock protection 365 days a year to ensure your assets, property, and people are always secure and monitored by our professional team.',
                  icon: Clock
                },
                { 
                  q: 'How do I request a security consultation?', 
                  a: 'Contact us through our website, email us at info@jci.com.ph, or call our office at (02) 70892386 to schedule a free consultation with our security experts.',
                  icon: Phone
                },
                { 
                  q: 'Are your security services customizable?', 
                  a: 'Absolutely! We work closely with each client to develop tailored security solutions that meet their unique requirements, budget, and risk profile for maximum protection.',
                  icon: CheckCircle
                },
              ].map((faq, idx) => {
                const IconComponent = faq.icon;
                return (
                  <div 
                    key={idx} 
                    className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border-l-4 border-[#d2a63c] hover:border-l-8"
                  >
                    <div className="p-8">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 bg-gradient-to-br from-[#d2a63c] to-[#c9a04d] rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-md">
                            <IconComponent className="w-6 h-6 text-white" />
                          </div>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-[#1d1912] mb-3 group-hover:text-[#d2a63c] transition-colors">
                            {faq.q}
                          </h3>
                          <p className="text-[#4a4338] leading-relaxed">
                            {faq.a}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="h-1 bg-gradient-to-r from-[#d2a63c] via-[#c9a04d] to-[#d2a63c] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CONTACT Section */}
        <section
          id="contact"
          ref={contactRef}
          className="py-20 lg:py-32 bg-white"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold text-[#1d1912] mb-4">
                Contact Us
              </h2>
              <p className="text-xl text-[#4a4338]">
                Have questions or need assistance? Fill out the form below and we'll get back to you soon
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
              {/* Contact Cards */}
              <div className="bg-gray-50 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-[#d2a63c] rounded-full mb-4">
                  <Phone className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-[#1d1912] mb-2">Call Us</h3>
                <p className="text-[#4a4338] text-lg">(02) 70892386</p>
              </div>

              <div className="bg-gray-50 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-[#d2a63c] rounded-full mb-4">
                  <Mail className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-[#1d1912] mb-2">Email Us</h3>
                <p className="text-[#4a4338] text-lg break-all">info@jci.com.ph</p>
              </div>

              <div className="bg-gray-50 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-[#d2a63c] rounded-full mb-4">
                  <MapPin className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-[#1d1912] mb-2">Visit Us</h3>
                <p className="text-[#4a4338] text-lg">81 JCI Corporate Centre Lantana St., Cubao, Quezon City</p>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-[#1d1912] py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
              <div className="flex items-center gap-3">
                <img src={companyLogo} alt="Logo" className="w-12 h-12 object-contain" />
                <span className="text-white text-xl font-bold">
                  Jamila & Co. Security Services
                </span>
              </div>
              
              {/* Social Media */}
              <div className="flex gap-4">
                <button 
                  className="w-10 h-10 bg-[#d2a63c] hover:bg-[#c39640] rounded-full flex items-center justify-center transition-colors"
                  aria-label="Facebook"
                >
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </button>
                <button 
                  className="w-10 h-10 bg-[#d2a63c] hover:bg-[#c39640] rounded-full flex items-center justify-center transition-colors"
                  aria-label="YouTube"
                >
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </button>
                <button 
                  className="w-10 h-10 bg-[#d2a63c] hover:bg-[#c39640] rounded-full flex items-center justify-center transition-colors"
                  aria-label="Instagram"
                >
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </button>
              </div>
            </div>
            
            <div className="border-t border-gray-700 pt-8 text-center">
              <p className="text-gray-400 text-sm mb-2">
                81 JCI Corporate Centre Lantana St., Cubao, Quezon City | info@jci.com.ph | (02) 70892386
              </p>
              <p className="text-gray-500 text-sm">
                &copy; {new Date().getFullYear()} Jamila & Co. Security Services, Inc. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}