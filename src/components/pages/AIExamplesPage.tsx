import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Image } from '@/components/ui/image';
import { ArrowRight } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { BaseCrudService } from '@/integrations';
import { AIAgentExamples } from '@/entities';

export default function AIExamplesPage() {
  const [examples, setExamples] = useState<AIAgentExamples[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchExamples() {
      try {
        setError(null);
        const { items } = await BaseCrudService.getAll<AIAgentExamples>('aiagentexamples');
        setExamples(items || []);
      } catch (error) {
        console.error('Error fetching examples:', error);
        setError('Failed to load AI examples. Please try again later.');
        setExamples([]);
      } finally {
        setLoading(false);
      }
    }
    fetchExamples();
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
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl text-primaryForeground mb-6">
              AI AGENT
              <br />
              EXAMPLES
            </h1>
            <p className="font-paragraph text-lg text-primaryForeground/80 max-w-2xl">
              Discover how our AI agents transform business operations. Each example demonstrates real-world applications and capabilities.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Examples Grid */}
      <section className="py-24 bg-secondary">
        <div className="max-w-[120rem] mx-auto px-6">
          {loading ? (
            <div className="text-center py-20">
              <div className="inline-block w-12 h-12 border-4 border-accentcyan border-t-transparent rounded-full animate-spin"></div>
              <p className="font-paragraph text-secondaryForeground/70 mt-4">Loading AI examples...</p>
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
          ) : examples.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {examples.map((example, index) => (
                <motion.div
                  key={example._id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Link 
                    to={`/ai-examples/${example._id}`}
                    className="block group"
                  >
                    <div className="bg-background rounded-lg overflow-hidden border-2 border-primary/10 hover:border-accentcyan transition-all">
                      {example.mainImage && (
                        <div className="relative h-64 overflow-hidden">
                          <Image 
                            src={example.mainImage}
                            alt={example.title || 'AI Agent Example'}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
                        </div>
                      )}
                      
                      <div className="p-8">
                        {example.useCaseCategory && (
                          <span className="inline-block bg-accentcyan/10 text-accentcyan font-heading text-xs px-3 py-1 rounded-full mb-4">
                            {example.useCaseCategory}
                          </span>
                        )}
                        
                        <h3 className="font-heading text-2xl text-secondaryForeground mb-3 group-hover:text-accentcyan transition-colors">
                          {example.title}
                        </h3>
                        
                        <p className="font-paragraph text-base text-secondaryForeground/70 mb-4 line-clamp-3">
                          {example.shortDescription}
                        </p>
                        
                        <div className="flex items-center gap-2 text-accentcyan font-heading text-sm">
                          <span>Learn More</span>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="font-paragraph text-lg text-secondaryForeground/70">
                No examples available at the moment.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-24">
        <div className="max-w-[120rem] mx-auto px-6 text-center">
          <h2 className="font-heading text-4xl md:text-5xl text-primaryForeground mb-6">
            Ready to Build Your Own?
          </h2>
          <p className="font-paragraph text-lg text-primaryForeground/80 mb-8 max-w-2xl mx-auto">
            Start creating custom AI agents tailored to your business needs with our intuitive builder.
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
