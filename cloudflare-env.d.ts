declare namespace Cloudflare {
  interface Env {
    DB?: D1Database;
    BUCKET?: R2Bucket;
    GREYSLATE_EDITOR_EMAILS?: string;
    GREYSLATE_LOCAL_EDITOR_EMAIL?: string;
  }
}
