import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { TrendingUp, TrendingDown, AlertCircle } from "lucide-react"

interface ExecutiveSummaryProps {
  className?: string
}

export function ExecutiveSummary({ className }: ExecutiveSummaryProps) {
  return (
    <Card className={cn("strategic-card relative overflow-hidden", className)}>
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />
      <CardHeader className="pb-6 relative">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center">
            <TrendingUp className="h-6 w-6 text-white" />
          </div>
          <div>
            <CardTitle className="executive-title text-3xl">Resumo Executivo</CardTitle>
            <p className="insight-text mt-1">Síntese estratégica das principais oportunidades e riscos</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Strategic Win */}
        <div className="strategic-insight rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <TrendingUp className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <h3 className="font-semibold text-slate-900 mb-1">Oportunidade Estratégica</h3>
              <p className="insight-text text-sm">
                IA escalou 31.4% este mês processando 8.4K leads com ticket R$ 116. 
                <strong className="text-slate-900"> ROI 4.2x valida expansão: +R$ 420K potencial mensal</strong>.
              </p>
            </div>
          </div>
        </div>

        {/* Critical Alert */}
        <div className="critical-insight rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <AlertCircle className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <h3 className="font-semibold text-slate-900 mb-1">Atenção Requerida</h3>
              <p className="insight-text text-sm">
                Handoff IA→Closers em 6.2h média (meta: 4h). Gargalo operacional. 
                <strong className="text-slate-900"> Otimização pode recuperar R$ 125K em pipeline perdido</strong>.
              </p>
            </div>
          </div>
        </div>

        {/* Performance Gap */}
        <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
          <div className="flex items-start space-x-3">
            <TrendingDown className="h-5 w-5 text-slate-600 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <h3 className="font-semibold text-slate-900 mb-1">Gap de Performance</h3>
              <p className="insight-text text-sm">
                Closers com ciclo 16.8 dias vs. meta 14 dias. Conversão 34.2% supera meta 30%. 
                <strong className="text-slate-900"> Redução para 14.5 dias = +R$ 280K trimestre</strong>.
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}