export type Role = 'patient' | 'doctor' | 'receptionist' | 'admin';
export type ScreenKind =
  | 'login' | 'otp' | 'splash' | 'dashboard' | 'list' | 'detail' | 'form'
  | 'success' | 'calendar' | 'queue' | 'notifications' | 'video' | 'profile'
  | 'empty' | 'error' | 'search' | 'reports' | 'billing' | 'consultation'
  | 'waiting' | 'processing' | 'warning';

export type ActionTone = 'primary' | 'ghost' | 'danger';
export interface ScreenAction { label: string; route: string; icon?: string; tone?: ActionTone; }
export interface FieldConfig { label: string; placeholder: string; keyboard?: string; }
export interface ScreenSection { title: string; rows: string[][]; }
export interface ScreenConfig {
  role: Role;
  id: string;
  title: string;
  kind: ScreenKind;
  subtitle?: string;
  showBottomNav?: boolean;
  fields?: FieldConfig[];
  primary?: ScreenAction;
  secondary?: ScreenAction;
  actions?: ScreenAction[];
  stats?: string[][];
  sections?: ScreenSection[];
  chips?: string[];
  items?: string[][];
  itemRoute?: string;
}
export interface BottomTabItem { label: string; icon: string; route: string; }
