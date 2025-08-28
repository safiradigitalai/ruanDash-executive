import { KPIData, Performance, PredictiveAnalytics, FunnelData, TimeSeriesData } from '@/types/dashboard';

export const kpiData: KPIData[] = [
  {
    title: 'Receita Total',
    value: 'R$ 2.4M',
    change: 18.5,
    trend: 'up',
    icon: 'DollarSign',
    color: 'green'
  },
  {
    title: 'Meta Mensal',
    value: '87%',
    change: 12.3,
    trend: 'up',
    icon: 'Target',
    color: 'blue'
  },
  {
    title: 'ROI Campanhas',
    value: '3.4x',
    change: -2.1,
    trend: 'down',
    icon: 'TrendingUp',
    color: 'purple'
  },
  {
    title: 'Leads Totais',
    value: '8.2K',
    change: 24.8,
    trend: 'up',
    icon: 'Users',
    color: 'orange'
  }
];

export const performanceData: Performance = {
  ai: {
    leadsCapturados: 5420,
    tempoResposta: 0.3,
    taxaEngajamento: 68.5,
    conversaoVenda: 12.8,
    receitaTotal: 890000,
    principaisObjeccoes: ['Preço elevado', 'Não é prioridade', 'Falta de orçamento'],
    origemLeads: {
      'Google Ads': 2180,
      'Facebook': 1840,
      'LinkedIn': 890,
      'Orgânico': 510
    }
  },
  humanos: {
    leadsEncaminhados: 2780,
    conversaoAgendamento: 45.2,
    conversaoFechamento: 28.7,
    performancePorVendedor: [
      { nome: 'Carlos Silva', conversao: 32.1, ticketMedio: 15800, tempoCiclo: 14 },
      { nome: 'Ana Costa', conversao: 28.9, ticketMedio: 18200, tempoCiclo: 12 },
      { nome: 'Pedro Santos', conversao: 25.4, ticketMedio: 16500, tempoCiclo: 16 }
    ],
    tempoMedioEsteira: 18,
    perdasFunil: {
      'Sem verba': 35,
      'Não qualificado': 28,
      'Timing errado': 22,
      'Competição': 15
    }
  }
};

export const funnelAIData: FunnelData[] = [
  { stage: 'Leads Capturados', value: 5420, percentage: 100, color: 'hsl(var(--chart-1))' },
  { stage: 'Engajados', value: 3713, percentage: 68.5, color: 'hsl(var(--chart-2))' },
  { stage: 'Qualificados', value: 1626, percentage: 30.0, color: 'hsl(var(--chart-3))' },
  { stage: 'Vendas Diretas', value: 694, percentage: 12.8, color: 'hsl(var(--chart-4))' }
];

export const funnelHumanData: FunnelData[] = [
  { stage: 'Encaminhados pela IA', value: 2780, percentage: 100, color: 'hsl(var(--chart-1))' },
  { stage: 'Calls Agendadas', value: 1257, percentage: 45.2, color: 'hsl(var(--chart-2))' },
  { stage: 'Propostas Enviadas', value: 695, percentage: 25.0, color: 'hsl(var(--chart-3))' },
  { stage: 'Fechamentos', value: 798, percentage: 28.7, color: 'hsl(var(--chart-4))' }
];

export const revenueTimeSeriesData: TimeSeriesData[] = [
  { date: '2024-01', value: 1200000, category: 'IA' },
  { date: '2024-01', value: 1800000, category: 'Humanos' },
  { date: '2024-02', value: 1350000, category: 'IA' },
  { date: '2024-02', value: 1950000, category: 'Humanos' },
  { date: '2024-03', value: 1480000, category: 'IA' },
  { date: '2024-03', value: 2100000, category: 'Humanos' },
  { date: '2024-04', value: 1620000, category: 'IA' },
  { date: '2024-04', value: 2280000, category: 'Humanos' },
  { date: '2024-05', value: 1780000, category: 'IA' },
  { date: '2024-05', value: 2450000, category: 'Humanos' },
  { date: '2024-06', value: 1890000, category: 'IA' },
  { date: '2024-06', value: 2580000, category: 'Humanos' }
];

export const predictiveData: PredictiveAnalytics = {
  forecastReceita: {
    atual: 2400000,
    previsto: 2850000,
    probabilidade: 78.5
  },
  alertas: [
    {
      tipo: 'warning',
      titulo: 'Queda na Taxa de Resposta',
      descricao: 'IA apresentou queda de 15% na taxa de resposta esta semana',
      timestamp: '2024-06-15T10:30:00Z'
    },
    {
      tipo: 'success',
      titulo: 'Meta Trimestral',
      descricao: 'Com o ritmo atual, meta de R$ 3M será atingida em 8 dias',
      timestamp: '2024-06-15T09:15:00Z'
    },
    {
      tipo: 'info',
      titulo: 'Campanha Google Ads',
      descricao: 'ROI 2.3x acima da média - considere aumentar o budget',
      timestamp: '2024-06-15T08:45:00Z'
    }
  ],
  sugestoes: [
    {
      categoria: 'Mensagens IA',
      sugestao: 'Testar horários de 14h-16h com +23% de engajamento',
      impacto: 'alto'
    },
    {
      categoria: 'Segmentação',
      sugestao: 'Foco em leads do LinkedIn: maior LTV (R$ 18.2K)',
      impacto: 'medio'
    },
    {
      categoria: 'Follow-up',
      sugestao: 'Implementar sequência de 3 follow-ups automáticos',
      impacto: 'alto'
    }
  ]
};