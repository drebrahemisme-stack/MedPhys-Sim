// ── ENUMS & TYPES ──
export type PreferredMode = 'guided' | 'assessment';
export type UserRole = 'trainee' | 'physicist' | 'admin';
export type RegistrationStatus = 'pending' | 'approved' | 'rejected' | 'revoked' | 'demo';
export type AuthProvider = 'google' | 'email' | 'anonymous';
export type RequestStatus = 'pending' | 'approved' | 'rejected';

// ── 1. Tenant ──
export interface Tenant {
  id: string;
  name: string;
  type: string;
  contactEmail: string;
}

// ── 2. UserTypeDefinition ──
export interface UserTypeDefinition {
  id: string; // 'student' | 'expert'
  name: string;
  description: string;
  defaultPreferredMode: PreferredMode;
  defaultGrantTemplate: string;
}

// ── 3. AccessGrant (Features & Grant) ──
export interface AccessGrantFeatures {
  guidedMode: boolean;
  assessmentMode: boolean;
  lectures: boolean;
  scenarios: boolean;
  skillTree: boolean;
  alignmentRoom: boolean;
  dosimetryTests: boolean;
}

export interface AccessGrant {
  id: string;
  userId: string;
  deviceType: string; // e.g., 'ct', 'x-ray'
  features: AccessGrantFeatures;
  grantedAt: number; // Using timestamp number for now
}

// ── 4. User ──
export interface User {
  id: string;
  tenantId: string;
  email: string;
  authProvider: AuthProvider;
  userTypeId: string;
  role: UserRole;
  registrationStatus: RegistrationStatus;
  preferredMode: PreferredMode;
  accessGrants: AccessGrant[];
}

// ── 5. RegistrationRequest ──
export interface RegistrationRequest {
  id: string;
  email: string;
  displayName: string;
  userTypeId: string;
  requestedDevices: string[];
  message: string;
  status: RequestStatus;
  reviewedBy?: string;
}

// ── 6. SystemSettings ──
export interface SystemSettings {
  autoApprove: {
    enabled: boolean;
    delayMinutes: number;
  };
  demoMode: {
    enabled: boolean;
    durationMinutes: number;
  };
}
