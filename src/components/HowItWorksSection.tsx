const HowItWorksSection = () => {
  const steps = [
    {
      number: '01',
      icon: 'fas fa-sensors',
      title: 'Sensors Collect Parameters',
      description: 'High-precision current and voltage sensors continuously monitor your AC equipment with microsecond accuracy.',
      details: ['Current transformers', 'Voltage dividers', 'Calibrated ADCs']
    },
    {
      number: '02',
      icon: 'fas fa-wifi',
      title: 'ESP32 Encrypts & Transmits',
      description: 'Our custom ESP32 firmware processes sensor data and securely transmits it via WiFi using industry-standard encryption.',
      details: ['TLS 1.3 encryption', 'Real-time processing', 'Automatic reconnection']
    },
    {
      number: '03',
      icon: 'fas fa-chart-area',
      title: 'Dashboard Displays Real-Time',
      description: 'Your web dashboard receives and visualizes the data instantly, providing actionable insights and historical trends.',
      details: ['Live charts', 'Historical analysis', 'Custom alerts']
    }
  ];

  return (
    <section id="how-it-works" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            How It{' '}
            <span className="gradient-primary bg-clip-text text-transparent">
              Works
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Three simple steps to complete lab equipment monitoring
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Timeline */}
          <div className="relative">
            {/* Connection Line */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 gradient-primary rounded-full transform -translate-y-1/2"></div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8">
              {steps.map((step, index) => (
                <div
                  key={index}
                  className="relative animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.3}s` }}
                >
                  {/* Step Card */}
                  <div className="glass rounded-2xl p-8 hover-lift group relative">
                    {/* Step Number */}
                    <div className="absolute -top-4 -right-4 w-12 h-12 gradient-primary rounded-full flex items-center justify-center text-background font-bold text-lg glow-primary">
                      {step.number}
                    </div>

                    {/* Icon */}
                    <div className="w-20 h-20 gradient-dark rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform glow-primary">
                      <i className={`${step.icon} text-3xl text-primary`}></i>
                    </div>

                    {/* Content */}
                    <h3 className="text-2xl font-bold text-foreground mb-4">{step.title}</h3>
                    <p className="text-muted-foreground mb-6">{step.description}</p>

                    {/* Details */}
                    <div className="space-y-2">
                      {step.details.map((detail, detailIndex) => (
                        <div key={detailIndex} className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-secondary rounded-full"></div>
                          <span className="text-sm text-muted-foreground">{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Arrow (Desktop) */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                      <div className="w-8 h-8 bg-background rounded-full flex items-center justify-center glow-primary">
                        <i className="fas fa-arrow-right text-primary"></i>
                      </div>
                    </div>
                  )}

                  {/* Arrow (Mobile) */}
                  {index < steps.length - 1 && (
                    <div className="lg:hidden flex justify-center mt-8">
                      <div className="w-8 h-8 bg-background rounded-full flex items-center justify-center glow-primary">
                        <i className="fas fa-arrow-down text-primary"></i>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Technical Specifications */}
          <div className="mt-20 glass rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-foreground mb-8 text-center">Technical Specifications</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-primary text-2xl mb-2">
                  <i className="fas fa-microchip"></i>
                </div>
                <div className="font-semibold text-foreground">ESP32-WROOM-32</div>
                <div className="text-sm text-muted-foreground">Dual-core processor</div>
              </div>
              <div className="text-center">
                <div className="text-secondary text-2xl mb-2">
                  <i className="fas fa-ruler"></i>
                </div>
                <div className="font-semibold text-foreground">±0.1% Accuracy</div>
                <div className="text-sm text-muted-foreground">Measurement precision</div>
              </div>
              <div className="text-center">
                <div className="text-primary text-2xl mb-2">
                  <i className="fas fa-clock"></i>
                </div>
                <div className="font-semibold text-foreground">100ms</div>
                <div className="text-sm text-muted-foreground">Update interval</div>
              </div>
              <div className="text-center">
                <div className="text-secondary text-2xl mb-2">
                  <i className="fas fa-thermometer-half"></i>
                </div>
                <div className="font-semibold text-foreground">-40°C to 85°C</div>
                <div className="text-sm text-muted-foreground">Operating range</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;