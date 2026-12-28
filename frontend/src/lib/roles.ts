import { Users, CheckCircle, Shield, type LucideIcon } from 'lucide-react';
import type { UserRole } from '../types';

export interface RoleInfo {
  label: string;
  short: string;
  icon: LucideIcon;
  summary: string;
  can: string[];
  note?: string;
  /** Tailwind classes, spelled out so they are not purged */
  solid: string;
  selected: string;
}

// Keep these in step with canReview / isVerifier in backend/server.js
export const ROLES: Record<UserRole, RoleInfo> = {
  community_user: {
    label: 'Community member', short: 'Member', icon: Users,
    summary: 'Report what you see on the coast.',
    can: ['Send reports with photos or video', 'Follow what happens to them'],
    solid: 'bg-ocean-700', selected: 'border-ocean-700 bg-ocean-50',
  },
  community_validator: {
    label: 'Community validator', short: 'Validator', icon: CheckCircle,
    summary: 'Check reports from your community.',
    can: ['Rate pending reports', 'Mark them verified or rejected'],
    solid: 'bg-emerald-700', selected: 'border-emerald-700 bg-emerald-50',
  },
  verifier_protector: {
    label: 'Verifier', short: 'Verifier', icon: Shield,
    summary: 'For disaster response staff.',
    can: ['Work the review queue', 'Add relief camps'],
    note: 'An administrator must approve your account first.',
    solid: 'bg-coral-700', selected: 'border-coral-700 bg-coral-50',
  },
};

/** Mirrors canReview in backend/server.js; the server is what enforces it */
export const canReview = (user?: { role: UserRole; verificationStatus?: string } | null) =>
  user?.role === 'community_validator' || (user?.role === 'verifier_protector' && user.verificationStatus === 'verified');

export const ROLE_IDS = Object.keys(ROLES) as UserRole[];
export const isRole = (value: unknown): value is UserRole => ROLE_IDS.includes(value as UserRole);
