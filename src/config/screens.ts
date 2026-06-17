import manifest from './screen-manifest.json';
import type { Role, ScreenConfig, BottomTabItem } from '../types';

export const screens = manifest.screens as ScreenConfig[];
export const bottomTabs = manifest.bottomTabs as Record<Role, BottomTabItem[]>;

export const roleEntryRoutes: Record<Role, string> = {
  patient: '/patient/shared_001_splash',
  doctor: '/doctor/doctor_001_login',
  receptionist: '/receptionist/receptionist_001_login',
  admin: '/admin/admin_001_login',
};

export function getScreenConfig(role?: string, id?: string): ScreenConfig | undefined {
  return screens.find((screen) => screen.role === role && screen.id === id);
}
