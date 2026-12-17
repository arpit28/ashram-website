import PocketBase from "pocketbase";

export const pb = new PocketBase(process.env.NEXT_PUBLIC_POCKETBASE_URL || "http://127.0.0.1:8090");

// Auto-login admin on build if credentials provided (for dev only)
// In production, admins log in through /admin/login
export async function initAdmin() {
  if (process.env.PB_ADMIN_EMAIL && process.env.PB_ADMIN_PASSWORD) {
    try {
      await pb.admins.authWithPassword(
        process.env.PB_ADMIN_EMAIL,
        process.env.PB_ADMIN_PASSWORD
      );
    } catch (e) {
      // Admin already authenticated or credentials not set yet
    }
  }
}
