import { Link } from 'react-router-dom';
import { Mail, Phone, Linkedin, Twitter, Github } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary text-primaryForeground">
      <div className="max-w-[120rem] mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <h3 className="font-heading text-xl mb-6">TRIUNE DELTA +</h3>
            <p className="font-paragraph text-sm text-primaryForeground/80">
              Empowering businesses with advanced AI solutions and comprehensive digital infrastructure.
            </p>
          </div>
          
          <div>
            <h4 className="font-heading text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="font-paragraph text-sm text-primaryForeground/80 hover:text-accentcyan transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/ai-examples" className="font-paragraph text-sm text-primaryForeground/80 hover:text-accentcyan transition-colors">
                  AI Examples
                </Link>
              </li>
              <li>
                <Link to="/ai-tools" className="font-paragraph text-sm text-primaryForeground/80 hover:text-accentcyan transition-colors">
                  AI Tools
                </Link>
              </li>
              <li>
                <Link to="/ai-capabilities" className="font-paragraph text-sm text-primaryForeground/80 hover:text-accentcyan transition-colors">
                  AI Capabilities
                </Link>
              </li>
              <li>
                <Link to="/ai-agent-builder" className="font-paragraph text-sm text-primaryForeground/80 hover:text-accentcyan transition-colors">
                  Agent Builder
                </Link>
              </li>
              <li>
                <Link to="/machine-learning" className="font-paragraph text-sm text-primaryForeground/80 hover:text-accentcyan transition-colors">
                  Machine Learning
                </Link>
              </li>
              <li>
                <Link to="/register" className="font-paragraph text-sm text-primaryForeground/80 hover:text-accentcyan transition-colors">
                  Register
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-heading text-lg mb-6">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-accentcyan" />
                <span className="font-paragraph text-sm text-primaryForeground/80">info@triunedelta.com</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-accentcyan" />
                <span className="font-paragraph text-sm text-primaryForeground/80">1-800-TRIUNE-1</span>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-heading text-lg mb-6">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center hover:bg-accentcyan transition-colors group">
                <Linkedin className="w-5 h-5 text-primaryForeground group-hover:text-primary" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center hover:bg-accentcyan transition-colors group">
                <Twitter className="w-5 h-5 text-primaryForeground group-hover:text-primary" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center hover:bg-accentcyan transition-colors group">
                <Github className="w-5 h-5 text-primaryForeground group-hover:text-primary" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-primaryForeground/20 mt-12 pt-8">
          <p className="font-paragraph text-sm text-primaryForeground/60 text-center">
            © {new Date().getFullYear()} Triune Delta Power Site. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
