export interface KPIData {
  title: string;
  value: string;
  change: number;
  trend: 'up' | 'down' | 'neutral';
  icon: string;
  color: 'blue' | 'green' | 'red' | 'purple' | 'orange';
}

export interface FunnelData {
  stage: string;
  value: number;
  percentage: number;
  color: string;
}

export interface TimeSeriesData {
  date: string;
  value: number;
  category?: string;
}

export interface Performance {
  ai: {
    leadsCapturados: number;
    tempoResposta: number;
    taxaEngajamento: number;
    conversaoVenda: number;
    receitaTotal: number;
    principaisObjeccoes: string[];
    origemLeads: Record<string, number>;
  };
  humanos: {
    leadsEncaminhados: number;
    conversaoAgendamento: number;
    conversaoFechamento: number;
    performancePorVendedor: Array<{
      nome: string;
      conversao: number;
      ticketMedio: number;
      tempoCiclo: number;
    }>;
    tempoMedioEsteira: number;
    perdasFunil: Record<string, number>;
  };
}

export interface PredictiveAnalytics {
  forecastReceita: {
    atual: number;
    previsto: number;
    probabilidade: number;
  };
  alertas: Array<{
    tipo: 'warning' | 'success' | 'info';
    titulo: string;
    descricao: string;
    timestamp: string;
  }>;
  sugestoes: Array<{
    categoria: string;
    sugestao: string;
    impacto: 'alto' | 'medio' | 'baixo';
  }>;
}