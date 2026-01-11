import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Image } from '@/components/ui/image';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { BaseCrudService } from '@/integrations';
import { AIAgentExamples } from '@/entities';

export default function AIExampleDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [example, setExample] = useState<AIAgentExamples | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchExample() {
      if (!id) return;
      
      try {
        const item = await BaseCrudService.getById<AIAgentExamples>('aiagentexamples', id);
        setExample(item);
      } catch (error) {
        console.error('Error fetching example:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchExample();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-accentcyan border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!example) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="max-w-[120rem] mx-auto px-6 py-32 text-center">
          <h1 className="font-heading text-4xl text-secondaryForeground mb-4">Example Not Found</h1>
          <Link to="/ai-examples" className="text-accentcyan font-paragraph hover:underline">
            Back to Examples
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const capabilities = example.keyCapabilities?.split('\n').filter(cap => cap.trim()) || [];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-primary pt-32 pb-16">
        <div className="max-w-[120rem] mx-auto px-6">
          <Link 
            to="/ai-examples"
            className="inline-flex items-center gap-2 text-primaryForeground/80 hover:text-accentcyan font-paragraph text-sm mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Examples
          </Link>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {example.useCaseCategory && (
              <span className="inline-block bg-accentcyan/20 text-accentcyan font-heading text-sm px-4 py-2 rounded-full mb-6">
                {example.useCaseCategory}
              </span>
            )}
            
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl text-primaryForeground mb-6">
              {example.title}
            </h1>
            
            {example.shortDescription && (
              <p className="font-paragraph text-xl text-primaryForeground/80 max-w-3xl">
                {example.shortDescription}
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
            {example.mainImage && (
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative"
              >
                <Image 
                  src={example.mainImage}
                  alt={example.title || 'AI Agent Example'}
                  className="w-full rounded-lg"
                />
              </motion.div>
            )}
            
            {/* Description and Capabilities */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-heading text-3xl text-secondaryForeground mb-6">
                Overview
              </h2>
              
              {example.detailedDescription && (
                <div className="font-paragraph text-base text-secondaryForeground/80 mb-8 whitespace-pre-line">
                  {example.detailedDescription}
                </div>
              )}
              
              {capabilities.length > 0 && (
                <div className="mt-12">
                  <h3 className="font-heading text-2xl text-secondaryForeground mb-6">
                    Key Capabilities
                  </h3>
                  
                  <div className="space-y-4">
                    {capabilities.map((capability, index) => (
                      <div key={index} className="flex gap-4">
                        <CheckCircle className="w-6 h-6 text-accentcyan flex-shrink-0 mt-1" />
                        <p className="font-paragraph text-base text-secondaryForeground/80">
                          {capability}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-accentcyan py-24">
        <div className="max-w-[120rem] mx-auto px-6 text-center">
          <h2 className="font-heading text-4xl md:text-5xl text-primary mb-6">
            Build This Agent Today
          </h2>
          <p className="font-paragraph text-lg text-primary/80 mb-8 max-w-2xl mx-auto">
            Start your free trial and create custom AI agents with our powerful builder platform.
          </p>
          <Link 
            to="/register"
            className="inline-block bg-primary text-primaryForeground font-heading text-base px-8 py-4 rounded-full hover:bg-primary/90 transition-all transform hover:scale-105"
          >
            Get Started Free
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
