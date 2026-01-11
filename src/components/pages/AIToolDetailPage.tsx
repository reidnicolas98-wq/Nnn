import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Image } from '@/components/ui/image';
import { ArrowLeft, CheckCircle, ExternalLink } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { BaseCrudService } from '@/integrations';
import { AITools } from '@/entities';

export default function AIToolDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [tool, setTool] = useState<AITools | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTool() {
      if (!id) return;
      
      try {
        const item = await BaseCrudService.getById<AITools>('aitools', id);
        setTool(item);
      } catch (error) {
        console.error('Error fetching tool:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchTool();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-accentcyan border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!tool) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="max-w-[120rem] mx-auto px-6 py-32 text-center">
          <h1 className="font-heading text-4xl text-secondaryForeground mb-4">Tool Not Found</h1>
          <Link to="/ai-tools" className="text-accentcyan font-paragraph hover:underline">
            Back to AI Tools
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const capabilities = tool.capabilities?.split('\n').filter(cap => cap.trim()) || [];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-primary pt-32 pb-16">
        <div className="max-w-[120rem] mx-auto px-6">
          <Link 
            to="/ai-tools"
            className="inline-flex items-center gap-2 text-primaryForeground/80 hover:text-accentcyan font-paragraph text-sm mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to AI Tools
          </Link>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {tool.category && (
              <span className="inline-block bg-accentcyan/20 text-accentcyan font-heading text-sm px-4 py-2 rounded-full mb-6">
                {tool.category}
              </span>
            )}
            
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl text-primaryForeground mb-6">
              {tool.toolName}
            </h1>
            
            {tool.shortDescription && (
              <p className="font-paragraph text-xl text-primaryForeground/80 max-w-3xl">
                {tool.shortDescription}
              </p>
            )}
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 bg-secondary">
        <div className="max-w-[120rem] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Image */}
            {tool.toolImage && (
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative"
              >
                <Image 
                  src={tool.toolImage}
                  alt={tool.toolName || 'AI Tool'}
                  className="w-full rounded-lg"
                />
              </motion.div>
            )}
            
            {/* Capabilities */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              {capabilities.length > 0 && (
                <>
                  <h2 className="font-heading text-3xl text-secondaryForeground mb-6">
                    Capabilities
                  </h2>
                  
                  <div className="space-y-4 mb-8">
                    {capabilities.map((capability, index) => (
                      <div key={index} className="flex gap-4">
                        <CheckCircle className="w-6 h-6 text-accentcyan flex-shrink-0 mt-1" />
                        <p className="font-paragraph text-base text-secondaryForeground/80">
                          {capability}
                        </p>
                      </div>
                    ))}
                  </div>
                </>
              )}
              
              {tool.toolUrl && (
                <a 
                  href={tool.toolUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-accentcyan text-primary font-heading text-base px-8 py-4 rounded-full hover:bg-accentcyan/90 transition-all"
                >
                  <span>Access Tool</span>
                  <ExternalLink className="w-5 h-5" />
                </a>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-accentcyan py-24">
        <div className="max-w-[120rem] mx-auto px-6 text-center">
          <h2 className="font-heading text-4xl md:text-5xl text-primary mb-6">
            Try This Tool Free
          </h2>
          <p className="font-paragraph text-lg text-primary/80 mb-8 max-w-2xl mx-auto">
            Access this tool and our entire AI suite with your 30-day free trial.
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
