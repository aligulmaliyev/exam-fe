import {
  Award,
  BarChart3,
  BookOpen,
  Building2,
  Calendar,
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  Clock,
  Database,
  FileEdit,
  FileQuestion,
  FileText,
  FileUp,
  GraduationCap,
  Heart,
  Inbox,
  MessageCircle,
  School,
  Star,
  Users,
  Video,
} from "lucide-react"
import type { ReactNode } from "react"

import { Button } from "@/components/ui/button"

const ICON_MAP: Record<string, React.ElementType> = {
  Award,
  Inbox,
  Users,
  GraduationCap,
  Heart,
  School,
  ClipboardList,
  BookOpen,
  Database,
  BarChart3,
  FileText,
  Building2,
  MessageCircle,
  CalendarCheck,
  Calendar,
  Clock,
  Video,
  FileEdit,
  FileQuestion,
  CheckCircle2,
  FileUp,
  Star,
}

interface EmptyStateProps {
  icon?: string
  title: string
  description?: string
  action?: {
    label: string
    onClick: () => void
  }
  children?: ReactNode
}

export function EmptyState({ icon = "Inbox", title, description, action, children }: EmptyStateProps) {
  const Icon = ICON_MAP[icon] ?? Inbox

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center mb-4" aria-hidden="true">
        <Icon className="w-7 h-7 text-muted-foreground" aria-hidden="true" />
      </div>
      <h3 className="text-base font-semibold text-foreground">{title}</h3>
      {description && (
        <p className="text-sm text-muted-foreground mt-1 max-w-xs">{description}</p>
      )}
      {action && (
        <Button
          onClick={action.onClick}
          className="mt-4 bg-brand-secondary hover:bg-brand-secondary-light text-white"
          size="sm"
        >
          {action.label}
        </Button>
      )}
      {children}
    </div>
  )
}
