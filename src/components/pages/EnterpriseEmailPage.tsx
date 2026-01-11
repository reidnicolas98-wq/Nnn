import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Image } from '@/components/ui/image';
import { Mail, CheckCircle, ArrowRight, Lock, Zap, Users } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useRegistrationStore } from '@/store/registrationStore';

export default function EnterpriseEmailPage() {
  const { isRegistered } = useRegistrationStore();

  const features = [
    {
      icon: Mail,
      title: 'Professional Email',
      description: 'Custom branded email addresses with your domain name.'
    },
    {
      icon: Lock,
      title: 'Advanced Security',
      description: 'Enterprise-grade encryption and spam protection.'
    },
    {
      icon: Zap,
      title: 'Unlimited Storage',
      description: 'Store unlimited emails and attachments securely.'
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Shared mailboxes and calendar management for your team.'
    }
  ];

  const pricingPlans = [
    {
      name: 'Basic',
      price: '$6',
      period: '/user/month',
      description: 'For individuals',
      features: [
        '30GB Storage',
        'Custom Domain Email',
        'Mobile Access',
        'Basic Support',
        'Email Forwarding'
      ]
    },
    {
      name: 'Business',
      price: '$12',
      period: '/user/month',
      description: 'For teams',
      features: [
        '100GB Storage',
        'Custom Domain Email',
        'Mobile & Desktop Apps',
        'Shared Mailboxes',
        'Advanced Security',
        'Priority Support'
      ],
      highlighted: true
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: 'pricing',
      description: 'For organizations',
      features: [
        'Unlimited Storage',
        'Custom Domain Email',
        'Advanced Admin Controls',
        'API Access',
        'Compliance Tools',
        '24/7 Dedicated Support'
      ]
    }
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
              <Mail className="w-6 h-6 text-accentcyan" />
              <span className="text-accentcyan font-heading text-sm tracking-widest uppercase">Professional Communication</span>
            </div>
            
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl text-primaryForeground mb-6">
              ENTERPRISE
              <br />
              EMAIL
            </h1>
            <p className="font-paragraph text-lg text-primaryForeground/80 max-w-2xl">
              Professional email hosting with your custom domain. Unlimited storage, advanced security, 
              and team collaboration features built in.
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

      {/* Features Grid */}
      <section className="py-24 bg-secondary">
        <div className="max-w-[120rem] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl text-secondaryForeground mb-6">
              Powerful Email Features
            </h2>
            <p className="font-paragraph text-lg text-secondaryForeground/70 max-w-2xl mx-auto">
              Everything you need for professional business email communication.
            </p>
          </motion.div>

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

      {/* Pricing Section */}
      <section className="py-24 bg-primary">
        <div className="max-w-[120rem] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl text-primaryForeground mb-6">
              Flexible Pricing Plans
            </h2>
            <p className="font-paragraph text-lg text-primaryForeground/80 max-w-2xl mx-auto">
              Choose the plan that fits your team size. All plans include a 30-day free trial.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`rounded-lg p-8 transition-all ${
                  plan.highlighted
                    ? 'bg-accentcyan text-primary border-2 border-accentcyan transform scale-105'
                    : 'bg-white/5 border-2 border-white/10 text-primaryForeground hover:border-accentcyan/50'
                }`}
              >
                <h3 className={`font-heading text-2xl mb-2 ${plan.highlighted ? 'text-primary' : 'text-primaryForeground'}`}>
                  {plan.name}
                </h3>
                <p className={`font-paragraph text-sm mb-4 ${plan.highlighted ? 'text-primary/80' : 'text-primaryForeground/70'}`}>
                  {plan.description}
                </p>
                
                <div className="mb-6">
                  <span className={`font-heading text-4xl ${plan.highlighted ? 'text-primary' : 'text-accentcyan'}`}>
                    {plan.price}
                  </span>
                  <span className={`font-paragraph text-sm ${plan.highlighted ? 'text-primary/80' : 'text-primaryForeground/70'}`}>
                    {plan.period}
                  </span>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle className={`w-5 h-5 flex-shrink-0 mt-0.5 ${plan.highlighted ? 'text-primary' : 'text-accentcyan'}`} />
                      <span className={`font-paragraph text-sm ${plan.highlighted ? 'text-primary' : 'text-primaryForeground/80'}`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <button className={`w-full font-heading text-base px-6 py-3 rounded-full transition-all ${
                  plan.highlighted
                    ? 'bg-primary text-accentcyan hover:bg-primary/90'
                    : 'border-2 border-accentcyan text-accentcyan hover:bg-accentcyan/10'
                }`}>
                  {isRegistered ? 'Configure Now' : 'Start Free Trial'}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section className="py-24 bg-secondary">
        <div className="max-w-[120rem] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl text-secondaryForeground mb-6">
              Enterprise-Grade Security
            </h2>
            <p className="font-paragraph text-lg text-secondaryForeground/70 max-w-2xl mx-auto">
              Your data is protected with industry-leading security standards.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'End-to-End Encryption',
                description: 'All emails are encrypted in transit and at rest with AES-256 encryption.'
              },
              {
                title: 'Advanced Spam Protection',
                description: 'AI-powered spam and phishing detection keeps your inbox clean.'
              },
              {
                title: 'Two-Factor Authentication',
                description: 'Secure your account with optional two-factor authentication.'
              },
              {
                title: 'Compliance Ready',
                description: 'Meets GDPR, HIPAA, and other compliance requirements.'
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-background rounded-lg border-2 border-primary/10 p-8 hover:border-accentcyan transition-colors"
              >
                <Lock className="w-8 h-8 text-accentcyan mb-4" />
                <h3 className="font-heading text-xl text-secondaryForeground mb-3">
                  {item.title}
                </h3>
                <p className="font-paragraph text-secondaryForeground/70">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-accentcyan py-24">
        <div className="max-w-[120rem] mx-auto px-6 text-center">
          <h2 className="font-heading text-4xl md:text-5xl text-primary mb-6">
            Get Professional Email Today
          </h2>
          <p className="font-paragraph text-lg text-primary/80 mb-8 max-w-2xl mx-auto">
            30 days free. No credit card required. Cancel anytime.
          </p>
          <Link 
            to={isRegistered ? '#configure' : '/register'}
            className="inline-block bg-primary text-primaryForeground font-heading text-base px-8 py-4 rounded-full hover:bg-primary/90 transition-all transform hover:scale-105"
          >
            {isRegistered ? 'Configure Email' : 'Start Free Trial'}
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
