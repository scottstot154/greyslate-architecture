import handler from "vinext/server/fetch-handler";

const ACCESS_EMAIL_HEADER = "x-greyslate-access-email";
const ACCESS_JWT_HEADER = "cf-access-jwt-assertion";
const ACCESS_ISSUER = "https://green-pine-28a4.cloudflareaccess.com";
const ACCESS_AUDIENCE = "464e55180a0d983b01ee80025b477bc868d9f47079a2e1c7ef63a66d77787007";

type AccessJwtHeader = { alg?: string; kid?: string };
type AccessJwtPayload = {
  aud?: string | string[];
  email?: string;
  exp?: number;
  iss?: string;
  nbf?: number;
};
type AccessJwk = JsonWebKey & { kid?: string };

let signingKeys: { keys: AccessJwk[] } | undefined;

function decodeJwtPart<T>(part: string): T {
  const normalized = part.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "=");
  return JSON.parse(atob(padded)) as T;
}

function decodeSignature(part: string) {
  const normalized = part.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "=");
  return Uint8Array.from(atob(padded), (character) => character.charCodeAt(0));
}

async function getJwtEmail(request: Request) {
  const token = request.headers.get(ACCESS_JWT_HEADER);
  if (!token) return undefined;

  const parts = token.split(".");
  if (parts.length !== 3) return undefined;

  try {
    const header = decodeJwtPart<AccessJwtHeader>(parts[0]);
    const payload = decodeJwtPart<AccessJwtPayload>(parts[1]);
    if (header.alg !== "RS256" || !header.kid) return undefined;

    let keys = signingKeys;
    if (!keys) {
      keys = await fetch(`${ACCESS_ISSUER}/cdn-cgi/access/certs`).then((response) => {
        if (!response.ok) throw new Error("Unable to load Cloudflare Access signing keys.");
        return response.json() as Promise<{ keys: AccessJwk[] }>;
      });
      signingKeys = keys;
    }
    if (!keys) return undefined;
    const jwk = keys.keys.find((key) => key.kid === header.kid);
    if (!jwk) {
      signingKeys = undefined;
      return undefined;
    }

    const key = await crypto.subtle.importKey(
      "jwk",
      jwk,
      { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
      false,
      ["verify"],
    );
    const data = new TextEncoder().encode(`${parts[0]}.${parts[1]}`);
    const validSignature = await crypto.subtle.verify(
      "RSASSA-PKCS1-v1_5",
      key,
      decodeSignature(parts[2]),
      data,
    );
    const now = Math.floor(Date.now() / 1000);
    const audiences = Array.isArray(payload.aud) ? payload.aud : [payload.aud];
    if (!validSignature
      || payload.iss !== ACCESS_ISSUER
      || !audiences.includes(ACCESS_AUDIENCE)
      || typeof payload.exp !== "number"
      || payload.exp <= now
      || (typeof payload.nbf === "number" && payload.nbf > now)) return undefined;

    return payload.email;
  } catch {
    return undefined;
  }
}

type AccessExecutionContext = ExecutionContext & {
  access?: {
    getIdentity(): Promise<{ email?: string } | null>;
  };
};

const worker = {
  async fetch(request: Request, env: Cloudflare.Env, ctx: AccessExecutionContext) {
    const authenticatedRequest = new Request(request);
    authenticatedRequest.headers.delete(ACCESS_EMAIL_HEADER);

    const identity = await ctx.access?.getIdentity();
    const hostname = new URL(request.url).hostname;
    const localEmail = hostname === "localhost" || hostname === "127.0.0.1"
      ? env.GREYSLATE_LOCAL_EDITOR_EMAIL
      : undefined;
    const editorEmail = identity?.email ?? await getJwtEmail(request) ?? localEmail;
    if (editorEmail) authenticatedRequest.headers.set(ACCESS_EMAIL_HEADER, editorEmail);

    return handler.fetch(authenticatedRequest, env, ctx);
  },
};

export default worker;
