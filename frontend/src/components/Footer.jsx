import React from 'react';
import { Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#0a0a15] border-t border-purple-500/20 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">
              <span className="text-purple-400">Law</span>MC
            </h3>
            <p className="text-gray-400 mb-4">
              Loja oficial do servidor de Minecraft LawMC.
            </p>
            <div className="flex items-center space-x-2 text-gray-400">
              <Mail className="h-4 w-4" />
              <a href="mailto:suporte@lawmc.net" className="hover:text-purple-400 transition-colors">
                suporte@lawmc.net
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Links Úteis</h4>
            <ul className="space-y-2">
              <li>
                <a href="https://discord.lawmc.net" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-purple-400 transition-colors">
                  Discord
                </a>
              </li>
              <li>
                <a href="#categories" className="text-gray-400 hover:text-purple-400 transition-colors">
                  Produtos
                </a>
              </li>
              <li>
                <a href="#faq" className="text-gray-400 hover:text-purple-400 transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Server Info */}
          <div>
            <h4 className="text-white font-semibold mb-4">Conecte-se</h4>
            <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4">
              <p className="text-purple-300 text-sm mb-2">IP do Servidor:</p>
              <p className="text-white text-xl font-mono font-bold">lawmc.net</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-purple-500/20 pt-8 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} LawMC. Todos os direitos reservados.</p>
          <p className="mt-2">Minecraft é uma marca registrada da Mojang AB. Este site não é afiliado com a Mojang AB.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
