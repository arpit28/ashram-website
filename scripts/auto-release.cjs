#!/usr/bin/env node
/**
 * 48-hour auto-release for pending bookings.
 *
 * Pending bookings (Rs 200 UPI deposit not yet verified) are automatically
 * marked "expired" 48 hours after creation, freeing the room.
 *
 * Usage: node scripts/auto-release.cjs
 * Required env: PB_ADMIN_EMAIL, PB_ADMIN_PASSWORD
 * Optional env: POCKETBASE_URL (default http://127.0.0.1:8090),
 *               RELEASE_AFTER_HOURS (default 48)
 *
 * Schedule example (cron, every hour):
 *   0 * * * * cd /path/to/haribol-mandir && \
 *     PB_ADMIN_EMAIL=admin@example.com PB_ADMIN_PASSWORD=... \
 *     node scripts/auto-release.cjs >> /var/log/haribol-autorelease.log 2>&1
 */

const PocketBase = require("pocketbase");

const RELEASE_AFTER_HOURS = parseInt(process.env.RELEASE_AFTER_HOURS || "48", 10);

async function main() {
  const email = process.env.PB_ADMIN_EMAIL;
  const password = process.env.PB_ADMIN_PASSWORD;
  if (!email || !password) {
    console.error("Missing PB_ADMIN_EMAIL or PB_ADMIN_PASSWORD");
    process.exit(1);
  }

  const pb = new PocketBase(process.env.POCKETBASE_URL || "http://127.0.0.1:8090");

  try {
    await pb.admins.authWithPassword(email, password);
  } catch (e) {
    console.error("Admin login failed:", e.message || e);
    process.exit(1);
  }

  const cutoff = new Date(Date.now() - RELEASE_AFTER_HOURS * 60 * 60 * 1000);
  const stale = await pb.collection("bookings").getFullList({
    filter: `status="pending" AND created < "${cutoff.toISOString()}"`,
  });

  if (stale.length === 0) {
    console.log(`No pending bookings older than ${RELEASE_AFTER_HOURS}h. Nothing to release.`);
    return;
  }

  let failed = 0;
  for (const b of stale) {
    try {
      await pb.collection("bookings").update(b.id, {
        status: "expired",
        internal_note:
          "Auto-released: deposit not verified within " +
          RELEASE_AFTER_HOURS +
          " hours.",
      });
      console.log(`Expired booking ${b.id} (ref ${b.reference_id})`);
    } catch (e) {
      failed++;
      console.error(`Failed to expire booking ${b.id}:`, e.message || e);
    }
  }

  console.log(`Done: ${stale.length - failed} expired, ${failed} failed.`);
  process.exit(failed > 0 ? 1 : 0);
}

main();
