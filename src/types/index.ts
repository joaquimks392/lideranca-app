export interface Quiz {
  quiz_id: string;
  titulo: string;
  data: string;
  acertos: number;
  total: number;
  dificuldade: 'Fácil' | 'Média' | 'Difícil';
  detalhes: {
    perguntas_erradas: Array<{
      enunciado: string;
      sua_resposta: string;
      resposta_correta: string;
      explicacao: string;
    }>;
    microlearning_sugerido: {
      titulo: string;
      tipo: string;
      duracao: string;
      xp_bonus: number;
      link: string;
    };
  };
}

export interface Transaction {
  data: string;
  descricao: string;
  valor: number;
  tipo: 'crédito' | 'débito';
}

export interface Recompensa {
  recompensa: string;
  custo: number;
  status: 'disponível' | 'bloqueado';
  detalhes: string;
  link_resgate: string;
}

export interface Tab {
  nome: string;
  icone: string;
  rota: string;
  destaque?: boolean;
}
