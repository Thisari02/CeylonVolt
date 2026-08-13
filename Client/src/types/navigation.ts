import type { LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  path: string;
  icon: LucideIcon;
}

export interface QuickActionItem {
  title: string;
  description: string;
  icon: LucideIcon;
}
