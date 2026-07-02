import {
  Award,
  BookOpen,
  Building2,
  Calculator,
  CalendarDays,
  CheckCircle2,
  FileText,
  Flag,
  FlaskConical,
  Handshake,
  Heart,
  LineChart,
  MessageSquare,
  Search,
  Shield,
  Sparkles,
  Star,
  Trophy,
  Users,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  award: Award,
  book: BookOpen,
  building: Building2,
  calculator: Calculator,
  calendar: CalendarDays,
  chart: LineChart,
  chat: MessageSquare,
  check: CheckCircle2,
  file: FileText,
  flag: Flag,
  flask: FlaskConical,
  handshake: Handshake,
  heart: Heart,
  search: Search,
  shield: Shield,
  star: Star,
  teacher: GraduationCap,
  trophy: Trophy,
  users: Users,
};

export function Icon({
  name,
  className,
}: {
  name?: string | null;
  className?: string;
}) {
  const Cmp = (name && map[name]) || Sparkles;
  return <Cmp className={className} aria-hidden />;
}
