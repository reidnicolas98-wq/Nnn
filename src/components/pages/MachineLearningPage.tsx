import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Image } from '@/components/ui/image';
import { ArrowRight, Brain } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { BaseCrudService } from '@/integrations';
import { MachineLearningFeatures } from '@/entities';

export default function MachineLearningPage() {
  const [features, setFeatures] = useState<MachineLearningFeatures[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchFeatures() {
      try {
        setError(null);
        const { items } = await BaseCrudService.getAll<MachineLearningFeatures>('machinelearningfeatures');
        setFeatures(items || []);
      } catch (error) {
        console.error('Error fetching ML features:', error);
        setError('Failed to load machine learning features. Please try again later.');
        setFeatures([]);
      } finally {
        setLoading(false);
      }
    }
    fetchFeatures();
  }, []);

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
              <Brain className="w-6 h-6 text-accentcyan" />
              <span className="text-accentcyan font-heading text-sm tracking-widest uppercase">Intelligent Systems</span>
            </div>
            
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl text-primaryForeground mb-6">
              MACHINE
              <br />
              LEARNING
            </h1>
            <p className="font-paragraph text-lg text-primaryForeground/80 max-w-2xl">
              Harness the power of machine learning to transform your business. 
              Our advanced ML features enable intelligent automation and predictive analytics.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-secondary">
        <div className="max-w-[120rem] mx-auto px-6">
          {loading ? (
            <div className="text-center py-20">
              <div className="inline-block w-12 h-12 border-4 border-accentcyan border-t-transparent rounded-full animate-spin"></div>
              <p className="font-paragraph text-secondaryForeground/70 mt-4">Loading ML features...</p>
            </div>
          ) : error ? (
            <div className="text-center py-20">
              <p className="font-paragraph text-lg text-destructive mb-4">{error}</p>
              <button 
                onClick={() => window.location.reload()}
                className="inline-block bg-accentcyan text-primary font-heading text-base px-6 py-2 rounded-full hover:bg-accentcyan/90 transition-all"
              >
                Try Again
              </button>
            </div>
          ) : features.length > 0 ? (
            <div className="space-y-16">
              {features.map((feature, index) => (
                <motion.div
                  key={feature._id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Image */}
                    {feature.featureImage && (
                      <div className={`relative h-80 rounded-lg overflow-hidden border-2 border-primary/10 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                        <Image 
                          src={feature.featureImage}
                          alt={feature.featureName || 'ML Feature'}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    
                    {/* Content */}
                    <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                      <h2 className="font-heading text-4xl text-secondaryForeground mb-4">
                        {feature.featureName}
                      </h2>
                      
                      <p className="font-paragraph text-lg text-accentcyan font-heading mb-4">
                        {feature.shortDescription}
                      </p>
                      
                      <p className="font-paragraph text-base text-secondaryForeground/80 mb-6 leading-relaxed">
                        {feature.detailedDescription}
                      </p>
                      
                      {feature.benefits && (
                        <div className="mb-6">
                          <h3 className="font-heading text-lg text-secondaryForeground mb-3">Key Benefits</h3>
                          <ul className="space-y-2">
                            {feature.benefits.split('\n').filter(b => b.trim()).map((benefit, idx) => (
                              <li key={idx} className="flex items-start gap-3">
                                <span className="text-accentcyan mt-1">✓</span>
                                <span className="font-paragraph text-secondaryForeground/80">{benefit.trim()}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      
                      {feature.applications && (
                        <div className="mb-6">
                          <h3 className="font-heading text-lg text-secondaryForeground mb-3">Real-World Applications</h3>
                          <p className="font-paragraph text-secondaryForeground/80">{feature.applications}</p>
                        </div>
                      )}
                      
                      {feature.learnMoreUrl && (
                        <a 
                          href={feature.learnMoreUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-accentcyan font-heading hover:text-accentcyan/80 transition-colors"
                        >
                          Learn More <ArrowRight className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="font-paragraph text-lg text-secondaryForeground/70">
                No machine learning features available at the moment.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 bg-primary">
        <div className="max-w-[120rem] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl text-primaryForeground mb-6">
              How Our ML Works
            </h2>
            <p className="font-paragraph text-lg text-primaryForeground/80 max-w-2xl mx-auto">
              A seamless process from data to intelligent insights.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Data Collection',
                description: 'Gather and organize your business data from multiple sources.'
              },
              {
                step: '02',
                title: 'Model Training',
                description: 'Our ML algorithms learn patterns from your data automatically.'
              },
              {
                step: '03',
                title: 'Validation',
                description: 'Test and validate model accuracy with real-world scenarios.'
              },
              {
                step: '04',
                title: 'Deployment',
                description: 'Deploy your trained models to production instantly.'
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
                <div className="bg-white/5 border border-white/10 rounded-lg p-8 h-full hover:border-accentcyan/50 transition-colors">
                  <div className="text-5xl font-heading text-accentcyan mb-4 opacity-50">{item.step}</div>
                  <h3 className="font-heading text-2xl text-primaryForeground mb-3">
                    {item.title}
                  </h3>
                  <p className="font-paragraph text-primaryForeground/70">
                    {item.description}
                  </p>
                </div>
                {index < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="w-8 h-8 text-accentcyan/30" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-accentcyan py-24">
        <div className="max-w-[120rem] mx-auto px-6 text-center">
          <h2 className="font-heading text-4xl md:text-5xl text-primary mb-6">
            Unlock ML Potential
          </h2>
          <p className="font-paragraph text-lg text-primary/80 mb-8 max-w-2xl mx-auto">
            Start leveraging machine learning for your business today with our comprehensive platform.
          </p>
          <Link 
            to="/register"
            className="inline-block bg-primary text-primaryForeground font-heading text-base px-8 py-4 rounded-full hover:bg-primary/90 transition-all transform hover:scale-105"
          >
            Start Free Trial
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
