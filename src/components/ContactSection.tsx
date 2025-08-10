import { useState } from 'react';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    message: ''
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validateField = (name: string, value: string) => {
    switch (name) {
      case 'name':
        return value.length < 2 ? 'Name must be at least 2 characters' : '';
      case 'email':
        return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? 'Please enter a valid email' : '';
      case 'organization':
        return value.length < 2 ? 'Organization name is required' : '';
      case 'message':
        return value.length < 10 ? 'Message must be at least 10 characters' : '';
      default:
        return '';
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Real-time validation
    const error = validateField(name, value);
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate all fields
    const newErrors: { [key: string]: string } = {};
    Object.entries(formData).forEach(([key, value]) => {
      const error = validateField(key, value);
      if (error) newErrors[key] = error;
    });
    
    setErrors(newErrors);
    
    if (Object.keys(newErrors).length === 0) {
      // Form is valid - here you would typically send the data
      console.log('Form submitted:', formData);
      alert('Thank you! We\'ll get back to you soon.');
      setFormData({ name: '', email: '', organization: '', message: '' });
    }
  };

  return (
    <section id="contact" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Let's{' '}
            <span className="gradient-primary bg-clip-text text-transparent">
              Connect
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Ready to revolutionize your lab monitoring? Get in touch and we'll help you get started.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div className="animate-fade-in-up">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-foreground">Name *</label>
                  <div className="relative">
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full glass rounded-xl px-4 py-3 text-foreground placeholder-muted-foreground border-2 transition-all focus:outline-none focus:glow-primary ${
                        errors.name ? 'border-destructive' : 'border-transparent focus:border-primary'
                      }`}
                      placeholder="Your full name"
                    />
                    <i className="fas fa-user absolute right-4 top-1/2 transform -translate-y-1/2 text-muted-foreground"></i>
                  </div>
                  {errors.name && <p className="text-destructive text-sm">{errors.name}</p>}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-foreground">Email *</label>
                  <div className="relative">
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full glass rounded-xl px-4 py-3 text-foreground placeholder-muted-foreground border-2 transition-all focus:outline-none focus:glow-primary ${
                        errors.email ? 'border-destructive' : 'border-transparent focus:border-primary'
                      }`}
                      placeholder="your.email@domain.com"
                    />
                    <i className="fas fa-envelope absolute right-4 top-1/2 transform -translate-y-1/2 text-muted-foreground"></i>
                  </div>
                  {errors.email && <p className="text-destructive text-sm">{errors.email}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground">Organization *</label>
                <div className="relative">
                  <input
                    type="text"
                    name="organization"
                    value={formData.organization}
                    onChange={handleChange}
                    className={`w-full glass rounded-xl px-4 py-3 text-foreground placeholder-muted-foreground border-2 transition-all focus:outline-none focus:glow-primary ${
                      errors.organization ? 'border-destructive' : 'border-transparent focus:border-primary'
                    }`}
                    placeholder="University, Company, or Research Institute"
                  />
                  <i className="fas fa-building absolute right-4 top-1/2 transform -translate-y-1/2 text-muted-foreground"></i>
                </div>
                {errors.organization && <p className="text-destructive text-sm">{errors.organization}</p>}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground">Message *</label>
                <div className="relative">
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    className={`w-full glass rounded-xl px-4 py-3 text-foreground placeholder-muted-foreground border-2 transition-all focus:outline-none focus:glow-primary resize-none ${
                      errors.message ? 'border-destructive' : 'border-transparent focus:border-primary'
                    }`}
                    placeholder="Tell us about your lab monitoring needs, number of devices, and any specific requirements..."
                  />
                  <i className="fas fa-comment absolute right-4 top-4 text-muted-foreground"></i>
                </div>
                {errors.message && <p className="text-destructive text-sm">{errors.message}</p>}
              </div>

              <button type="submit" className="w-full btn-hero group">
                <i className="fas fa-paper-plane mr-2 group-hover:translate-x-1 transition-transform"></i>
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <div className="glass rounded-2xl p-8 h-full">
              <h3 className="text-2xl font-bold text-foreground mb-8">Get in Touch</h3>
              
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                    <i className="fas fa-envelope text-background"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Email</h4>
                    <p className="text-muted-foreground">contact@esp32monitor.com</p>
                    <p className="text-sm text-muted-foreground">Response within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center flex-shrink-0">
                    <i className="fas fa-phone text-background"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Phone</h4>
                    <p className="text-muted-foreground">+1 (555) 123-4567</p>
                    <p className="text-sm text-muted-foreground">Mon-Fri 9AM-6PM PST</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                    <i className="fas fa-map-marker-alt text-background"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Location</h4>
                    <p className="text-muted-foreground">Silicon Valley, CA</p>
                    <p className="text-sm text-muted-foreground">Available worldwide</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center flex-shrink-0">
                    <i className="fas fa-clock text-background"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Support</h4>
                    <p className="text-muted-foreground">24/7 Technical Support</p>
                    <p className="text-sm text-muted-foreground">For critical lab operations</p>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="mt-8 glass rounded-xl p-6 text-center">
                <div className="text-4xl text-primary mb-4">
                  <i className="fas fa-globe-americas"></i>
                </div>
                <h4 className="font-semibold text-foreground mb-2">Global Reach</h4>
                <p className="text-sm text-muted-foreground">
                  Serving research institutions across 25+ countries
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;