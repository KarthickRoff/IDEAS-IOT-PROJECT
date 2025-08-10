const AboutSection = () => {
  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Born from{' '}
              <span className="gradient-primary bg-clip-text text-transparent">
                Real Need
              </span>
            </h2>
            
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Our ESP32 monitoring system was developed after experiencing the frustration of 
              unreliable lab equipment monitoring firsthand. Traditional solutions were either 
              too expensive, too complex, or simply didn't provide the accuracy needed for 
              research-grade applications.
            </p>

            <div className="space-y-6 mb-8">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 gradient-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <i className="fas fa-lightbulb text-background text-sm"></i>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Innovation-Driven</h3>
                  <p className="text-muted-foreground">
                    We leverage cutting-edge ESP32 technology combined with custom PCB design 
                    to deliver unmatched performance at an accessible price point.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <i className="fas fa-users text-background text-sm"></i>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Research-Focused</h3>
                  <p className="text-muted-foreground">
                    Built by researchers, for researchers. Every feature is designed with 
                    scientific accuracy and reliability as the top priority.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 gradient-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <i className="fas fa-shield-alt text-background text-sm"></i>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Security First</h3>
                  <p className="text-muted-foreground">
                    Your research data is precious. We implement military-grade encryption 
                    and security protocols to keep your information safe.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="btn-hero group">
                <i className="fas fa-envelope mr-2 group-hover:translate-x-1 transition-transform"></i>
                Get In Touch
              </button>
              <button className="btn-ghost group">
                <i className="fas fa-download mr-2 group-hover:translate-x-1 transition-transform"></i>
                Download Specs
              </button>
            </div>
          </div>

          {/* Visual Content */}
          <div className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <div className="relative">
              {/* Main Image Container */}
              <div className="glass rounded-3xl p-8 hover-lift">
                <div className="gradient-dark rounded-2xl p-8 relative overflow-hidden">
                  {/* Animated Circuit Pattern */}
                  <div className="absolute inset-0 opacity-20">
                    <svg className="w-full h-full" viewBox="0 0 400 300">
                      <defs>
                        <linearGradient id="circuitGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="hsl(195 100% 50%)" />
                          <stop offset="100%" stopColor="hsl(133 100% 65%)" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M50 50 L150 50 L150 100 L250 100 L250 150 L350 150"
                        stroke="url(#circuitGradient)"
                        strokeWidth="2"
                        fill="none"
                        className="animate-float"
                      />
                      <circle cx="150" cy="50" r="4" fill="hsl(195 100% 50%)" className="animate-pulse" />
                      <circle cx="150" cy="100" r="4" fill="hsl(133 100% 65%)" className="animate-pulse" style={{ animationDelay: '0.5s' }} />
                      <circle cx="250" cy="100" r="4" fill="hsl(195 100% 50%)" className="animate-pulse" style={{ animationDelay: '1s' }} />
                      <circle cx="250" cy="150" r="4" fill="hsl(133 100% 65%)" className="animate-pulse" style={{ animationDelay: '1.5s' }} />
                    </svg>
                  </div>

                  {/* ESP32 Representation */}
                  <div className="relative z-10 text-center">
                    <div className="w-32 h-32 gradient-primary rounded-2xl mx-auto mb-6 flex items-center justify-center animate-float glow-primary">
                      <i className="fas fa-microchip text-4xl text-background"></i>
                    </div>
                    <h3 className="text-2xl font-bold text-foreground mb-4">ESP32-Powered</h3>
                    <p className="text-muted-foreground">
                      Custom firmware optimized for laboratory environments
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Stats */}
              <div className="absolute -top-4 -right-4 glass rounded-xl p-4 animate-pulse-glow">
                <div className="text-sm text-muted-foreground">Deployments</div>
                <div className="text-2xl font-bold text-primary">500+</div>
              </div>

              <div className="absolute -bottom-4 -left-4 glass rounded-xl p-4 animate-pulse-glow" style={{ animationDelay: '1s' }}>
                <div className="text-sm text-muted-foreground">Accuracy</div>
                <div className="text-2xl font-bold text-secondary">99.9%</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;