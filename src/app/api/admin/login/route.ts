import { pb } from "@/lib/pocketbase";

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return new Response(
        JSON.stringify({ error: "Email and password required" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // Authenticate admin via PocketBase
    const adminData = await pb.admins.authWithPassword(email, password);

    return new Response(
      JSON.stringify({
        token: adminData.token,
        admin: adminData.admin,
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (error: any) {
    return new Response(
      JSON.stringify({ error: error.message || "Invalid credentials" }),
      { status: 401, headers: { "Content-Type": "application/json" } }
    );
  }
}
