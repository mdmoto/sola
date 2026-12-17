/**
 * Colasola 2026-2027 Thailand People's Solar (3kW 0-THB Out-of-Pocket) Pre-Check Config
 *
 * Out-of-the-box Zero-Config Defaults:
 * - PRECHECK_WEBHOOK_URL defaults to "/api/precheck" (our built-in Cloudflare Pages Function in functions/api/precheck.ts)
 * - LINE_OA_ADD_URL      defaults to "https://line.me/ti/p/4DMU6A7WvU" (can be overridden by VITE_LINE_OA_ADD_URL)
 * - LINE_OA_QR_URL       defaults to "/line-oa-qr.png" (auto-displays public/line-oa-qr.png when present, or clean fallback QR card)
 */

const env = (import.meta.env ?? {}) as Record<string, string | undefined>;

export const SUBSIDY_CONFIG = {
  /**
   * Same-origin Cloudflare Pages Function endpoint (/api/precheck).
   * Can still be overridden via VITE_PRECHECK_WEBHOOK_URL if needed.
   */
  PRECHECK_WEBHOOK_URL: env.VITE_PRECHECK_WEBHOOK_URL?.trim() || "/api/precheck",

  /**
   * LINE Official Account add-friend URL.
   */
  LINE_OA_ADD_URL:
    env.VITE_LINE_OA_ADD_URL?.trim() ||
    "https://line.me/ti/p/4DMU6A7WvU",

  /**
   * Defaults to "/line-oa-qr.png" inside public/.
   * If public/line-oa-qr.png does not exist yet, PrecheckWidget seamlessly shows the built-in stylized QR card.
   */
  LINE_OA_QR_URL: env.VITE_LINE_OA_QR_URL?.trim() || "/line-oa-qr.png",

  /**
   * Display ID / Handle for LINE account.
   */
  LINE_OA_HANDLE: env.VITE_LINE_OA_HANDLE?.trim() || "ColaSola Official",

  /**
   * Image compression constraints optimized for Thailand 4G/weak-network mobile uploads.
   */
  IMAGE_MAX_DIMENSION: 1600,
  IMAGE_JPEG_QUALITY: 0.8,

  /**
   * Mandatory anti-theft watermark prefix applied locally via HTML5 Canvas to ID card photos.
   * Date (YYYY-MM-DD) is appended automatically at capture time.
   */
  ID_CARD_WATERMARK_TEXT: "ใช้เพื่อการตรวจสอบสิทธิ์โซลาร์กับ Colasola เท่านั้น",

  /**
   * Program reference numbers (Cabinet Resolution Dec 2026 / BE 2569)
   */
  PACKAGE_MARKET_VALUE_THB: 89000,
  PACKAGE_PROGRAM_PRICE_THB: 75000,
  GOV_SUBSIDY_MAX_THB: 75000,
  OUT_OF_POCKET_THB: 0,
  REFERRAL_REWARD_THB: 2000,
  FIRST_BATCH_QUOTA: 10000,
  FIT_BUYBACK_RATE_THB: 2.2,
} as const;
