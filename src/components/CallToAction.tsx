import React from 'react';
import { motion } from 'framer-motion';
import { Zap, ArrowRight } from 'lucide-react';

interface CallToActionProps {
  texto: string;
  botao: string;
  rota: string;
  destaque: string;
  onNavigate: (route: string) => void;
}

const CallToAction: React.FC<CallToActionProps> = ({ 
  texto, 
  botao, 
  rota, 
  destaque, 
  onNavigate 
}) => {
  return (
    <motion.div
      className="bg-gradient-to-r from-primary-600 via-blue-600 to-purple-600 rounded-xl p-6 text-white relative overflow-hidden"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/20 to-orange-400/20 animate-pulse-slow"></div>
      
      <div className="relative z-10">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <Zap className="w-6 h-6 text-yellow-300" />
              <h3 className="text-xl font-bold">{texto}</h3>
            </div>
            
            <motion.p 
              className="text-yellow-200 font-medium mb-4"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {destaque}
            </motion.p>
            
            <motion.button
              onClick={() => onNavigate(rota)}
              className="bg-white text-primary-600 px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors flex items-center space-x-2 shadow-lg"
              whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(0,0,0,0.2)" }}
              whileTap={{ scale: 0.95 }}
            >
              <span>{botao}</span>
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </div>
          
          <motion.div
            className="hidden md:block"
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <div className="w-24 h-24 bg-yellow-400 rounded-full flex items-center justify-center">
              <Zap className="w-12 h-12 text-yellow-800" />
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default CallToAction;
