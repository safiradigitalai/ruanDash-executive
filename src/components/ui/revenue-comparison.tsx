import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { Bot, Users } from "lucide-react"

interface RevenueComparisonProps {
  className?: string
}

export function RevenueComparison({ className }: RevenueComparisonProps) {
  const aiData = {
    revenue: 980000,
    volume: 8420,
    ticketMedio: 116,
    efficiency: 0.2, // seconds response
    growthRate: 31.4
  }

  const humanData = {
    revenue: 1670000,
    volume: 892,
    ticketMedio: 18720,
    efficiency: 16.8, // days cycle
    growthRate: 18.1
  }

  const totalRevenue = aiData.revenue + humanData.revenue
  const aiPercentage = (aiData.revenue / totalRevenue) * 100
  const humanPercentage = (humanData.revenue / totalRevenue) * 100

  return (
    <Card className={cn("strategic-card relative overflow-hidden", className)}>
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-gradient-to-br from-blue-500/5 to-green-500/5 rounded-full blur-xl" />
      <CardHeader className="pb-6 relative z-10">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <CardTitle className="executive-title text-2xl">Estrutura de Receita</CardTitle>
            <div className="flex items-center space-x-2 text-sm">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-slate-500">Live</span>
            </div>
          </div>
          <p className="insight-text">Análise comparativa dos canais de geração de receita</p>
          <div className="flex space-x-4 text-xs">
            <span className="bg-slate-100 px-2 py-1 rounded text-slate-600">IA: Volume</span>
            <span className="bg-slate-100 px-2 py-1 rounded text-slate-600">Humanos: Valor</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-8 relative z-10">
        {/* Revenue Split Visualization */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="executive-subtitle">Distribuição de Receita</span>
            <span className="metric-secondary">R$ {(totalRevenue / 1000000).toFixed(1)}M Total</span>
          </div>
          
          <div className="flex h-3 rounded-full overflow-hidden bg-slate-100">
            <div 
              className="bg-blue-500 transition-all duration-500"
              style={{ width: `${aiPercentage}%` }}
            />
            <div 
              className="bg-green-500 transition-all duration-500"
              style={{ width: `${humanPercentage}%` }}
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-500 rounded"></div>
              <span className="insight-text">IA: {aiPercentage.toFixed(1)}%</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded"></div>
              <span className="insight-text">Closers: {humanPercentage.toFixed(1)}%</span>
            </div>
          </div>
        </div>

        {/* Strategic Comparison */}
        <div className="grid grid-cols-2 gap-6">
          {/* AI Channel */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Bot className="h-5 w-5 text-blue-600" />
              <h3 className="executive-subtitle font-semibold">Canal IA</h3>
            </div>
            
            <div className="space-y-3">
              <div>
                <div className="metric-secondary text-lg text-blue-600">
                  R$ {(aiData.revenue / 1000).toFixed(0)}K
                </div>
                <div className="insight-text text-xs">Receita Mensal</div>
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="insight-text">Volume:</span>
                  <span className="font-medium">{aiData.volume.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="insight-text">Ticket Médio:</span>
                  <span className="font-medium">R$ {aiData.ticketMedio}</span>
                </div>
                <div className="flex justify-between">
                  <span className="insight-text">Resposta:</span>
                  <span className="font-medium">{aiData.efficiency}s</span>
                </div>
                <div className="flex justify-between">
                  <span className="insight-text">Crescimento:</span>
                  <span className="font-medium text-green-600">+{aiData.growthRate}%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Human Channel */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Users className="h-5 w-5 text-green-600" />
              <h3 className="executive-subtitle font-semibold">Canal Humano</h3>
            </div>
            
            <div className="space-y-3">
              <div>
                <div className="metric-secondary text-lg text-green-600">
                  R$ {(humanData.revenue / 1000).toFixed(0)}K
                </div>
                <div className="insight-text text-xs">Receita Mensal</div>
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="insight-text">Volume:</span>
                  <span className="font-medium">{humanData.volume.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="insight-text">Ticket Médio:</span>
                  <span className="font-medium">R$ {humanData.ticketMedio.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="insight-text">Ciclo:</span>
                  <span className="font-medium">{humanData.efficiency}d</span>
                </div>
                <div className="flex justify-between">
                  <span className="insight-text">Crescimento:</span>
                  <span className="font-medium text-green-600">+{humanData.growthRate}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Strategic Insight */}
        <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
          <h4 className="font-semibold text-slate-900 text-sm mb-2">Insight Estratégico</h4>
          <p className="insight-text text-sm">
            IA processa <strong>9.4x mais volume</strong> com ticket 161x menor. 
            Estratégia de <strong>handoff qualificado IA → Closers</strong> pode aumentar receita em 
            <strong className="text-slate-900"> R$ 420K/mês</strong>.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}