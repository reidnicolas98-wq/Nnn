import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Image } from '@/components/ui/image';
import { Globe, CheckCircle, ArrowRight, Zap, Lock, Search } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useRegistrationStore } from '@/store/registrationStore';

export default function CustomDomainPage() {
  const { isRegistered } = useRegistrationStore();
  const [searchDomain, setSearchDomain] = useState('');

  const features = [
    {
      icon: Globe,
      title: 'Domain Registration',
      description: 'Register your perfect domain name with full ownership and control.'
    },
    {
      icon: Lock,
      title: 'Privacy Protection',
      description: 'Keep your personal information private with WHOIS privacy protection.'
    },
    {
      icon: Zap,
      title: 'DNS Management',
      description: 'Full DNS control to connect your domain with any service.'
    },
    {
      icon: Search,
      title: 'Domain Search',
      description: 'Instantly search availability across all major TLDs.'
    }
  ];

  const extensions = [
    { ext: '.com', price: '$12.99', popular: true },
    { ext: '.co', price: '$34.99', popular: false },
    { ext: '.io', price: '$39.99', popular: true },
    { ext: '.app', price: '$14.99', popular: false },
    { ext: '.dev', price: '$14.99', popular: true },
    { ext: '.business', price: '$6.99', popular: false },
    { ext: '.online', price: '$5.99', popular: false },
    { ext: '.store', price: '$44.99', popular: false }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-primary pt-32 pb-24">
        <div className="max-w-[120rem] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <div className="flex items-center gap-3 mb-6">
              <Globe className="w-6 h-6 text-accentcyan" />
              <span className="text-accentcyan font-heading text-sm tracking-widest uppercase">Domain Registration</span>
            </div>
            
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl text-primaryForeground mb-6">
              CUSTOM
              <br />
              DOMAIN
            </h1>
            <p className="font-paragraph text-lg text-primaryForeground/80 max-w-2xl">
              Register your perfect domain name and establish your online presence. 
              Full DNS control, privacy protection, and instant setup included.
            </p>

            {!isRegistered && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="mt-8"
              >
                <Link 
                  to="/register"
                  className="inline-flex items-center gap-2 bg-accentcyan text-primary font-heading text-base px-8 py-4 rounded-full hover:bg-accentcyan/90 transition-all transform hover:scale-105"
                >
                  Get Started Free <ArrowRight className="w-5 h-5" />
                </Link>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Domain Search */}
      <section className="py-24 bg-secondary">
        <div className="max-w-[120rem] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl mx-auto mb-16"
          >
            <h2 className="font-heading text-4xl text-secondaryForeground text-center mb-8">
              Find Your Domain
            </h2>
            
            <div className="flex gap-3">
              <input
                type="text"
                value={searchDomain}
                onChange={(e) => setSearchDomain(e.target.value)}
                placeholder="yourbusiness.com"
                className="flex-1 px-6 py-4 rounded-full border-2 border-primary/10 focus:border-accentcyan focus:outline-none font-paragraph"
              />
              <button className="bg-accentcyan text-primary font-heading px-8 py-4 rounded-full hover:bg-accentcyan/90 transition-all transform hover:scale-105">
                Search
              </button>
            </div>
          </motion.div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-background rounded-lg border-2 border-primary/10 p-8 hover:border-accentcyan transition-colors"
              >
                <feature.icon className="w-12 h-12 text-accentcyan mb-4" />
                <h3 className="font-heading text-xl text-secondaryForeground mb-3">
                  {feature.title}
                </h3>
                <p className="font-paragraph text-secondaryForeground/70">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Domain Extensions */}
      <section className="py-24 bg-primary">
        <div className="max-w-[120rem] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl text-primaryForeground mb-6">
              Popular Domain Extensions
            </h2>
            <p className="font-paragraph text-lg text-primaryForeground/80 max-w-2xl mx-auto">
              Choose from hundreds of domain extensions at competitive prices.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {extensions.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                className={`rounded-lg p-6 text-center transition-all ${
                  item.popular
                    ? 'bg-accentcyan/10 border-2 border-accentcyan'
                    : 'bg-white/5 border-2 border-white/10 hover:border-accentcyan/50'
                }`}
              >
                <h3 className={`font-heading text-2xl mb-2 ${item.popular ? 'text-accentcyan' : 'text-primaryForeground'}`}>
                  {item.ext}
                </h3>
                <p className={`font-paragraph text-sm ${item.popular ? 'text-accentcyan/80' : 'text-primaryForeground/70'}`}>
                  {item.price}/year
                </p>
                {item.popular && (
                  <span className="inline-block mt-3 bg-accentcyan text-primary text-xs font-heading px-3 py-1 rounded-full">
                    Popular
                  </span>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-secondary">
        <div className="max-w-[120rem] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl text-secondaryForeground mb-6">
              Setup in 3 Easy Steps
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '1',
                title: 'Search & Register',
                description: 'Find your perfect domain and register it instantly with full ownership.'
              },
              {
                step: '2',
                title: 'Configure DNS',
                description: 'Point your domain to your website, email, or any service you use.'
              },
              {
                step: '3',
                title: 'Go Live',
                description: 'Your domain is ready to use immediately with full control.'
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative"
              >
                <div className="bg-background rounded-lg border-2 border-primary/10 p-8 hover:border-accentcyan transition-colors">
                  <div className="text-5xl font-heading text-accentcyan mb-4 opacity-50">{item.step}</div>
                  <h3 className="font-heading text-2xl text-secondaryForeground mb-3">
                    {item.title}
                  </h3>
                  <p className="font-paragraph text-secondaryForeground/70">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-accentcyan py-24">
        <div className="max-w-[120rem] mx-auto px-6 text-center">
          <h2 className="font-heading text-4xl md:text-5xl text-primary mb-6">
            Claim Your Domain Today
          </h2>
          <p className="font-paragraph text-lg text-primary/80 mb-8 max-w-2xl mx-auto">
            First domain registration free with your 30-day trial. No credit card required.
          </p>
          <Link 
            to={isRegistered ? '#configure' : '/register'}
            className="inline-block bg-primary text-primaryForeground font-heading text-base px-8 py-4 rounded-full hover:bg-primary/90 transition-all transform hover:scale-105"
          >
            {isRegistered ? 'Register Domain' : 'Start Free Trial'}
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
