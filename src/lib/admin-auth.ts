export function isAdmin(authorization: string | null) {
  const { ADMIN_USER, ADMIN_PASSWORD } = process.env;
  if (!ADMIN_USER || !ADMIN_PASSWORD) return false;

  return authorization === `Basic ${btoa(`${ADMIN_USER}:${ADMIN_PASSWORD}`)}`;
}