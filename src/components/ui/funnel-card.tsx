import * as React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { LucideIcon } from "lucide-react"

interface FunnelStage {
  stage: string
  value: number
  percentage: number
  color?: string
}

interface FunnelCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  description: string
  icon: LucideIcon
  stages: FunnelStage[]
  metrics?: Array<{
    label: string
    value: string
    accent?: string
  }>
  color: 'blue' | 'green' | 'purple' | 'orange'
}

const colorVariants = {
  blue: {
    icon: "text-blue-600",
    gradient: "from-blue-500 to-blue-600",
    light: "bg-blue-50",
    border: "border-blue-200/50"
  },
  green: {
    icon: "text-green-600", 
    gradient: "from-green-500 to-green-600",
    light: "bg-green-50",
    border: "border-green-200/50"
  },
  purple: {
    icon: "text-purple-600",
    gradient: "from-purple-500 to-purple-600", 
    light: "bg-purple-50",
    border: "border-purple-200/50"
  },
  orange: {
    icon: "text-orange-600",
    gradient: "from-orange-500 to-orange-600",
    light: "bg-orange-50", 
    border: "border-orange-200/50"
  }
}

export function FunnelCard({
  title,
  description,
  icon: Icon,
  stages,
  metrics = [],
  color,
  className,
  ...props
}: FunnelCardProps) {
  const variant = colorVariants[color]
  
  return (
    <Card className={cn(
      "group relative overflow-hidden transition-all duration-700",
      "glass-card hover:shadow-glass-xl hover:-translate-y-3 hover:scale-[1.01]",
      "border-white/25 backdrop-blur-xl",
      "animate-fade-in hover:animate-breathe",
      className
    )} {...props}>
      <div className="absolute inset-0 bg-gradient-to-br from-white/50 via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700" />
      <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-pink-500/20 rounded-xl blur opacity-0 group-hover:opacity-40 transition-all duration-700" />
      
      <CardHeader className="pb-4">
        <div className="flex items-center space-x-3">
          <div className={cn(
            "flex h-12 w-12 items-center justify-center rounded-xl relative",
            "glass-strong backdrop-blur-lg shadow-glass",
            "group-hover:scale-110 group-hover:rotate-3 transition-all duration-500"
          )}>
            <Icon className={cn("h-5 w-5", variant.icon)} />
          </div>
          
          <div className="flex-1">
            <CardTitle className="text-xl font-display bg-gradient-to-br from-slate-900 to-slate-600 bg-clip-text text-transparent">
              {title}
            </CardTitle>
            <CardDescription className="mt-1 editorial-subtext">
              {description}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <div className="space-y-4">
          {stages.map((stage, index) => (
            <div key={stage.stage} className="group/stage space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-foreground/80">
                  {stage.stage}
                </span>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-semibold">
                    {stage.value.toLocaleString()}
                  </span>
                  <Badge variant="outline" className="text-xs">
                    {stage.percentage.toFixed(1)}%
                  </Badge>
                </div>
              </div>
              
              <div className="relative">
                <div className="w-full bg-muted/60 rounded-full h-2.5 overflow-hidden">
                  <div 
                    className={cn(
                      "h-2.5 rounded-full transition-all duration-700 ease-out",
                      "bg-gradient-to-r", variant.gradient,
                      "group-hover/stage:shadow-glow"
                    )}
                    style={{ 
                      width: `${stage.percentage}%`,
                      animationDelay: `${index * 100}ms`
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {metrics.length > 0 && (
          <div className={cn(
            "grid gap-4 pt-4 border-t border-border/50",
            metrics.length === 2 ? "grid-cols-2" : "grid-cols-3"
          )}>
            {metrics.map((metric, index) => (
              <div key={index} className="text-center space-y-1">
                <div className={cn(
                  "text-2xl font-bold",
                  metric.accent || variant.icon
                )}>
                  {metric.value}
                </div>
                <div className="text-xs text-muted-foreground editorial-text">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}