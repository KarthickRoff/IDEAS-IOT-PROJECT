import dashboardMockup from '@/assets/dashboard-mockup.jpg';

const DemoSection = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, hsl(195 100% 50% / 0.1) 0%, transparent 50%),
                           radial-gradient(circle at 75% 75%, hsl(133 100% 65% / 0.1) 0%, transparent 50%)`
        }}></div>
      </div>

      <div className="container mx-auto px-6 relative">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            See It In{' '}
            <span className="gradient-primary bg-clip-text text-transparent">
              Action
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Experience the power of real-time monitoring with our interactive dashboard preview
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Laptop Frame */}
          <div className="relative animate-fade-in-up">
            <div className="glass rounded-3xl p-8 hover-lift">
              <div className="bg-card rounded-2xl p-4 relative overflow-hidden">
                {/* Dashboard Image */}
                <img 
                  src={dashboardMockup}
                  alt="ESP32 Lab Monitor Dashboard"
                  className="w-full h-auto rounded-lg shadow-2xl"
                />
                
                {/* Animated Overlays */}
                <div className="absolute top-8 right-8 glass rounded-xl p-4 animate-pulse-glow">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-secondary rounded-full animate-pulse"></div>
                    <span className="text-sm font-semibold text-foreground">Live Data</span>
                  </div>
                </div>

                {/* Data Points */}
                <div className="absolute bottom-8 left-8 glass rounded-xl p-4">
                  <div className="text-sm text-muted-foreground mb-1">Current Voltage</div>
                  <div className="text-2xl font-bold text-primary">240.5V</div>
                </div>

                <div className="absolute bottom-8 right-8 glass rounded-xl p-4">
                  <div className="text-sm text-muted-foreground mb-1">Power Consumption</div>
                  <div className="text-2xl font-bold text-secondary">1.2kW</div>
                </div>
              </div>
            </div>

            {/* Feature Callouts */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              <div className="text-center animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-tachometer-alt text-2xl text-background"></i>
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">Real-Time Dashboards</h3>
                <p className="text-muted-foreground">Live updating charts and metrics</p>
              </div>

              <div className="text-center animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-bell text-2xl text-background"></i>
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">Smart Alerts</h3>
                <p className="text-muted-foreground">Automated notifications for anomalies</p>
              </div>

              <div className="text-center animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
                <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-download text-2xl text-background"></i>
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">Data Export</h3>
                <p className="text-muted-foreground">CSV, PDF reports and API access</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DemoSection;