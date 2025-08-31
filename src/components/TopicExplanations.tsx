import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Filter, BookOpen, Play, Zap, Lock } from 'lucide-react';

interface Resource {
  tipo: string;
  titulo: string;
  duracao?: string;
  perguntas?: number;
  requisito?: string;
  xp_ganho?: number;
  link: string;
}

interface Topic {
  tema: string;
  nivel: string;
  recursos_disponiveis: Resource[];
}

interface TopicExplanationsProps {
  topics: Topic[];
  filters: string[];
}

const TopicExplanations: React.FC<TopicExplanationsProps> = ({ topics, filters }) => {
  const [activeFilter, setActiveFilter] = useState<string>('Todos');
  const [filteredTopics] = useState<Topic[]>(topics);

  const getResourceIcon = (tipo: string) => {
    switch (tipo) {
      case 'Simulação VR': return <Zap className="w-5 h-5" />;
      case 'Quiz Prático': return <BookOpen className="w-5 h-5" />;
      default: return <Play className="w-5 h-5" />;
    }
  };

  const getLevelColor = (nivel: string) => {
    switch (nivel) {
      case 'Iniciante': return 'bg-success-100 text-success-700';
      case 'Intermediário': return 'bg-warning-100 text-warning-700';
      case 'Avançado': return 'bg-error-100 text-error-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center space-x-3 mb-6">
        <BookOpen className="w-6 h-6 text-primary-600" />
        <h2 className="text-xl font-semibold text-gray-900">Explicações por Tema</h2>
      </div>
      
      <p className="text-gray-600 mb-6">
        Aprofunde-se nos conceitos-chave com recursos interativos
      </p>

      <div className="flex items-center space-x-2 mb-6 overflow-x-auto">
        <Filter className="w-5 h-5 text-gray-400 flex-shrink-0" />
        {['Todos', ...filters].map((filter) => (
          <motion.button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
              activeFilter === filter
                ? 'bg-primary-100 text-primary-700'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {filter}
          </motion.button>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredTopics.map((topic, index) => (
          <motion.div
            key={index}
            className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <div className="p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-gray-900">{topic.tema}</h3>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(topic.nivel)}`}>
                  {topic.nivel}
                </span>
              </div>

              <div className="space-y-3">
                {topic.recursos_disponiveis.map((resource, resourceIndex) => (
                  <div
                    key={resourceIndex}
                    className="bg-gray-50 rounded-lg p-3 hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-start space-x-3">
                      <div className="text-primary-600 mt-0.5">
                        {getResourceIcon(resource.tipo)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-1">
                          <h4 className="font-medium text-sm text-gray-900 truncate">
                            {resource.titulo}
                          </h4>
                          {resource.requisito && (
                            <Lock className="w-3 h-3 text-gray-400 flex-shrink-0" />
                          )}
                        </div>
                        
                        <div className="flex items-center justify-between text-xs text-gray-600">
                          <div className="flex items-center space-x-2">
                            <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded">
                              {resource.tipo}
                            </span>
                            {resource.duracao && (
                              <span>{resource.duracao}</span>
                            )}
                            {resource.perguntas && (
                              <span>{resource.perguntas} perguntas</span>
                            )}
                          </div>
                          {resource.xp_ganho && (
                            <span className="font-medium text-primary-600">
                              +{resource.xp_ganho} XP
                            </span>
                          )}
                        </div>

                        {resource.requisito && (
                          <p className="text-xs text-warning-600 mt-1">
                            Requisito: {resource.requisito}
                          </p>
                        )}

                        <motion.button
                          className={`mt-2 w-full py-1.5 rounded text-xs font-medium transition-colors ${
                            resource.requisito
                              ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                              : 'bg-primary-600 text-white hover:bg-primary-700'
                          }`}
                          disabled={!!resource.requisito}
                          whileHover={!resource.requisito ? { scale: 1.02 } : {}}
                          whileTap={!resource.requisito ? { scale: 0.98 } : {}}
                        >
                          {resource.requisito ? 'Bloqueado' : 'Acessar'}
                        </motion.button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default TopicExplanations;
