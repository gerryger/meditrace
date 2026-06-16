import {
  Activity,
  CalendarDays,
  FileText,
  FlaskConical,
  HeartPulse,
  LayoutDashboard,
  type LucideIcon,
  MessageSquare,
  Pill,
  Receipt,
  Settings,
  Share2,
  Syringe,
  TriangleAlert,
  Users,
} from "lucide-react";

export interface NavItem {
  /** key under the "nav" namespace in messages */
  labelKey: string;
  href: string;
  icon: LucideIcon;
  badge?: "messages" | "notifications";
}

export interface NavGroup {
  /** key under "nav"; omit for the primary (unlabeled) group */
  labelKey?: string;
  items: NavItem[];
}

export const navGroups: NavGroup[] = [
  {
    items: [{ labelKey: "dashboard", href: "/dashboard", icon: LayoutDashboard }],
  },
  {
    labelKey: "health",
    items: [
      { labelKey: "results", href: "/health/results", icon: FlaskConical },
      { labelKey: "medications", href: "/health/medications", icon: Pill },
      { labelKey: "allergies", href: "/health/allergies", icon: TriangleAlert },
      { labelKey: "immunizations", href: "/health/immunizations", icon: Syringe },
      { labelKey: "conditions", href: "/health/conditions", icon: HeartPulse },
      { labelKey: "vitals", href: "/health/vitals", icon: Activity },
      { labelKey: "documents", href: "/health/documents", icon: FileText },
    ],
  },
  {
    items: [
      { labelKey: "appointments", href: "/appointments", icon: CalendarDays },
      { labelKey: "messages", href: "/messages", icon: MessageSquare, badge: "messages" },
      { labelKey: "billing", href: "/billing", icon: Receipt },
      { labelKey: "sharing", href: "/sharing", icon: Share2 },
      { labelKey: "family", href: "/family", icon: Users },
      { labelKey: "profile", href: "/profile", icon: Settings },
    ],
  },
];
