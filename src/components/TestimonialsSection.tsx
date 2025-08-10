const TestimonialsSection = () => {
  const testimonials = [
    {
      name: 'Dr. Sarah Chen',
      role: 'Lab Director, MIT Energy Research',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      quote: 'The ESP32 monitoring system has revolutionized how we track energy consumption in our lab. The real-time data helps us optimize our experiments and reduce costs.',
      rating: 5
    },
    {
      name: 'Prof. Michael Rodriguez',
      role: 'Electrical Engineering, Stanford',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      quote: 'Incredibly accurate measurements and the secure HTTPS communication gives us confidence in our data integrity. Perfect for research-grade applications.',
      rating: 5
    },
    {
      name: 'Dr. Emily Watson',
      role: 'Research Scientist, Tesla Labs',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      quote: 'The custom PCB design is excellent. Easy installation and the mobile dashboard lets me monitor our equipment even when Im not in the lab.',
      rating: 5
    }
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 gradient-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-secondary rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Trusted by{' '}
            <span className="gradient-primary bg-clip-text text-transparent">
              Researchers
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            See what leading scientists and engineers are saying about our monitoring system
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="glass rounded-2xl p-8 hover-lift animate-fade-in-up relative group"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Quote Icon */}
              <div className="absolute -top-4 -left-4 w-12 h-12 gradient-primary rounded-full flex items-center justify-center glow-primary">
                <i className="fas fa-quote-left text-background text-lg"></i>
              </div>

              {/* Stars */}
              <div className="flex space-x-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <i key={i} className="fas fa-star text-secondary"></i>
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-muted-foreground mb-6 italic leading-relaxed">
                "{testimonial.quote}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center space-x-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-primary/30"
                />
                <div>
                  <div className="font-semibold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>

              {/* Hover Glow Effect */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity glow-primary"></div>
            </div>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 glass rounded-2xl p-8">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-foreground mb-2">Used in Leading Institutions</h3>
            <p className="text-muted-foreground">Trusted by researchers worldwide</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
            <div className="text-center opacity-60 hover:opacity-100 transition-opacity">
              <div className="text-2xl font-bold text-foreground">MIT</div>
              <div className="text-sm text-muted-foreground">Energy Research</div>
            </div>
            <div className="text-center opacity-60 hover:opacity-100 transition-opacity">
              <div className="text-2xl font-bold text-foreground">Stanford</div>
              <div className="text-sm text-muted-foreground">Engineering Dept</div>
            </div>
            <div className="text-center opacity-60 hover:opacity-100 transition-opacity">
              <div className="text-2xl font-bold text-foreground">Tesla Labs</div>
              <div className="text-sm text-muted-foreground">R&D Division</div>
            </div>
            <div className="text-center opacity-60 hover:opacity-100 transition-opacity">
              <div className="text-2xl font-bold text-foreground">CalTech</div>
              <div className="text-sm text-muted-foreground">Physics Lab</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;