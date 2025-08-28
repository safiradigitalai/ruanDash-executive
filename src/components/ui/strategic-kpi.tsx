import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { ArrowUp, ArrowDown, Minus } from "lucide-react"

interface StrategyKPIProps {
  title: string
  value: string
  change: number
  trend: 'up' | 'down' | 'flat'
  context: string
  impact: 'high' | 'medium' | 'low'
  className?: string
}

export function StrategyKPI({ 
  title, 
  value, 
  change, 
  trend, 
  context, 
  impact,
  className 
}: StrategyKPIProps) {
  const getTrendIcon = () => {
    switch (trend) {
      case 'up': return <ArrowUp className="h-4 w-4" />
      case 'down': return <ArrowDown className="h-4 w-4" />
      case 'flat': return <Minus className="h-4 w-4" />
    }
  }

  const getTrendStyle = () => {
    switch (trend) {
      case 'up': return 'kpi-positive'
      case 'down': return 'kpi-negative'
      case 'flat': return 'kpi-neutral'
    }
  }

  const getImpactBorder = () => {
    switch (impact) {
      case 'high': return 'border-l-4 border-l-red-500'
      case 'medium': return 'border-l-4 border-l-amber-500'
      case 'low': return 'border-l-4 border-l-green-500'
    }
  }

  return (
    <Card className={cn("strategic-card group relative overflow-hidden", getImpactBorder(), className)}>
      <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <CardContent className="p-6 relative z-10">
        <div className="space-y-3">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h3 className="executive-subtitle text-sm font-medium">{title}</h3>
            <span className={cn(
              "inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium",
              getTrendStyle()
            )}>
              {getTrendIcon()}
              <span>{Math.abs(change)}%</span>
            </span>
          </div>
          
          {/* Main Metric - Enhanced */}
          <div className="space-y-2">
            <div className="metric-primary text-4xl tracking-tight shimmer-effect text-yellow-400">
              {value}
            </div>
            <div className="w-12 h-1 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-full shadow-sm shadow-yellow-400/30" />
          </div>
          
          {/* Strategic Context */}
          <p className="insight-text text-sm">
            {context}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}