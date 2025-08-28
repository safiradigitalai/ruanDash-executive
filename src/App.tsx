import { StrategyKPI } from '@/components/ui/strategic-kpi';
import { ExecutiveSummary } from '@/components/ui/executive-summary';
import { RevenueComparison } from '@/components/ui/revenue-comparison';
import { LightningParallax } from '@/components/ui/lightning-parallax';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  BarChart3,
  Calendar,
  TrendingUp
} from 'lucide-react';

function App() {
  const strategicKPIs = [
    {
      title: "Receita Total",
      value: "R$ 2.65M",
      change: 22.3,
      trend: 'up' as const,
      context: "Meta trimestral de R$ 3.2M tem 83% de probabilidade. IA contribui 37%, Closers 63%.",
      impact: 'high' as const
    },
    {
      title: "ROI Campanhas",
      value: "4.2x",
      change: 28.7,
      trend: 'up' as const,
      context: "Google Ads lidera com 5.1x ROI. Meta Ads otimizada atingiu 3.8x. LinkedIn estável em 4.4x.",
      impact: 'high' as const
    },
    {
      title: "Eficiência Operacional",
      value: "91%",
      change: -3.2,
      trend: 'down' as const,
      context: "IA processou 8.4K leads (98% automação). Gargalo: handoff IA→Humanos em 6.2h média.",
      impact: 'medium' as const
    },
    {
      title: "Conversão Pipeline",
      value: "R$ 2.1M",
      change: 31.4,
      trend: 'up' as const,
      context: "IA qualifica 89% dos leads. Closers convertem 34.2% vs. meta 30%. Ciclo médio: 16.8 dias.",
      impact: 'high' as const
    }
  ];

  return (
    <div className="min-h-screen executive-bg">
      {/* Lightning Parallax Background */}
      <LightningParallax />
      
      {/* Modern Header Section - Premium Glassmorphism */}
      <div className="relative border-b border-yellow-400/20 bg-black/60 backdrop-blur-xl">
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/10 via-amber-500/10 to-yellow-300/10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 relative z-10">
          {/* Mobile-first Layout */}
          <div className="space-y-6 lg:space-y-0 lg:flex lg:items-center lg:justify-between">
            
            {/* Logo & Title Section */}
            <div className="flex items-start space-x-3 sm:space-x-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-yellow-400 to-amber-600 p-0.5 flex-shrink-0 shadow-lg shadow-yellow-400/20">
                <div className="w-full h-full rounded-[10px] bg-black/80 backdrop-blur-sm flex items-center justify-center">
                  <BarChart3 className="h-5 w-5 sm:h-6 sm:w-6 text-yellow-400" />
                </div>
              </div>
              <div className="min-w-0 flex-1">
                <h1 className="executive-title text-2xl sm:text-3xl lg:text-5xl tracking-tight leading-tight">
                  Dashboard Executivo
                </h1>
                <p className="executive-subtitle mt-1 text-sm sm:text-base text-gray-300">
                  Performance IA vs Closers Humanos
                </p>
                <p className="text-xs sm:text-sm text-gray-400 mt-0.5">
                  Head de Funis • Strider Digital
                </p>
              </div>
            </div>
            
            {/* Status Cards - Responsive Layout */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 lg:gap-6">
              {/* Live Data Card */}
              <div className="strategic-card px-4 py-3 flex items-center space-x-3 min-w-0">
                <div className="relative flex-shrink-0">
                  <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-yellow-400 rounded-full animate-ping absolute"></div>
                  <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-yellow-400 rounded-full shadow-sm shadow-yellow-400/50"></div>
                </div>
                <div className="space-y-0.5 min-w-0">
                  <div className="text-xs sm:text-sm font-semibold text-yellow-400">Live Data</div>
                  <div className="text-xs text-gray-400">Agora</div>
                </div>
              </div>
              
              {/* Date Card */}
              <div className="strategic-card px-4 py-3 flex items-center space-x-3 min-w-0">
                <Calendar className="h-4 w-4 sm:h-5 sm:w-5 text-yellow-400 flex-shrink-0" />
                <div className="space-y-0.5 min-w-0">
                  <div className="text-xs sm:text-sm font-semibold text-yellow-400">
                    {new Date().toLocaleDateString('pt-BR', { 
                      day: '2-digit', 
                      month: 'short'
                    })}
                  </div>
                  <div className="text-xs text-gray-400">
                    {new Date().toLocaleDateString('pt-BR', { 
                      year: 'numeric'
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8 sm:space-y-12">
        
        {/* Executive Summary - Hero Layout */}
        <div className="relative">
          <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10 rounded-3xl blur-xl" />
          <ExecutiveSummary className="relative" />
        </div>

        {/* Strategic KPIs - Magazine Layout */}
        <section className="space-y-12 sm:space-y-16">
          {/* Editorial Header */}
          <div className="editorial-header">
            <div className="editorial-divider" />
            <h2 className="executive-title text-3xl sm:text-4xl lg:text-5xl mb-3 sm:mb-4">Indicadores Estratégicos</h2>
            <p className="text-gray-300 text-base sm:text-lg lg:text-xl leading-relaxed mb-4 sm:mb-6">
              Métricas fundamentais que orientam decisões executivas e estratégias de crescimento
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 text-xs sm:text-sm text-gray-400">
              <span className="font-medium">Últimos 30 dias</span>
              <div className="hidden sm:block w-1.5 h-1.5 bg-yellow-400 rounded-full shadow-sm shadow-yellow-400/30" />
              <span className="font-medium">Atualização em tempo real</span>
            </div>
          </div>
          
          {/* Premium Grid - Magazine Style */}
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
              {strategicKPIs.map((kpi, index) => (
                <div 
                  key={index} 
                  className="fade-in" 
                  style={{ animationDelay: `${index * 200}ms` } as React.CSSProperties}
                >
                  <StrategyKPI 
                    {...kpi} 
                    className="magazine-card h-full" 
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Revenue Analysis - Editorial Feature */}
        <section className="space-y-12">
          <div className="editorial-header">
            <div className="editorial-divider" />
            <h2 className="executive-title text-4xl mb-4">Análise de Receita</h2>
            <p className="text-gray-300 text-lg leading-relaxed">
              Comparação estratégica entre canais de geração de receita e oportunidades de otimização
            </p>
          </div>
          
          <div className="relative max-w-6xl mx-auto">
            <div className="absolute -inset-8 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-green-500/5 rounded-3xl" />
            <RevenueComparison className="relative fade-in" />
          </div>
        </section>

        {/* Predictive Intelligence - Editorial Section */}
        <section className="space-y-16">
          <div className="editorial-header">
            <div className="editorial-divider" />
            <h2 className="executive-title text-5xl mb-4">Inteligência Preditiva</h2>
            <p className="text-gray-300 text-xl leading-relaxed">
              IA avançada para decisões estratégicas e oportunidades de crescimento
            </p>
          </div>
          
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              {/* Forecast Card - Premium */}
              <Card className="magazine-card border-l-4 border-l-yellow-400 relative overflow-hidden group fade-in">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-yellow-400/8 to-transparent rounded-full -mr-16 -mt-16" />
                <CardHeader className="pb-4 relative z-10">
                  <div className="flex items-center space-x-3">
                    <TrendingUp className="h-6 w-6 text-yellow-400" />
                    <CardTitle className="executive-subtitle text-xl text-white">Forecast Q4</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6 relative z-10">
                  <div>
                    <div className="metric-primary text-3xl text-yellow-400 shimmer-effect">R$ 3.18M</div>
                    <div className="text-gray-300 text-sm mt-1">Receita Projetada Q4</div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-300 font-medium">Probabilidade:</span>
                      <span className="font-bold text-yellow-400">83%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-300 font-medium">Cenário Otimista:</span>
                      <span className="font-bold text-white">R$ 3.45M</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-300 font-medium">Cenário Conservador:</span>
                      <span className="font-bold text-white">R$ 2.85M</span>
                    </div>
                  </div>

                  <div className="bg-yellow-400/10 border border-yellow-400/20 p-4 rounded-xl">
                    <p className="text-gray-300 text-sm">
                      <strong className="text-yellow-400">Ação recomendada:</strong> Acelerar handoff IA→Closers em 20% 
                      para capturar R$ 420K adicional.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Risk Analysis - Premium */}
              <Card className="magazine-card border-l-4 border-l-amber-400 relative overflow-hidden group fade-in" style={{ animationDelay: '200ms' } as React.CSSProperties}>
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-amber-400/8 to-transparent rounded-full -mr-16 -mt-16" />
                <CardHeader className="pb-4 relative z-10">
                  <CardTitle className="executive-subtitle text-xl text-white">Análise de Riscos</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6 relative z-10">
                  <div className="space-y-4">
                    <div className="bg-amber-400/10 border border-amber-400/20 p-4 rounded-xl">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-semibold text-white">Handoff IA→Closers</span>
                        <span className="text-sm font-bold text-amber-400">6.2h vs 4h</span>
                      </div>
                      <p className="text-gray-300 text-sm">
                        Impacto: <strong className="text-white">R$ 125K</strong> em pipeline perdido
                      </p>
                    </div>

                    <div className="bg-red-400/10 border border-red-400/20 p-4 rounded-xl">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-semibold text-white">Eficiência Operacional</span>
                        <span className="text-sm font-bold text-red-400">91% vs 94%</span>
                      </div>
                      <p className="text-gray-300 text-sm">
                        Oportunidade: <strong className="text-white">R$ 280K</strong> trimestre
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-gray-600">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-300 font-medium">Score de Risco:</span>
                      <span className="font-bold text-amber-400">Baixo</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Next Actions - Premium */}
              <Card className="magazine-card border-l-4 border-l-green-400 relative overflow-hidden group fade-in" style={{ animationDelay: '400ms' } as React.CSSProperties}>
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-400/8 to-transparent rounded-full -mr-16 -mt-16" />
                <CardHeader className="pb-4 relative z-10">
                  <CardTitle className="executive-subtitle text-xl text-white">Próximas Ações</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6 relative z-10">
                  <div className="space-y-4">
                    <div className="flex items-start space-x-4">
                      <div className="w-3 h-3 bg-green-400 rounded-full mt-2 flex-shrink-0 shadow-sm"></div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-white">Otimizar handoff IA→Closers</p>
                        <p className="text-gray-300 text-sm mt-0.5">Esta semana • Alto impacto</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="w-3 h-3 bg-yellow-400 rounded-full mt-2 flex-shrink-0 shadow-sm"></div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-white">Expandir budget Google Ads</p>
                        <p className="text-gray-300 text-sm mt-0.5">Próxima semana • Alto impacto</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="w-3 h-3 bg-blue-400 rounded-full mt-2 flex-shrink-0 shadow-sm"></div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-white">Implementar automação follow-up</p>
                        <p className="text-gray-300 text-sm mt-0.5">10 dias • Médio impacto</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-green-400/10 border border-green-400/20 p-4 rounded-xl">
                    <p className="text-gray-300 text-sm">
                      <strong className="text-green-400">Impacto estimado:</strong> +R$ 545K em receita adicional Q4
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="pt-8 mt-12 border-t border-yellow-400/20 relative z-10">
          <div className="flex justify-between items-center text-sm text-gray-400">
            <div>
              <span className="font-medium text-yellow-400">Dashboard Executivo de Funis</span> • Strider Digital
            </div>
            <div>
              Última atualização: {new Date().toLocaleString('pt-BR')}
            </div>
          </div>
        </footer>

      </div>
    </div>
  );
}

export default App;