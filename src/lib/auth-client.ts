export function setAuthCookie(token: string) {
  if (typeof document !== "undefined") {
    document.cookie = `auth-token=${token}; path=/; max-age=86400;`;
  }
}

export function clearAuthCookie() {
  if (typeof document !== "undefined") {
    document.cookie = "auth-token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;";
  }
}
