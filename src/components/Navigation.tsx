import React from 'react';
import { motion } from 'framer-motion';
import { Tab } from '../types';

interface NavigationProps {
  tabs: Tab[];
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const Navigation: React.FC<NavigationProps> = ({ tabs, activeTab, onTabChange }) => {
  return (
    <nav className="bg-white shadow-lg border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="text-2xl font-bold text-primary-600">
              LeadQuest
            </div>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {tabs.map((tab) => (
                <motion.button
                  key={tab.rota}
                  onClick={() => onTabChange(tab.rota)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center space-x-2 ${
                    activeTab === tab.rota
                      ? 'bg-primary-100 text-primary-700 shadow-md'
                      : 'text-gray-600 hover:text-primary-600 hover:bg-gray-50'
                  } ${tab.destaque ? 'ring-2 ring-primary-300 ring-opacity-50' : ''}`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-lg">{tab.icone}</span>
                  <span>{tab.nome}</span>
                  {tab.destaque && (
                    <motion.div
                      className="w-2 h-2 bg-primary-500 rounded-full"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  )}
                </motion.button>
              ))}
            </div>
          </div>
          
          <div className="md:hidden">
            <div className="grid grid-cols-4 gap-1">
              {tabs.map((tab) => (
                <motion.button
                  key={tab.rota}
                  onClick={() => onTabChange(tab.rota)}
                  className={`p-2 text-xs flex flex-col items-center ${
                    activeTab === tab.rota
                      ? 'text-primary-600'
                      : 'text-gray-500'
                  }`}
                  whileTap={{ scale: 0.9 }}
                >
                  <span className="text-lg">{tab.icone}</span>
                  <span className="truncate max-w-[50px]">{tab.nome}</span>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
