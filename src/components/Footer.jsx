import { Mail, Globe } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-2">Wellnex Systems</h3>
          <p className="text-gray-400 mb-6">
            Empowering Wellness Through Technology
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <a
              href="mailto:info@wellnexsystems.com"
              className="flex items-center gap-2 text-gray-300 hover:text-primary-400 transition-colors"
            >
              <Mail className="w-5 h-5" />
              info@wellnexsystems.com
            </a>
            <a
              href="https://www.wellnexsystems.com"
              className="flex items-center gap-2 text-gray-300 hover:text-primary-400 transition-colors"
            >
              <Globe className="w-5 h-5" />
              www.wellnexsystems.com
            </a>
          </div>
          <div className="border-t border-gray-800 pt-8">
            <p className="text-gray-500 text-sm">
              © 2025 Wellnex Systems. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
