import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Mail, Calendar, ArrowRight } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { BaseCrudService } from '@/integrations';
import { Registrations } from '@/entities';
import { useRegistrationStore } from '@/store/registrationStore';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { setRegisteredUser, isRegistered } = useRegistrationStore();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    businessType: '',
    desiredDomain: '',
    aiAgentInterest: '',
    additionalNotes: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [registrationId, setRegistrationId] = useState<string | null>(null);

  // Redirect if already registered
  useEffect(() => {
    if (isRegistered) {
      navigate('/', { replace: true });
    }
  }, [isRegistered, navigate]);

  useEffect(() => {
    if (submitted && registrationId) {
      const timer = setTimeout(() => {
        navigate('/', { replace: true });
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [submitted, registrationId, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const registrationData: Registrations = {
        _id: crypto.randomUUID(),
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        company: formData.company,
        businessType: formData.businessType,
        desiredDomain: formData.desiredDomain,
        aiAgentInterest: formData.aiAgentInterest,
        additionalNotes: formData.additionalNotes,
        registrationDate: new Date()
      };

      await BaseCrudService.create('registrations', registrationData);
      
      // Store registration in Zustand
      setRegisteredUser({
        _id: registrationData._id,
        firstName: registrationData.firstName || '',
        lastName: registrationData.lastName || '',
        email: registrationData.email || '',
        phone: registrationData.phone || '',
        company: registrationData.company || '',
        businessType: registrationData.businessType || '',
        desiredDomain: registrationData.desiredDomain,
        aiAgentInterest: registrationData.aiAgentInterest || '',
        registrationDate: registrationData.registrationDate || new Date()
      });
      
      setRegistrationId(registrationData._id);
      setSubmitted(true);
    } catch (err) {
      console.error('Error submitting registration:', err);
      setError('Failed to submit registration. Please try again.');
      setSubmitting(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.currentTarget;
    handleChange(id, value);
  };

  if (submitted && registrationId) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        
        <section className="py-32 bg-secondary">
          <div className="max-w-2xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              {/* Success Icon */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="w-24 h-24 bg-accentcyan/10 rounded-full flex items-center justify-center mx-auto mb-8"
              >
                <CheckCircle className="w-12 h-12 text-accentcyan" />
              </motion.div>

              {/* Main Message */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <h1 className="font-heading text-5xl md:text-6xl text-secondaryForeground mb-4">
                  Welcome, {formData.firstName}!
                </h1>
                <p className="font-paragraph text-xl text-secondaryForeground/70 mb-8">
                  Your registration has been successfully submitted.
                </p>
              </motion.div>

              {/* Confirmation Details */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="bg-background rounded-lg border-2 border-accentcyan/20 p-8 mb-8"
              >
                <div className="space-y-6">
                  {/* Email Confirmation */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-accentcyan/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-accentcyan" />
                    </div>
                    <div className="text-left">
                      <h3 className="font-heading text-lg text-secondaryForeground mb-1">
                        Confirmation Email Sent
                      </h3>
                      <p className="font-paragraph text-secondaryForeground/70">
                        A confirmation email has been sent to <span className="font-heading text-accentcyan">{formData.email}</span>
                      </p>
                    </div>
                  </div>

                  {/* Registration Details */}
                  <div className="border-t border-primary/10 pt-6">
                    <h3 className="font-heading text-lg text-secondaryForeground mb-4 text-left">
                      Registration Details
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                      <div className="p-4 bg-primary/5 rounded-lg">
                        <p className="font-heading text-xs text-accentcyan mb-1">NAME</p>
                        <p className="font-paragraph text-secondaryForeground">
                          {formData.firstName} {formData.lastName}
                        </p>
                      </div>
                      <div className="p-4 bg-primary/5 rounded-lg">
                        <p className="font-heading text-xs text-accentcyan mb-1">COMPANY</p>
                        <p className="font-paragraph text-secondaryForeground">
                          {formData.company || 'Not provided'}
                        </p>
                      </div>
                      <div className="p-4 bg-primary/5 rounded-lg">
                        <p className="font-heading text-xs text-accentcyan mb-1">PHONE</p>
                        <p className="font-paragraph text-secondaryForeground">
                          {formData.phone}
                        </p>
                      </div>
                      <div className="p-4 bg-primary/5 rounded-lg">
                        <p className="font-heading text-xs text-accentcyan mb-1">BUSINESS TYPE</p>
                        <p className="font-paragraph text-secondaryForeground">
                          {formData.businessType}
                        </p>
                      </div>
                      {formData.desiredDomain && (
                        <div className="p-4 bg-primary/5 rounded-lg md:col-span-2">
                          <p className="font-heading text-xs text-accentcyan mb-1">DESIRED DOMAIN</p>
                          <p className="font-paragraph text-secondaryForeground">
                            {formData.desiredDomain}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Trial Info */}
                  <div className="border-t border-primary/10 pt-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-accentcyan/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Calendar className="w-6 h-6 text-accentcyan" />
                      </div>
                      <div className="text-left">
                        <h3 className="font-heading text-lg text-secondaryForeground mb-1">
                          Your 30-Day Trial Starts Now
                        </h3>
                        <p className="font-paragraph text-secondaryForeground/70">
                          Full access to all features. No credit card required. Cancel anytime.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Next Steps */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="bg-accentcyan/5 border border-accentcyan/20 rounded-lg p-6 mb-8 text-left"
              >
                <h3 className="font-heading text-lg text-secondaryForeground mb-4">
                  What's Next?
                </h3>
                <ol className="space-y-3">
                  <li className="flex gap-3">
                    <span className="font-heading text-accentcyan flex-shrink-0">1.</span>
                    <span className="font-paragraph text-secondaryForeground/80">
                      Check your email for a confirmation link and login credentials
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-heading text-accentcyan flex-shrink-0">2.</span>
                    <span className="font-paragraph text-secondaryForeground/80">
                      Complete your profile setup and configure your business phone
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-heading text-accentcyan flex-shrink-0">3.</span>
                    <span className="font-paragraph text-secondaryForeground/80">
                      Start building your first AI agent using our builder
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-heading text-accentcyan flex-shrink-0">4.</span>
                    <span className="font-paragraph text-secondaryForeground/80">
                      Deploy and start automating your business processes
                    </span>
                  </li>
                </ol>
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                <button
                  onClick={() => navigate('/')}
                  className="inline-flex items-center justify-center gap-2 bg-accentcyan text-primary font-heading text-base px-8 py-4 rounded-full hover:bg-accentcyan/90 transition-all transform hover:scale-105"
                >
                  Back to Home <ArrowRight className="w-5 h-5" />
                </button>
                <a
                  href={`mailto:${formData.email}`}
                  className="inline-flex items-center justify-center gap-2 border-2 border-accentcyan text-accentcyan font-heading text-base px-8 py-4 rounded-full hover:bg-accentcyan/5 transition-all"
                >
                  <Mail className="w-5 h-5" />
                  Check Email
                </a>
              </motion.div>

              {/* Redirect Notice */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="font-paragraph text-sm text-secondaryForeground/50 mt-8"
              >
                Redirecting to homepage in 5 seconds...
              </motion.p>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-primary pt-32 pb-16">
        <div className="max-w-[120rem] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl text-primaryForeground mb-6">
              START YOUR
              <br />
              FREE TRIAL
            </h1>
            <p className="font-paragraph text-lg text-primaryForeground/80 max-w-2xl mx-auto">
              Complete the form below to activate your 30-day free trial with full access to all features.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-24 bg-secondary">
        <div className="max-w-4xl mx-auto px-6">
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="bg-background p-8 md:p-12 rounded-lg border-2 border-primary/10"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <Label htmlFor="firstName" className="font-heading text-base text-secondaryForeground mb-2 block">
                  First Name *
                </Label>
                <Input
                  id="firstName"
                  type="text"
                  required
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className="w-full font-paragraph"
                />
              </div>
              
              <div>
                <Label htmlFor="lastName" className="font-heading text-base text-secondaryForeground mb-2 block">
                  Last Name *
                </Label>
                <Input
                  id="lastName"
                  type="text"
                  required
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className="w-full font-paragraph"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <Label htmlFor="email" className="font-heading text-base text-secondaryForeground mb-2 block">
                  Email Address *
                </Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full font-paragraph"
                />
              </div>
              
              <div>
                <Label htmlFor="phone" className="font-heading text-base text-secondaryForeground mb-2 block">
                  Phone Number *
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full font-paragraph"
                />
              </div>
            </div>

            <div className="mb-6">
              <Label htmlFor="company" className="font-heading text-base text-secondaryForeground mb-2 block">
                Company Name *
              </Label>
              <Input
                id="company"
                type="text"
                required
                value={formData.company}
                onChange={handleInputChange}
                className="w-full font-paragraph"
              />
            </div>

            <div className="mb-6">
              <Label htmlFor="businessType" className="font-heading text-base text-secondaryForeground mb-2 block">
                Business Type *
              </Label>
              <Select value={formData.businessType} onValueChange={(value) => handleChange('businessType', value)}>
                <SelectTrigger className="w-full font-paragraph">
                  <SelectValue placeholder="Select your business type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ecommerce">E-commerce</SelectItem>
                  <SelectItem value="saas">SaaS</SelectItem>
                  <SelectItem value="consulting">Consulting</SelectItem>
                  <SelectItem value="agency">Agency</SelectItem>
                  <SelectItem value="retail">Retail</SelectItem>
                  <SelectItem value="manufacturing">Manufacturing</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="mb-6">
              <Label htmlFor="desiredDomain" className="font-heading text-base text-secondaryForeground mb-2 block">
                Desired Domain Name
              </Label>
              <Input
                id="desiredDomain"
                type="text"
                value={formData.desiredDomain}
                onChange={handleInputChange}
                placeholder="yourbusiness.com"
                className="w-full font-paragraph"
              />
            </div>

            <div className="mb-6">
              <Label htmlFor="aiAgentInterest" className="font-heading text-base text-secondaryForeground mb-2 block">
                Primary AI Agent Interest *
              </Label>
              <Select value={formData.aiAgentInterest} onValueChange={(value) => handleChange('aiAgentInterest', value)}>
                <SelectTrigger className="w-full font-paragraph">
                  <SelectValue placeholder="What will you use AI agents for?" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="social-media">Social Media Management</SelectItem>
                  <SelectItem value="content">Content & Blog Writing</SelectItem>
                  <SelectItem value="customer-service">Customer Service & Support</SelectItem>
                  <SelectItem value="business-setup">Business Setup & Operations</SelectItem>
                  <SelectItem value="data-analysis">Data Analysis</SelectItem>
                  <SelectItem value="custom">Custom Development</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="mb-8">
              <Label htmlFor="additionalNotes" className="font-heading text-base text-secondaryForeground mb-2 block">
                Additional Notes
              </Label>
              <Textarea
                id="additionalNotes"
                value={formData.additionalNotes}
                onChange={handleInputChange}
                placeholder="Tell us more about your needs..."
                className="w-full font-paragraph min-h-32"
              />
            </div>

            <div className="bg-accentcyan/10 p-6 rounded-lg mb-8">
              <h3 className="font-heading text-lg text-secondaryForeground mb-3">
                Your Free Trial Includes:
              </h3>
              <ul className="space-y-2">
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accentcyan flex-shrink-0" />
                  <span className="font-paragraph text-sm text-secondaryForeground/80">Free business phone number</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accentcyan flex-shrink-0" />
                  <span className="font-paragraph text-sm text-secondaryForeground/80">Free domain registration</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accentcyan flex-shrink-0" />
                  <span className="font-paragraph text-sm text-secondaryForeground/80">Professional email hosting</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accentcyan flex-shrink-0" />
                  <span className="font-paragraph text-sm text-secondaryForeground/80">Full AI agent builder access</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accentcyan flex-shrink-0" />
                  <span className="font-paragraph text-sm text-secondaryForeground/80">All AI tools and templates</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accentcyan flex-shrink-0" />
                  <span className="font-paragraph text-sm text-secondaryForeground/80">30 days completely free</span>
                </li>
              </ul>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-accentcyan text-primary font-heading text-base px-8 py-4 rounded-full hover:bg-accentcyan/90 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                  Processing...
                </span>
              ) : (
                'Activate Free Trial'
              )}
            </button>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-destructive/10 border border-destructive text-destructive p-4 rounded-lg text-center font-paragraph text-sm mt-6"
              >
                {error}
              </motion.div>
            )}

            <p className="font-paragraph text-sm text-secondaryForeground/60 text-center mt-6">
              No credit card required. Cancel anytime during the trial period.
            </p>
          </motion.form>
        </div>
      </section>

      <Footer />
    </div>
  );
}
