import { headers } from "next/headers";
import { isAdmin } from "@/lib/admin-auth";

export async function requireAdmin() {
  const requestHeaders = await headers();
  if (!isAdmin(requestHeaders.get("authorization"))) {
    throw new Error("Unauthorized");
  }
}