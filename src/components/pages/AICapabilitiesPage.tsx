import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Image } from '@/components/ui/image';
import { ExternalLink, Zap } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { BaseCrudService } from '@/integrations';
import { AICapabilities } from '@/entities';

export default function AICapabilitiesPage() {
  const [capabilities, setCapabilities] = useState<AICapabilities[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchCapabilities() {
      try {
        setError(null);
        const { items } = await BaseCrudService.getAll<AICapabilities>('aicapabilities');
        setCapabilities(items || []);
      } catch (error) {
        console.error('Error fetching AI capabilities:', error);
        setError('Failed to load AI capabilities. Please try again later.');
        setCapabilities([]);
      } finally {
        setLoading(false);
      }
    }
    fetchCapabilities();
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
              <Zap className="w-6 h-6 text-accentcyan" />
              <span className="text-accentcyan font-heading text-sm tracking-widest uppercase">Advanced Technology</span>
            </div>
            
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl text-primaryForeground mb-6">
              AI & ML
              <br />
              CAPABILITIES
            </h1>
            <p className="font-paragraph text-lg text-primaryForeground/80 max-w-2xl">
              Explore our cutting-edge artificial intelligence and machine learning capabilities. 
              From neural networks to natural language processing, we've got the technology to power your business.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="py-24 bg-secondary">
        <div className="max-w-[120rem] mx-auto px-6">
          {loading ? (
            <div className="text-center py-20">
              <div className="inline-block w-12 h-12 border-4 border-accentcyan border-t-transparent rounded-full animate-spin"></div>
              <p className="font-paragraph text-secondaryForeground/70 mt-4">Loading AI capabilities...</p>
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
          ) : capabilities.length > 0 ? (
            <div className="space-y-12">
              {capabilities.map((capability, index) => (
                <motion.div
                  key={capability._id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Image */}
                    {capability.diagramImage && (
                      <div className={`relative h-80 rounded-lg overflow-hidden border-2 border-primary/10 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                        <Image 
                          src={capability.diagramImage}
                          alt={capability.capabilityName || 'AI Capability'}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    
                    {/* Content */}
                    <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                      <div className="inline-block bg-accentcyan/10 text-accentcyan font-heading text-xs px-3 py-1 rounded-full mb-4">
                        {capability.capabilityType}
                      </div>
                      
                      <h2 className="font-heading text-4xl text-secondaryForeground mb-4">
                        {capability.capabilityName}
                      </h2>
                      
                      {capability.modelAlgorithm && (
                        <p className="font-paragraph text-sm text-accentcyan mb-4">
                          <span className="font-heading">Algorithm:</span> {capability.modelAlgorithm}
                        </p>
                      )}
                      
                      <p className="font-paragraph text-base text-secondaryForeground/80 mb-6 leading-relaxed">
                        {capability.description}
                      </p>
                      
                      {capability.keyFeatures && (
                        <div className="mb-6">
                          <h3 className="font-heading text-lg text-secondaryForeground mb-3">Key Features</h3>
                          <ul className="space-y-2">
                            {capability.keyFeatures.split('\n').filter(f => f.trim()).map((feature, idx) => (
                              <li key={idx} className="flex items-start gap-3">
                                <span className="text-accentcyan mt-1">•</span>
                                <span className="font-paragraph text-secondaryForeground/80">{feature.trim()}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      
                      {capability.applicationAreas && (
                        <div className="mb-6">
                          <h3 className="font-heading text-lg text-secondaryForeground mb-3">Application Areas</h3>
                          <p className="font-paragraph text-secondaryForeground/80">{capability.applicationAreas}</p>
                        </div>
                      )}
                      
                      {capability.documentationUrl && (
                        <a 
                          href={capability.documentationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-accentcyan font-heading hover:text-accentcyan/80 transition-colors"
                        >
                          View Documentation <ExternalLink className="w-4 h-4" />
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
                No AI capabilities available at the moment.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-24">
        <div className="max-w-[120rem] mx-auto px-6 text-center">
          <h2 className="font-heading text-4xl md:text-5xl text-primaryForeground mb-6">
            Ready to Harness These Capabilities?
          </h2>
          <p className="font-paragraph text-lg text-primaryForeground/80 mb-8 max-w-2xl mx-auto">
            Build custom AI agents that leverage these advanced capabilities for your business.
          </p>
          <Link 
            to="/register"
            className="inline-block bg-accentcyan text-primary font-heading text-base px-8 py-4 rounded-full hover:bg-accentcyan/90 transition-all transform hover:scale-105"
          >
            Start Free Trial
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
