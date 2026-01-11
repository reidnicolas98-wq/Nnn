import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Image } from '@/components/ui/image';
import { CheckCircle, Code, Zap, Settings } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { BaseCrudService } from '@/integrations';
import { AIAgentTemplates } from '@/entities';

export default function AIAgentBuilderPage() {
  const [templates, setTemplates] = useState<AIAgentTemplates[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<AIAgentTemplates | null>(null);

  useEffect(() => {
    async function fetchTemplates() {
      try {
        setError(null);
        const { items } = await BaseCrudService.getAll<AIAgentTemplates>('aiagenttemplates');
        setTemplates(items || []);
        if (items && items.length > 0) {
          setSelectedTemplate(items[0]);
        }
      } catch (error) {
        console.error('Error fetching AI agent templates:', error);
        setError('Failed to load AI agent templates. Please try again later.');
        setTemplates([]);
      } finally {
        setLoading(false);
      }
    }
    fetchTemplates();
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
              <Code className="w-6 h-6 text-accentcyan" />
              <span className="text-accentcyan font-heading text-sm tracking-widest uppercase">Advanced Builder</span>
            </div>
            
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl text-primaryForeground mb-6">
              AI AGENT
              <br />
              BUILDER
            </h1>
            <p className="font-paragraph text-lg text-primaryForeground/80 max-w-2xl">
              Create custom AI agents from pre-built templates or start from scratch. 
              Configure every aspect with our intuitive visual builder.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Builder Section */}
      <section className="py-24 bg-secondary">
        <div className="max-w-[120rem] mx-auto px-6">
          {loading ? (
            <div className="text-center py-20">
              <div className="inline-block w-12 h-12 border-4 border-accentcyan border-t-transparent rounded-full animate-spin"></div>
              <p className="font-paragraph text-secondaryForeground/70 mt-4">Loading templates...</p>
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
          ) : templates.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Templates List */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="lg:col-span-1"
              >
                <h2 className="font-heading text-2xl text-secondaryForeground mb-6">Available Templates</h2>
                <div className="space-y-4">
                  {templates.map((template) => (
                    <button
                      key={template._id}
                      onClick={() => setSelectedTemplate(template)}
                      className={`w-full text-left p-6 rounded-lg border-2 transition-all ${
                        selectedTemplate?._id === template._id
                          ? 'border-accentcyan bg-accentcyan/5'
                          : 'border-primary/10 hover:border-accentcyan/50'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-heading text-lg text-secondaryForeground">
                          {template.templateName}
                        </h3>
                        {template.isRecommended && (
                          <span className="bg-accentcyan text-primary text-xs font-heading px-2 py-1 rounded-full">
                            Recommended
                          </span>
                        )}
                      </div>
                      <p className="font-paragraph text-sm text-secondaryForeground/70 mb-3">
                        {template.useCase}
                      </p>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-heading text-accentcyan">
                          {template.complexityLevel}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>

              {/* Template Details */}
              {selectedTemplate && (
                <motion.div
                  key={selectedTemplate._id}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                  className="lg:col-span-2"
                >
                  <div className="bg-background rounded-lg border-2 border-primary/10 p-8">
                    {/* Preview Image */}
                    {selectedTemplate.previewImage && (
                      <div className="relative h-64 rounded-lg overflow-hidden mb-8 border border-primary/10">
                        <Image 
                          src={selectedTemplate.previewImage}
                          alt={selectedTemplate.templateName || 'Template Preview'}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}

                    {/* Template Info */}
                    <div className="mb-8">
                      <h2 className="font-heading text-4xl text-secondaryForeground mb-4">
                        {selectedTemplate.templateName}
                      </h2>
                      
                      <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="p-4 bg-accentcyan/5 rounded-lg border border-accentcyan/20">
                          <p className="font-heading text-xs text-accentcyan mb-1">USE CASE</p>
                          <p className="font-paragraph text-secondaryForeground">{selectedTemplate.useCase}</p>
                        </div>
                        <div className="p-4 bg-accentcyan/5 rounded-lg border border-accentcyan/20">
                          <p className="font-heading text-xs text-accentcyan mb-1">COMPLEXITY</p>
                          <p className="font-paragraph text-secondaryForeground">{selectedTemplate.complexityLevel}</p>
                        </div>
                      </div>

                      <p className="font-paragraph text-base text-secondaryForeground/80 mb-8 leading-relaxed">
                        {selectedTemplate.description}
                      </p>
                    </div>

                    {/* Features */}
                    <div className="mb-8">
                      <h3 className="font-heading text-xl text-secondaryForeground mb-4">What's Included</h3>
                      <div className="space-y-3">
                        <div className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-accentcyan flex-shrink-0 mt-0.5" />
                          <span className="font-paragraph text-secondaryForeground/80">Pre-configured agent logic and workflows</span>
                        </div>
                        <div className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-accentcyan flex-shrink-0 mt-0.5" />
                          <span className="font-paragraph text-secondaryForeground/80">Customizable parameters and settings</span>
                        </div>
                        <div className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-accentcyan flex-shrink-0 mt-0.5" />
                          <span className="font-paragraph text-secondaryForeground/80">Integration with all AI capabilities</span>
                        </div>
                        <div className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-accentcyan flex-shrink-0 mt-0.5" />
                          <span className="font-paragraph text-secondaryForeground/80">Real-time testing and deployment tools</span>
                        </div>
                      </div>
                    </div>

                    {/* CTA */}
                    <Link 
                      to="/register"
                      className="inline-flex items-center gap-2 bg-accentcyan text-primary font-heading text-base px-8 py-4 rounded-full hover:bg-accentcyan/90 transition-all transform hover:scale-105"
                    >
                      <Settings className="w-5 h-5" />
                      Start Building
                    </Link>
                  </div>
                </motion.div>
              )}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="font-paragraph text-lg text-secondaryForeground/70">
                No templates available at the moment.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-primary">
        <div className="max-w-[120rem] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl text-primaryForeground mb-6">
              Why Choose Our Builder?
            </h2>
            <p className="font-paragraph text-lg text-primaryForeground/80 max-w-2xl mx-auto">
              Everything you need to create powerful AI agents without coding expertise.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Code,
                title: 'No Code Required',
                description: 'Build sophisticated AI agents using our visual interface. No programming knowledge needed.'
              },
              {
                icon: Zap,
                title: 'Lightning Fast',
                description: 'Deploy agents in minutes. Real-time testing and instant updates to your live agents.'
              },
              {
                icon: Settings,
                title: 'Fully Customizable',
                description: 'Adjust every parameter, behavior, and integration to match your exact requirements.'
              }
            ].map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white/5 border border-white/10 rounded-lg p-8 hover:border-accentcyan/50 transition-colors"
              >
                <benefit.icon className="w-12 h-12 text-accentcyan mb-4" />
                <h3 className="font-heading text-2xl text-primaryForeground mb-3">
                  {benefit.title}
                </h3>
                <p className="font-paragraph text-primaryForeground/70">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-accentcyan py-24">
        <div className="max-w-[120rem] mx-auto px-6 text-center">
          <h2 className="font-heading text-4xl md:text-5xl text-primary mb-6">
            Start Building Today
          </h2>
          <p className="font-paragraph text-lg text-primary/80 mb-8 max-w-2xl mx-auto">
            Get 30 days free access to our complete AI agent builder platform.
          </p>
          <Link 
            to="/register"
            className="inline-block bg-primary text-primaryForeground font-heading text-base px-8 py-4 rounded-full hover:bg-primary/90 transition-all transform hover:scale-105"
          >
            Activate Free Trial
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
