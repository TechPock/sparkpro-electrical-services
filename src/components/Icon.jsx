import {
  ShieldCheck,
  Clock,
  MessageSquare,
  Home,
  BadgeCheck,
  Building2,
  Send,
  MessagesSquare,
  FileText,
  CalendarCheck,
  HardHat,
  Zap,
} from 'lucide-react'

const iconMap = {
  shield: ShieldCheck,
  clock: Clock,
  message: MessageSquare,
  home: Home,
  badge: BadgeCheck,
  building: Building2,
  send: Send,
  messages: MessagesSquare,
  file: FileText,
  calendar: CalendarCheck,
  hardhat: HardHat,
  bolt: Zap,
}

/**
 * Renders a Lucide icon from a data-friendly string key.
 */
export default function Icon({ name, ...props }) {
  const Component = iconMap[name] ?? Zap
  return <Component {...props} />
}
