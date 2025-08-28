import * as React from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { LucideIcon, ArrowUp, ArrowDown } from "lucide-react"

interface MetricCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  value: string
  change?: number
  trend?: 'up' | 'down' | 'neutral'
  icon: LucideIcon
  color?: 'blue' | 'green' | 'red' | 'purple' | 'orange'
}

const colorVariants = {
  blue: {
    icon: "text-blue-600",
    gradient: "from-blue-50 to-blue-100/50",
    border: "border-blue-200/50",
    accent: "text-blue-700"
  },
  green: {
    icon: "text-green-600",
    gradient: "from-green-50 to-green-100/50",
    border: "border-green-200/50",
    accent: "text-green-700"
  },
  red: {
    icon: "text-red-600",
    gradient: "from-red-50 to-red-100/50",
    border: "border-red-200/50",
    accent: "text-red-700"
  },
  purple: {
    icon: "text-purple-600",
    gradient: "from-purple-50 to-purple-100/50",
    border: "border-purple-200/50",
    accent: "text-purple-700"
  },
  orange: {
    icon: "text-orange-600",
    gradient: "from-orange-50 to-orange-100/50",
    border: "border-orange-200/50",
    accent: "text-orange-700"
  }
}

export function MetricCard({
  title,
  value,
  change,
  trend = 'neutral',
  icon: Icon,
  color = 'blue',
  className,
  ...props
}: MetricCardProps) {
  const variant = colorVariants[color]
  
  return (
    <Card className={cn(
      "group relative overflow-hidden transition-all duration-500",
      "glass-card hover:shadow-glass-lg hover:-translate-y-2 hover:scale-[1.02]",
      "border-white/20 backdrop-blur-xl",
      "animate-fade-in hover:animate-breathe",
      className
    )} {...props}>
      <div className="absolute inset-0 bg-gradient-to-br from-white/30 via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />
      <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 rounded-xl blur opacity-0 group-hover:opacity-30 transition-all duration-500" />
      
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
        <div className="space-y-1">
          <p className="text-sm font-medium text-muted-foreground/80 editorial-text">
            {title}
          </p>
        </div>
        <div className={cn(
          "flex h-12 w-12 items-center justify-center rounded-xl relative",
          "glass-strong backdrop-blur-lg shadow-glass",
          "group-hover:scale-110 group-hover:rotate-3 transition-all duration-500"
        )}>
          <Icon className={cn("h-5 w-5", variant.icon)} />
        </div>
      </CardHeader>
      
      <CardContent className="space-y-3">
        <div className="space-y-1">
          <div className={cn(
            "text-3xl font-bold tracking-tight relative",
            "bg-gradient-to-br from-slate-900 to-slate-600 bg-clip-text text-transparent",
            "group-hover:from-slate-700 group-hover:to-slate-900 transition-all duration-300"
          )}>
            {value}
          </div>
          
          {change !== undefined && (
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-1">
                {trend === 'up' ? (
                  <ArrowUp className="h-4 w-4 text-emerald-600" />
                ) : trend === 'down' ? (
                  <ArrowDown className="h-4 w-4 text-red-500" />
                ) : null}
                
                <span className={cn(
                  "text-sm font-semibold",
                  trend === 'up' && "text-emerald-600",
                  trend === 'down' && "text-red-500",
                  trend === 'neutral' && "text-gray-600"
                )}>
                  {trend === 'neutral' ? '' : `${trend === 'up' ? '+' : ''}${change}%`}
                </span>
              </div>
              
              <span className="text-xs text-muted-foreground editorial-text">
                vs mês anterior
              </span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}