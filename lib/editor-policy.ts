export function evaluateEditorAccess(configuredEmails?: string, identityEmail?: string | null) {
  const expected = new Set(configuredEmails
    ?.split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean));
  const actual = identityEmail?.trim().toLowerCase();
  return {
    configured: expected.size > 0,
    signedIn: Boolean(actual),
    allowed: Boolean(actual && expected.has(actual)),
  };
}
