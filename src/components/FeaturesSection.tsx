const FeaturesSection = () => {
  const features = [
    {
      icon: 'fas fa-stream',
      title: 'Real-Time Data Streaming',
      description: 'Monitor voltage, current, and power consumption in real-time with sub-second refresh rates.',
      color: 'text-primary'
    },
    {
      icon: 'fas fa-bolt',
      title: 'Voltage & Current Monitoring',
      description: 'Precise measurement of AC parameters with industry-standard accuracy and calibration.',
      color: 'text-secondary'
    },
    {
      icon: 'fas fa-shield-alt',
      title: 'Secure HTTPS Communication',
      description: 'End-to-end encryption ensures your lab data remains protected and confidential.',
      color: 'text-primary'
    },
    {
      icon: 'fas fa-microchip',
      title: 'Custom PCB & Sensor Integration',
      description: 'Professionally designed PCB with high-quality sensors for maximum reliability.',
      color: 'text-secondary'
    }
  ];

  return (
    <section id="features" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Powerful Features for{' '}
            <span className="gradient-primary bg-clip-text text-transparent">
              Modern Labs
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need to monitor and manage your laboratory equipment with confidence
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="glass rounded-2xl p-8 hover-lift group animate-fade-in-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className={`text-4xl ${feature.color} mb-6 group-hover:scale-110 transition-transform`}>
                <i className={feature.icon}></i>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Additional Features Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="glass rounded-2xl p-8 hover-lift">
            <div className="flex items-start space-x-4">
              <div className="text-3xl text-primary">
                <i className="fas fa-chart-line"></i>
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground mb-3">Advanced Analytics</h3>
                <p className="text-muted-foreground mb-4">
                  Historical data analysis, trend prediction, and anomaly detection powered by machine learning algorithms.
                </p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Power consumption trends</li>
                  <li>• Predictive maintenance alerts</li>
                  <li>• Custom reporting dashboards</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="glass rounded-2xl p-8 hover-lift">
            <div className="flex items-start space-x-4">
              <div className="text-3xl text-secondary">
                <i className="fas fa-mobile-alt"></i>
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground mb-3">Mobile-First Design</h3>
                <p className="text-muted-foreground mb-4">
                  Access your monitoring dashboard from any device with our responsive, mobile-optimized interface.
                </p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Cross-platform compatibility</li>
                  <li>• Offline data synchronization</li>
                  <li>• Push notifications</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;