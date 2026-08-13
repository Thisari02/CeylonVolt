import {
  Bell,
  Calculator,
  Gauge,
  History,
  Lightbulb,
  UserCircle,
  TrendingUp,
  Settings,
} from 'lucide-react';
import type { NavItem, QuickActionItem } from '../types/navigation';

export const navItems: NavItem[] = [
  { label: 'Dashboard', path: '/', icon: Gauge },
  { label: 'Calculator', path: '/calculator', icon: Calculator },
  { label: 'History', path: '/history', icon: History },
  { label: 'Insights', path: '/insights', icon: Lightbulb },
  { label: 'Alerts', path: '/alerts', icon: Bell },
  { label: 'Profile', path: '/profile', icon: UserCircle },
];

export const quickActions: QuickActionItem[] = [
  {
    title: 'Run Bill Estimator',
    description: 'Calculate this month using current usage.',
    icon: Calculator,
  },
  {
    title: 'View Peak Usage',
    description: 'Inspect time slots with highest draw.',
    icon: TrendingUp,
  },
  {
    title: 'Optimize Devices',
    description: 'Get tailored recommendations to cut costs.',
    icon: Settings,
  },
];

export const dashboardMetrics = [
  { title: 'Current Bill', value: 'LKR 8,420', trend: '+4.2% vs last month', positive: false },
  { title: 'Energy Consumption', value: '412 kWh', trend: '-6.7% efficiency gain', positive: true },
  { title: 'Predicted Month-End', value: 'LKR 9,750', trend: 'Within your target range', positive: true },
  { title: 'Energy Score', value: '82/100', trend: '+5 points this cycle', positive: true },
];

export const monthlyConsumption = [
  { month: 'Jan', units: 372 },
  { month: 'Feb', units: 390 },
  { month: 'Mar', units: 408 },
  { month: 'Apr', units: 384 },
  { month: 'May', units: 401 },
  { month: 'Jun', units: 412 },
];
