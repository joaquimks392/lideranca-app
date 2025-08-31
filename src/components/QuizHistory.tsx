import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, Trophy, Clock, AlertCircle, PlayCircle } from 'lucide-react';
import { Quiz } from '../types';

interface QuizHistoryProps {
  quizzes: Quiz[];
}

const QuizHistory: React.FC<QuizHistoryProps> = ({ quizzes }) => {
  const [expandedQuiz, setExpandedQuiz] = useState<string | null>(null);

  const getDifficultyColor = (dificuldade: string) => {
    switch (dificuldade) {
      case 'Fácil': return 'bg-success-100 text-success-600';
      case 'Média': return 'bg-warning-100 text-warning-600';
      case 'Difícil': return 'bg-error-100 text-error-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const getScoreColor = (acertos: number, total: number) => {
    const percentage = (acertos / total) * 100;
    if (percentage >= 80) return 'text-success-600';
    if (percentage >= 60) return 'text-warning-600';
    return 'text-error-600';
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center space-x-3 mb-6">
        <Trophy className="w-6 h-6 text-primary-600" />
        <h2 className="text-xl font-semibold text-gray-900">Histórico de Quiz</h2>
      </div>
      
      <p className="text-gray-600 mb-6">
        Acesse todas as perguntas já respondidas e analise seu desempenho
      </p>

      <div className="space-y-4">
        {quizzes.map((quiz) => (
          <motion.div
            key={quiz.quiz_id}
            className="border border-gray-200 rounded-lg overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div
              className="p-4 cursor-pointer hover:bg-gray-50 transition-colors"
              onClick={() => setExpandedQuiz(expandedQuiz === quiz.quiz_id ? null : quiz.quiz_id)}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="font-medium text-gray-900">{quiz.titulo}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(quiz.dificuldade)}`}>
                      {quiz.dificuldade}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{new Date(quiz.data).toLocaleDateString('pt-BR')}</span>
                    </div>
                    <div className={`font-semibold ${getScoreColor(quiz.acertos, quiz.total)}`}>
                      {quiz.acertos}/{quiz.total} acertos
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <div className="text-right">
                    <div className={`text-lg font-bold ${getScoreColor(quiz.acertos, quiz.total)}`}>
                      {Math.round((quiz.acertos / quiz.total) * 100)}%
                    </div>
                  </div>
                  {expandedQuiz === quiz.quiz_id ? 
                    <ChevronUp className="w-5 h-5 text-gray-400" /> : 
                    <ChevronDown className="w-5 h-5 text-gray-400" />
                  }
                </div>
              </div>
            </div>

            <AnimatePresence>
              {expandedQuiz === quiz.quiz_id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="border-t border-gray-200 bg-gray-50"
                >
                  <div className="p-4 space-y-4">
                    {quiz.detalhes.perguntas_erradas.length > 0 && (
                      <div>
                        <h4 className="font-medium text-gray-900 mb-3 flex items-center space-x-2">
                          <AlertCircle className="w-4 h-4 text-error-500" />
                          <span>Perguntas Incorretas</span>
                        </h4>
                        
                        {quiz.detalhes.perguntas_erradas.map((pergunta, index) => (
                          <div key={index} className="bg-white rounded-lg p-4 mb-3">
                            <p className="font-medium text-gray-900 mb-2">{pergunta.enunciado}</p>
                            <div className="space-y-2 text-sm">
                              <div className="flex items-start space-x-2">
                                <span className="text-error-600 font-medium">Sua resposta:</span>
                                <span className="text-gray-700">{pergunta.sua_resposta}</span>
                              </div>
                              <div className="flex items-start space-x-2">
                                <span className="text-success-600 font-medium">Resposta correta:</span>
                                <span className="text-gray-700">{pergunta.resposta_correta}</span>
                              </div>
                              <div className="bg-primary-50 p-3 rounded-lg">
                                <p className="text-primary-800 text-sm">{pergunta.explicacao}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {quiz.detalhes.microlearning_sugerido && (
                      <div className="bg-gradient-to-r from-primary-50 to-blue-50 rounded-lg p-4">
                        <h4 className="font-medium text-gray-900 mb-2 flex items-center space-x-2">
                          <PlayCircle className="w-4 h-4 text-primary-600" />
                          <span>Microlearning Sugerido</span>
                        </h4>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-primary-900">{quiz.detalhes.microlearning_sugerido.titulo}</p>
                            <p className="text-sm text-primary-700">
                              {quiz.detalhes.microlearning_sugerido.tipo} • {quiz.detalhes.microlearning_sugerido.duracao}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-medium text-primary-600">+{quiz.detalhes.microlearning_sugerido.xp_bonus} XP</p>
                            <motion.button
                              className="mt-1 px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors"
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              Assistir
                            </motion.button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default QuizHistory;
