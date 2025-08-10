import heroImage from '@/assets/hero-esp32.jpg';

const HeroSection = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="ESP32 Laboratory Monitoring System"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-background/80"></div>
        <div className="absolute inset-0" style={{ background: 'var(--gradient-glow)' }}></div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-primary/30 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 6}s`,
              animationDuration: `${6 + Math.random() * 4}s`
            }}
          ></div>
        ))}
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6 animate-fade-in-up">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-foreground">
          Monitor Your Lab{' '}
          <span className="gradient-primary bg-clip-text text-transparent">
            Machines
          </span>{' '}
          in Real-Time
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Accurate, secure, and always connected ESP32-based monitoring system 
          for your laboratory equipment
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <button 
            onClick={() => scrollToSection('features')}
            className="btn-hero group"
          >
            <i className="fas fa-rocket mr-2 group-hover:translate-x-1 transition-transform"></i>
            Get Started
          </button>
          
          <button 
            onClick={() => scrollToSection('how-it-works')}
            className="btn-ghost group"
          >
            <i className="fas fa-play mr-2 group-hover:translate-x-1 transition-transform"></i>
            Learn More
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <div className="glass rounded-2xl p-6 hover-lift">
            <div className="text-3xl font-bold text-primary mb-2">24/7</div>
            <div className="text-muted-foreground">Real-time Monitoring</div>
          </div>
          <div className="glass rounded-2xl p-6 hover-lift">
            <div className="text-3xl font-bold text-secondary mb-2">±0.1%</div>
            <div className="text-muted-foreground">Measurement Accuracy</div>
          </div>
          <div className="glass rounded-2xl p-6 hover-lift">
            <div className="text-3xl font-bold text-primary mb-2">HTTPS</div>
            <div className="text-muted-foreground">Secure Communication</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <button 
          onClick={() => scrollToSection('features')}
          className="text-primary text-2xl hover-glow"
        >
          <i className="fas fa-chevron-down"></i>
        </button>
      </div>
    </section>
  );
};

export default HeroSection;