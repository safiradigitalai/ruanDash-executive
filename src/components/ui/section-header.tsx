import { cn } from "@/lib/utils"
import { LucideIcon } from "lucide-react"

interface SectionHeaderProps {
  title: string
  description?: string
  icon?: LucideIcon
  badge?: string
  className?: string
}

export function SectionHeader({
  title,
  description,
  icon: Icon,
  badge,
  className
}: SectionHeaderProps) {
  return (
    <div className={cn("space-y-3", className)}>
      <div className="flex items-center space-x-3">
        {Icon && (
          <div className="flex h-12 w-12 items-center justify-center rounded-xl glass-strong backdrop-blur-lg shadow-glass relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <Icon className="h-6 w-6 text-slate-700 relative z-10 group-hover:scale-110 transition-transform duration-300" />
          </div>
        )}
        
        <div className="flex-1">
          <div className="flex items-center space-x-3">
            <h2 className="text-display-md editorial-display">
              {title}
            </h2>
            
            {badge && (
              <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                {badge}
              </span>
            )}
          </div>
          
          {description && (
            <p className="mt-1 text-base editorial-subtext">
              {description}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}