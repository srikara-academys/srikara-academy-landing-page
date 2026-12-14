import crypto from "node:crypto";
import type { AdminUserRecord } from "@/types";

// Default initial staff password: SrikaraAdmin@2026
const DEFAULT_ADMIN_HASH = `srikara_salt_2026:${crypto
  .scryptSync("SrikaraAdmin@2026", "srikara_salt_2026", 32)
  .toString("hex")}`;

export const SEED_ADMIN_USERS: AdminUserRecord[] = [
  {
    id: "adm-super",
    email: "superadmin@srikaraacademy.com",
    name: "Super Administrator",
    role: "SUPER_ADMIN",
    passwordHash: DEFAULT_ADMIN_HASH,
    active: true,
  },
  {
    id: "adm-content",
    email: "content@srikaraacademy.com",
    name: "Content Manager",
    role: "CONTENT_MANAGER",
    passwordHash: DEFAULT_ADMIN_HASH,
    active: true,
  },
  {
    id: "adm-admissions",
    email: "admissions@srikaraacademy.com",
    name: "Admissions Manager",
    role: "ADMISSIONS_MANAGER",
    passwordHash: DEFAULT_ADMIN_HASH,
    active: true,
  },
  {
    id: "adm-marketing",
    email: "marketing@srikaraacademy.com",
    name: "Marketing Manager",
    role: "MARKETING_MANAGER",
    passwordHash: DEFAULT_ADMIN_HASH,
    active: true,
  },
];
