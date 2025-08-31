import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Coins, TrendingUp, TrendingDown, Gift, Lock, Lightbulb, ChevronRight } from 'lucide-react';
import { Transaction, Recompensa } from '../types';

interface LiderCoinsProps {
  saldoAtual: number;
  transacoes: Transaction[];
  recompensas: Recompensa[];
  dicasGanho: string[];
}

const LiderCoins: React.FC<LiderCoinsProps> = ({ 
  saldoAtual, 
  transacoes, 
  recompensas, 
  dicasGanho 
}) => {
  const [activeTab, setActiveTab] = useState<'saldo' | 'historico' | 'recompensas' | 'dicas'>('saldo');

  const formatValue = (value: number) => {
    return value.toLocaleString('pt-BR');
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <div className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 p-6 text-white">
        <div className="flex items-center space-x-3 mb-4">
          <Coins className="w-8 h-8" />
          <h2 className="text-2xl font-bold">Lider Coins</h2>
        </div>
        
        <div className="flex items-center space-x-4">
          <div>
            <p className="text-yellow-100 text-sm">Saldo Atual</p>
            <motion.p 
              className="text-4xl font-bold"
              key={saldoAtual}
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              {formatValue(saldoAtual)}
            </motion.p>
          </div>
          <motion.div
            className="w-16 h-16 bg-yellow-300 rounded-full flex items-center justify-center"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          >
            <Coins className="w-8 h-8 text-yellow-600" />
          </motion.div>
        </div>

        <p className="text-yellow-100 mt-4">
          Sua moeda de aprendizado – Ganhe, gerencie e resgate recompensas
        </p>
      </div>

      <div className="border-b border-gray-200">
        <nav className="flex space-x-8 px-6">
          {[
            { key: 'saldo', label: 'Saldo', icon: Coins },
            { key: 'historico', label: 'Histórico', icon: TrendingUp },
            { key: 'recompensas', label: 'Recompensas', icon: Gift },
            { key: 'dicas', label: 'Dicas', icon: Lightbulb }
          ].map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key as any)}
              className={`py-4 px-2 border-b-2 font-medium text-sm flex items-center space-x-2 transition-colors ${
                activeTab === key
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </button>
          ))}
        </nav>
      </div>

      <div className="p-6">
        <AnimatePresence mode="wait">
          {activeTab === 'saldo' && (
            <motion.div
              key="saldo"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center py-8"
            >
              <motion.div
                className="w-32 h-32 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full mx-auto flex items-center justify-center mb-6"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Coins className="w-16 h-16 text-white" />
              </motion.div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {formatValue(saldoAtual)} Lider Coins
              </h3>
              <p className="text-gray-600">
                Continue aprendendo para ganhar mais coins!
              </p>
            </motion.div>
          )}

          {activeTab === 'historico' && (
            <motion.div
              key="historico"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4"
            >
              {transacoes.map((transacao, index) => (
                <motion.div
                  key={index}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      transacao.tipo === 'crédito' 
                        ? 'bg-success-100 text-success-600' 
                        : 'bg-error-100 text-error-600'
                    }`}>
                      {transacao.tipo === 'crédito' ? 
                        <TrendingUp className="w-5 h-5" /> : 
                        <TrendingDown className="w-5 h-5" />
                      }
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{transacao.descricao}</p>
                      <p className="text-sm text-gray-500">{formatDate(transacao.data)}</p>
                    </div>
                  </div>
                  <div className={`font-bold ${
                    transacao.tipo === 'crédito' ? 'text-success-600' : 'text-error-600'
                  }`}>
                    {transacao.tipo === 'crédito' ? '+' : '-'}{formatValue(Math.abs(transacao.valor))}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === 'recompensas' && (
            <motion.div
              key="recompensas"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4"
            >
              {recompensas.map((recompensa, index) => (
                <motion.div
                  key={index}
                  className={`border rounded-lg p-4 ${
                    recompensa.status === 'disponível' 
                      ? 'border-gray-200 hover:border-primary-300 hover:shadow-md' 
                      : 'border-gray-200 bg-gray-50'
                  } transition-all`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className={`font-semibold ${
                          recompensa.status === 'disponível' ? 'text-gray-900' : 'text-gray-500'
                        }`}>
                          {recompensa.recompensa}
                        </h3>
                        {recompensa.status === 'bloqueado' && (
                          <Lock className="w-4 h-4 text-gray-400" />
                        )}
                      </div>
                      <p className={`text-sm mb-3 ${
                        recompensa.status === 'disponível' ? 'text-gray-600' : 'text-gray-500'
                      }`}>
                        {recompensa.detalhes}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Coins className={`w-4 h-4 ${
                            recompensa.status === 'disponível' ? 'text-yellow-500' : 'text-gray-400'
                          }`} />
                          <span className={`font-bold ${
                            recompensa.status === 'disponível' ? 'text-gray-900' : 'text-gray-500'
                          }`}>
                            {formatValue(recompensa.custo)} coins
                          </span>
                        </div>
                        <motion.button
                          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                            recompensa.status === 'disponível'
                              ? 'bg-primary-600 text-white hover:bg-primary-700'
                              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          }`}
                          disabled={recompensa.status === 'bloqueado'}
                          whileHover={recompensa.status === 'disponível' ? { scale: 1.05 } : {}}
                          whileTap={recompensa.status === 'disponível' ? { scale: 0.95 } : {}}
                        >
                          {recompensa.status === 'disponível' ? 'Resgatar' : 'Bloqueado'}
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === 'dicas' && (
            <motion.div
              key="dicas"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4"
            >
              {dicasGanho.map((dica, index) => (
                <motion.div
                  key={index}
                  className="flex items-center space-x-3 p-4 bg-primary-50 rounded-lg border border-primary-200"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Lightbulb className="w-5 h-5 text-primary-600 flex-shrink-0" />
                  <p className="text-primary-800">{dica}</p>
                  <ChevronRight className="w-4 h-4 text-primary-600 flex-shrink-0" />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default LiderCoins;
