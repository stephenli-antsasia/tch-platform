import React, { createContext, useContext, useState, useCallback } from 'react';

const AuthContext = createContext(null);

export const ROLES = {
  EXTERNAL_USER: 'external_user',
  COMPANY_ADMIN: 'company_admin',
  COUNTER_STAFF: 'counter_staff',
  CERT_OFFICER: 'cert_officer',
  SUPERVISOR: 'supervisor',
  ADMIN: 'admin',
};

export const ROLE_LABELS = {
  [ROLES.EXTERNAL_USER]: 'External User',
  [ROLES.COMPANY_ADMIN]: 'Company Admin',
  [ROLES.COUNTER_STAFF]: 'Counter Staff',
  [ROLES.CERT_OFFICER]: 'Certification Officer',
  [ROLES.SUPERVISOR]: 'Supervisor / Manager',
  [ROLES.ADMIN]: 'System Administrator',
};

export const ROLE_COLORS = {
  [ROLES.EXTERNAL_USER]: 'blue',
  [ROLES.COMPANY_ADMIN]: 'cyan',
  [ROLES.COUNTER_STAFF]: 'green',
  [ROLES.CERT_OFFICER]: 'purple',
  [ROLES.SUPERVISOR]: 'orange',
  [ROLES.ADMIN]: 'red',
};

const PERMISSIONS = {
  [ROLES.EXTERNAL_USER]: {
    dashboard: true,
    tdec: { list: true, create: true, view: true, sign: true, submit: true, etas: false, reports: false },
    hkco: { list: true, create: true, view: true, sign: true, submit: true, etas: false, reports: false },
    platform: { notifications: true, documents: true, users: false, payments: true, membership: false, courier: true, audit: false },
    config: { fees: false, holidays: false, hscode: false, branches: false, roles: false },
    ai: { assistant: true, ocr: true, precheck: true },
  },
  [ROLES.COMPANY_ADMIN]: {
    dashboard: true,
    tdec: { list: true, create: true, view: true, sign: true, submit: true, etas: false, reports: false },
    hkco: { list: true, create: true, view: true, sign: true, submit: true, etas: false, reports: false },
    platform: { notifications: true, documents: true, users: true, payments: true, membership: true, courier: true, audit: false },
    config: { fees: false, holidays: false, hscode: false, branches: false, roles: false },
    ai: { assistant: true, ocr: true, precheck: true },
  },
  [ROLES.COUNTER_STAFF]: {
    dashboard: true,
    tdec: { list: true, create: true, view: true, sign: true, submit: true, etas: true, reports: false },
    hkco: { list: true, create: false, view: true, sign: false, submit: false, etas: false, reports: false },
    platform: { notifications: true, documents: true, users: false, payments: true, membership: false, courier: true, audit: false },
    config: { fees: false, holidays: false, hscode: false, branches: false, roles: false },
    ai: { assistant: true, ocr: true, precheck: true },
  },
  [ROLES.CERT_OFFICER]: {
    dashboard: true,
    tdec: { list: true, create: false, view: true, sign: false, submit: false, etas: false, reports: false },
    hkco: { list: true, create: true, view: true, sign: true, submit: true, etas: true, reports: false },
    platform: { notifications: true, documents: true, users: false, payments: true, membership: false, courier: true, audit: false },
    config: { fees: false, holidays: false, hscode: false, branches: false, roles: false },
    ai: { assistant: true, ocr: true, precheck: true },
  },
  [ROLES.SUPERVISOR]: {
    dashboard: true,
    tdec: { list: true, create: true, view: true, sign: true, submit: true, etas: true, reports: true },
    hkco: { list: true, create: true, view: true, sign: true, submit: true, etas: true, reports: true },
    platform: { notifications: true, documents: true, users: true, payments: true, membership: true, courier: true, audit: true },
    config: { fees: true, holidays: true, hscode: true, branches: true, roles: false },
    ai: { assistant: true, ocr: true, precheck: true },
  },
  [ROLES.ADMIN]: {
    dashboard: true,
    tdec: { list: true, create: true, view: true, sign: true, submit: true, etas: true, reports: true },
    hkco: { list: true, create: true, view: true, sign: true, submit: true, etas: true, reports: true },
    platform: { notifications: true, documents: true, users: true, payments: true, membership: true, courier: true, audit: true },
    config: { fees: true, holidays: true, hscode: true, branches: true, roles: true },
    ai: { assistant: true, ocr: true, precheck: true },
  },
};

const DEMO_USERS = {
  [ROLES.EXTERNAL_USER]: { id: 'U001', name: 'David Chan', email: 'david.chan@acmetrading.hk', company: 'Acme Trading Ltd', companyId: 'C001', role: ROLES.EXTERNAL_USER, branch: 'Central' },
  [ROLES.COMPANY_ADMIN]: { id: 'U002', name: 'Alice Wong', email: 'alice.wong@acmetrading.hk', company: 'Acme Trading Ltd', companyId: 'C001', role: ROLES.COMPANY_ADMIN, branch: 'Central' },
  [ROLES.COUNTER_STAFF]: { id: 'S001', name: 'Peter Lam', email: 'peter.lam@hkgcc.org.hk', company: 'HKGCC', companyId: 'HKGCC', role: ROLES.COUNTER_STAFF, branch: 'Central' },
  [ROLES.CERT_OFFICER]: { id: 'S002', name: 'Mary Cheung', email: 'mary.cheung@hkgcc.org.hk', company: 'HKGCC', companyId: 'HKGCC', role: ROLES.CERT_OFFICER, branch: 'Tsim Sha Tsui' },
  [ROLES.SUPERVISOR]: { id: 'S003', name: 'Lawrence Ho', email: 'lawrence.ho@hkgcc.org.hk', company: 'HKGCC', companyId: 'HKGCC', role: ROLES.SUPERVISOR, branch: 'Central' },
  [ROLES.ADMIN]: { id: 'A001', name: 'Admin User', email: 'admin@hkgcc.org.hk', company: 'HKGCC', companyId: 'HKGCC', role: ROLES.ADMIN, branch: 'Central' },
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [lang, setLang] = useState('en');

  const login = useCallback((role) => {
    setUser(DEMO_USERS[role]);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const hasPermission = useCallback((module, action) => {
    if (!user) return false;
    const perms = PERMISSIONS[user.role];
    if (!perms) return false;
    if (typeof action === 'undefined') return !!perms[module];
    return perms[module]?.[action] ?? false;
  }, [user]);

  const isInternal = useCallback(() => {
    if (!user) return false;
    return [ROLES.COUNTER_STAFF, ROLES.CERT_OFFICER, ROLES.SUPERVISOR, ROLES.ADMIN].includes(user.role);
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, lang, setLang, login, logout, hasPermission, isInternal }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be inside AuthProvider');
  return ctx;
}
