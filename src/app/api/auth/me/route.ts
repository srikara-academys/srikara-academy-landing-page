import { NextResponse } from "next/server";
import { getAdminSession, ROLE_PERMISSIONS } from "@/lib/auth/session";

export async function GET() {
  const user = await getAdminSession();
  if (!user) {
    return NextResponse.json({ user: null }, { status: 401 });
  }
  return NextResponse.json({
    user,
    permissions: ROLE_PERMISSIONS[user.role],
  });
}
