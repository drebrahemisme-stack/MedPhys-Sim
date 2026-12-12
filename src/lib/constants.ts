export const COLLECTIONS = {
  TENANTS: 'tenants',
  USER_TYPES: 'userTypes',
  USERS: 'users',
  ACCESS_GRANTS: 'accessGrants',
  REGISTRATION_REQUESTS: 'registrationRequests',
  SYSTEM_SETTINGS: 'systemSettings',
} as const;

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  WAITING: '/waiting',
  ADMIN: '/admin',
  ADMIN_REQUESTS: '/admin/requests',
  DEMO: '/demo', // تمت الإضافة
} as const;

export const DEFAULT_TENANT_ID = 'default-tenant';

export const FEATURES = {
  GUIDED_MODE: 'guidedMode',
  ASSESSMENT_MODE: 'assessmentMode',
  LECTURES: 'lectures',
  SCENARIOS: 'scenarios',
  SKILL_TREE: 'skillTree',
  ALIGNMENT_ROOM: 'alignmentRoom',
  DOSIMETRY_TESTS: 'dosimetryTests',
} as const;
