import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Navigation from './components/Navigation';
import QuizHistory from './components/QuizHistory';
import TopicExplanations from './components/TopicExplanations';
import LiderCoins from './components/LiderCoins';
import CallToAction from './components/CallToAction';
import { Quiz, Transaction, Recompensa, Tab } from './types';

function App() {
  const [activeTab, setActiveTab] = useState('/estudos_quiz');

  // Mock data based on the provided JSON
  const tabs: Tab[] = [
    {
      nome: "Dashboard",
      icone: "📊",
      rota: "/dashboard"
    },
    {
      nome: "TriTeam Challenge",
      icone: "⚡",
      rota: "/triteam"
    },
    {
      nome: "Estudos dos Quiz",
      icone: "📚",
      rota: "/estudos_quiz",
      destaque: true
    },
    {
      nome: "Perfil",
      icone: "👤",
      rota: "/perfil"
    }
  ];

  const quizzes: Quiz[] = [
    {
      quiz_id: "qz_2023_001",
      titulo: "Liderança Situacional",
      data: "2023-10-15",
      acertos: 4,
      total: 5,
      dificuldade: "Média",
      detalhes: {
        perguntas_erradas: [
          {
            enunciado: "Qual ação demonstra liderança situacional em uma equipe estressada?",
            sua_resposta: "A) Ignorar o estresse e focar nos resultados",
            resposta_correta: "B) Realizar uma roda de escuta rápida",
            explicacao: "A liderança situacional requer adaptação ao contexto. Ignorar emoções reduz engajamento (estudo: Harvard Business Review, 2022)."
          }
        ],
        microlearning_sugerido: {
          titulo: "Liderança Situacional em 2 Minutos",
          tipo: "Vídeo",
          duracao: "2m 15s",
          xp_bonus: 25,
          link: "/microlearning/lideranca-situacional"
        }
      }
    },
    {
      quiz_id: "qz_2023_002",
      titulo: "Comunicação Assertiva",
      data: "2023-10-12",
      acertos: 5,
      total: 5,
      dificuldade: "Fácil",
      detalhes: {
        perguntas_erradas: [],
        microlearning_sugerido: {
          titulo: "Técnicas Avançadas de Comunicação",
          tipo: "Artigo",
          duracao: "5m",
          xp_bonus: 30,
          link: "/microlearning/comunicacao-avancada"
        }
      }
    },
    {
      quiz_id: "qz_2023_003",
      titulo: "Gestão de Conflitos",
      data: "2023-10-10",
      acertos: 3,
      total: 6,
      dificuldade: "Difícil",
      detalhes: {
        perguntas_erradas: [
          {
            enunciado: "Como mediar um conflito entre membros de equipe?",
            sua_resposta: "A) Tomar partido do membro mais produtivo",
            resposta_correta: "C) Facilitar um diálogo construtivo entre as partes",
            explicacao: "A mediação eficaz requer neutralidade e foco na resolução colaborativa, não na escolha de lados."
          },
          {
            enunciado: "Qual é o primeiro passo na resolução de conflitos?",
            sua_resposta: "B) Aplicar uma punição imediata",
            resposta_correta: "A) Entender as perspectivas de todas as partes",
            explicacao: "A compreensão das diferentes perspectivas é fundamental para encontrar soluções eficazes e duradouras."
          }
        ],
        microlearning_sugerido: {
          titulo: "Mediação de Conflitos na Prática",
          tipo: "Simulação",
          duracao: "8m",
          xp_bonus: 40,
          link: "/microlearning/mediacao-conflitos"
        }
      }
    }
  ];

  const topics = [
    {
      tema: "Feedback 360°",
      nivel: "Intermediário",
      recursos_disponiveis: [
        {
          tipo: "Simulação VR",
          titulo: "Reunião de Avaliação Realista",
          duracao: "5m",
          requisito: "50 Lider Coins",
          link: "/simulacao/feedback-360"
        },
        {
          tipo: "Quiz Prático",
          titulo: "Erros Comuns em Feedback",
          perguntas: 3,
          xp_ganho: 15,
          link: "/quiz/feedback-erros"
        }
      ]
    },
    {
      tema: "Inteligência Emocional",
      nivel: "Avançado",
      recursos_disponiveis: [
        {
          tipo: "Curso Interativo",
          titulo: "Desenvolvendo Autoconsciência",
          duracao: "12m",
          xp_ganho: 50,
          link: "/curso/autoconsciencia"
        }
      ]
    },
    {
      tema: "Delegação Eficaz",
      nivel: "Iniciante",
      recursos_disponiveis: [
        {
          tipo: "Vídeo Tutorial",
          titulo: "Primeiros Passos na Delegação",
          duracao: "3m",
          xp_ganho: 20,
          link: "/video/delegacao-basica"
        }
      ]
    }
  ];

  const transacoes: Transaction[] = [
    {
      data: "2023-10-15",
      descricao: "Bônus TriTeam Challenge (Equipe Rosa)",
      valor: 50,
      tipo: "crédito"
    },
    {
      data: "2023-10-14",
      descricao: "Resgate: E-book Liderança Criativa",
      valor: -100,
      tipo: "débito"
    },
    {
      data: "2023-10-13",
      descricao: "Quiz Completo: Gestão de Conflitos",
      valor: 25,
      tipo: "crédito"
    },
    {
      data: "2023-10-12",
      descricao: "Perfeito em Comunicação Assertiva",
      valor: 40,
      tipo: "crédito"
    }
  ];

  const recompensas: Recompensa[] = [
    {
      recompensa: "E-book Exclusivo: Liderança Criativa",
      custo: 100,
      status: "disponível",
      detalhes: "Guia prático com cases reais de inovação em liderança",
      link_resgate: "/resgate/ebook-lideranca-criativa"
    },
    {
      recompensa: "Sessão VIP com Mentor",
      custo: 200,
      status: "bloqueado",
      detalhes: "Requer nível Avançado (500 Lider Coins para liberar)",
      link_resgate: "/resgate/mentor-vip"
    },
    {
      recompensa: "Certificado de Liderança Digital",
      custo: 150,
      status: "disponível",
      detalhes: "Certificado reconhecido por empresas parceiras",
      link_resgate: "/resgate/certificado-digital"
    }
  ];

  const dicasGanho = [
    "Complete 3 TriTeam Challenges seguidos: +30 Lider Coins",
    "Acerte 5 perguntas no modo Revanche: +20 Lider Coins",
    "Compartilhe aprendizados no fórum: +10 Lider Coins por post",
    "Convide um amigo para a plataforma: +50 Lider Coins",
    "Complete um módulo sem erros: +35 Lider Coins"
  ];

  const handleTabChange = (route: string) => {
    setActiveTab(route);
    // In a real app, this would use React Router
  };

  const handleNavigate = (route: string) => {
    setActiveTab(route);
  };

  if (activeTab !== '/estudos_quiz') {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation tabs={tabs} activeTab={activeTab} onTabChange={handleTabChange} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <motion.div 
            className="text-center py-20"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {tabs.find(tab => tab.rota === activeTab)?.nome}
            </h1>
            <p className="text-gray-600 mb-8">
              Esta seção está em desenvolvimento. Volte para "Estudos dos Quiz" para ver a implementação completa.
            </p>
            <motion.button
              onClick={() => handleTabChange('/estudos_quiz')}
              className="bg-primary-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Ir para Estudos dos Quiz
            </motion.button>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation tabs={tabs} activeTab={activeTab} onTabChange={handleTabChange} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Domine a Liderança com os Estudos dos Quiz
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Revise perguntas, entenda conceitos e gerencie suas Lider Coins
          </p>
        </motion.div>

        {/* Content Sections */}
        <div className="space-y-12">
          {/* Quiz History Section */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <QuizHistory quizzes={quizzes} />
          </motion.section>

          {/* Topic Explanations Section */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <TopicExplanations 
              topics={topics} 
              filters={["Estratégia", "Comunicação", "Inovação"]} 
            />
          </motion.section>

          {/* Lider Coins Section */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <LiderCoins 
              saldoAtual={150}
              transacoes={transacoes}
              recompensas={recompensas}
              dicasGanho={dicasGanho}
            />
          </motion.section>

          {/* Call to Action Section */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <CallToAction 
              texto="Quer mais Lider Coins? Participe do TriTeam Challenge diário!"
              botao="Jogar Agora"
              rota="/triteam"
              destaque="🔥 Hoje: Dobro de Coins para a Equipe Verde!"
              onNavigate={handleNavigate}
            />
          </motion.section>
        </div>
      </main>
    </div>
  );
}

export default App;
