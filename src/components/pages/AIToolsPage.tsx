import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Image } from '@/components/ui/image';
import { ExternalLink } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { BaseCrudService } from '@/integrations';
import { AITools } from '@/entities';

export default function AIToolsPage() {
  const [tools, setTools] = useState<AITools[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchTools() {
      try {
        setError(null);
        const { items } = await BaseCrudService.getAll<AITools>('aitools');
        setTools(items || []);
      } catch (error) {
        console.error('Error fetching tools:', error);
        setError('Failed to load AI tools. Please try again later.');
        setTools([]);
      } finally {
        setLoading(false);
      }
    }
    fetchTools();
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
              ADVANCED
              <br />
              AI TOOLS
            </h1>
            <p className="font-paragraph text-lg text-primaryForeground/80 max-w-2xl">
              Powerful AI capabilities at your fingertips. From document processing to data analysis, our tools enhance your workflow.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="py-24 bg-secondary">
        <div className="max-w-[120rem] mx-auto px-6">
          {loading ? (
            <div className="text-center py-20">
              <div className="inline-block w-12 h-12 border-4 border-accentcyan border-t-transparent rounded-full animate-spin"></div>
              <p className="font-paragraph text-secondaryForeground/70 mt-4">Loading AI tools...</p>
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
          ) : tools.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {tools.map((tool, index) => (
                <motion.div
                  key={tool._id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Link 
                    to={`/ai-tools/${tool._id}`}
                    className="block group h-full"
                  >
                    <div className="bg-background rounded-lg overflow-hidden border-2 border-primary/10 hover:border-accentcyan transition-all h-full flex flex-col">
                      {tool.toolImage && (
                        <div className="relative h-56 overflow-hidden">
                          <Image 
                            src={tool.toolImage}
                            alt={tool.toolName || 'AI Tool'}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent"></div>
                        </div>
                      )}
                      
                      <div className="p-8 flex-1 flex flex-col">
                        {tool.category && (
                          <span className="inline-block bg-accentcyan/10 text-accentcyan font-heading text-xs px-3 py-1 rounded-full mb-4 w-fit">
                            {tool.category}
                          </span>
                        )}
                        
                        <h3 className="font-heading text-2xl text-secondaryForeground mb-3 group-hover:text-accentcyan transition-colors">
                          {tool.toolName}
                        </h3>
                        
                        <p className="font-paragraph text-base text-secondaryForeground/70 mb-4 flex-1">
                          {tool.shortDescription}
                        </p>
                        
                        <div className="flex items-center gap-2 text-accentcyan font-heading text-sm mt-auto">
                          <span>View Details</span>
                          <ExternalLink className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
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
                No tools available at the moment.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-24">
        <div className="max-w-[120rem] mx-auto px-6 text-center">
          <h2 className="font-heading text-4xl md:text-5xl text-primaryForeground mb-6">
            Access All Tools Today
          </h2>
          <p className="font-paragraph text-lg text-primaryForeground/80 mb-8 max-w-2xl mx-auto">
            Get instant access to our complete suite of AI tools with your free trial.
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
