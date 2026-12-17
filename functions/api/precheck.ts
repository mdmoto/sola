/**
 * Cloudflare Pages Function: /api/precheck
 *
 * Receives Thailand People's Solar (3kW 0-THB tier) 1-minute eligibility pre-check FormData:
 * - Fields : source, order_no, ref_code, phone, line_id, lang, pdpa_consent, submitted_at
 * - Files  : bill_image, id_card_image (locally watermarked), roof_image (1–2 files)
 *
 * Supported zero-maintenance storage & notification channels (configure any or all in Cloudflare Pages):
 * 1. R2 Storage Binding    : Bind an R2 bucket named `PRECHECK_BUCKET`
 * 2. Telegram Bot Album    : Set `TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID` (pushes text + all photos directly to phone/group)
 * 3. Email with Attachments: Set `RESEND_API_KEY` (+ optional `NOTIFY_EMAIL_TO`, defaults to hi@colasola.com)
 * 4. Feishu / Custom Hook  : Set `FEISHU_WEBHOOK_URL` or `FORWARD_WEBHOOK_URL`
 */

interface R2PutOptions {
  httpMetadata?: {
    contentType?: string;
  };
  customMetadata?: Record<string, string>;
}

interface R2BucketBinding {
  put(
    key: string,
    value: ReadableStream | ArrayBuffer | ArrayBufferView | string | Blob,
    options?: R2PutOptions
  ): Promise<unknown>;
}

export interface Env {
  PRECHECK_BUCKET?: R2BucketBinding;
  TELEGRAM_BOT_TOKEN?: string;
  TELEGRAM_CHAT_ID?: string;
  RESEND_API_KEY?: string;
  NOTIFY_EMAIL_TO?: string;
  NOTIFY_EMAIL_FROM?: string;
  FEISHU_WEBHOOK_URL?: string;
  FORWARD_WEBHOOK_URL?: string;
}

interface PagesEventContext<E = Env> {
  request: Request;
  env: E;
  params: Record<string, string | string[]>;
  waitUntil(promise: Promise<unknown>): void;
}

const MAX_FILE_BYTES = 8 * 1024 * 1024; // 8 MB per compressed photo safety cap

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...CORS_HEADERS,
    },
  });
}

function generateSecureOrderNo(): string {
  const now = new Date();
  const yyyymm = `${now.getUTCFullYear()}${String(now.getUTCMonth() + 1).padStart(2, "0")}`;
  const randomBytes = new Uint16Array(1);
  crypto.getRandomValues(randomBytes);
  const code = 1000 + (randomBytes[0] % 9000);
  return `CS-${yyyymm}-${code}`;
}

function sanitizeOrderNo(raw: string | null): string {
  if (raw && /^CS-\d{6}-\d{3,6}$/.test(raw.trim())) {
    return raw.trim();
  }
  return generateSecureOrderNo();
}

function sanitizeOrGenerateOwnRefCode(raw: string | null): string {
  const cleaned = (raw || "").trim().toUpperCase();
  if (/^CS-[A-Z0-9]{6}$/.test(cleaned)) {
    return cleaned;
  }
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  let suffix = "";
  for (let i = 0; i < 6; i++) {
    suffix += alphabet[bytes[i] % alphabet.length];
  }
  return `CS-${suffix}`;
}

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const slice = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...slice);
  }
  return btoa(binary);
}

interface NamedPhoto {
  field: string;
  label: string;
  filename: string;
  contentType: string;
  bytes: ArrayBuffer;
}

async function sendTelegramAlbum(
  botToken: string,
  chatId: string,
  summaryText: string,
  photos: NamedPhoto[]
): Promise<void> {
  const tgForm = new FormData();
  tgForm.append("chat_id", chatId);

  const media = photos.map((p, idx) => {
    const attachKey = `photo_${idx}`;
    tgForm.append(
      attachKey,
      new Blob([p.bytes], { type: p.contentType }),
      p.filename
    );
    return {
      type: "photo",
      media: `attach://${attachKey}`,
      ...(idx === 0 ? { caption: summaryText } : {}),
    };
  });

  tgForm.append("media", JSON.stringify(media));

  const res = await fetch(`https://api.telegram.org/bot${botToken}/sendMediaGroup`, {
    method: "POST",
    body: tgForm,
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "unknown");
    console.error(
      JSON.stringify({
        event: "telegram_push_failed",
        status: res.status,
        detail: errText.slice(0, 300),
      })
    );
  }
}

async function sendResendEmail(
  apiKey: string,
  toRaw: string,
  fromAddr: string,
  orderNo: string,
  meta: Record<string, string>,
  photos: NamedPhoto[]
): Promise<void> {
  const recipients = toRaw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const attachments = photos.map((p) => ({
    filename: p.filename,
    content: arrayBufferToBase64(p.bytes),
  }));

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, sans-serif; max-width: 600px; color: #111827;">
      <h2 style="color: #004A81; margin-bottom: 8px;">☀️ 新客户 3kW 零首付光伏预审单：${orderNo}</h2>
      <p style="color: #059669; font-weight: 600; margin-top: 0;">所有预审照片（含本地防盗水印身份证）已作为邮件附件附上。</p>
      <table style="width: 100%; border-collapse: collapse; background: #F9FAFB; border-radius: 8px; overflow: hidden;">
        <tr><td style="padding: 10px 14px; font-weight: bold; width: 140px;">预审单号</td><td style="padding: 10px 14px;">${orderNo}</td></tr>
        <tr><td style="padding: 10px 14px; font-weight: bold;">泰国手机号</td><td style="padding: 10px 14px;">${meta.phone}</td></tr>
        <tr><td style="padding: 10px 14px; font-weight: bold;">LINE ID</td><td style="padding: 10px 14px;">${meta.line_id || "-"}</td></tr>
        <tr><td style="padding: 10px 14px; font-weight: bold;">上级推荐码</td><td style="padding: 10px 14px;">${meta.ref_code || "-"}</td></tr>
        <tr><td style="padding: 10px 14px; font-weight: bold;">该客户裂变码</td><td style="padding: 10px 14px;">${meta.own_ref_code || "-"}</td></tr>
        <tr><td style="padding: 10px 14px; font-weight: bold;">界面语言</td><td style="padding: 10px 14px;">${meta.lang}</td></tr>
        <tr><td style="padding: 10px 14px; font-weight: bold;">R2 归档目录</td><td style="padding: 10px 14px;">${meta.r2_prefix || "未绑定 R2（仅附件）"}</td></tr>
        <tr><td style="padding: 10px 14px; font-weight: bold;">提交时间</td><td style="padding: 10px 14px;">${meta.submitted_at}</td></tr>
      </table>
    </div>
  `;

  const text = [
    `新客户 3kW 零首付光伏预审单：${orderNo}`,
    `泰国手机号: ${meta.phone}`,
    `LINE ID: ${meta.line_id || "-"}`,
    `上级推荐码: ${meta.ref_code || "-"}`,
    `该客户专属裂变码: ${meta.own_ref_code || "-"}`,
    `语言: ${meta.lang}`,
    `R2 归档目录: ${meta.r2_prefix || "-"}`,
    `提交时间: ${meta.submitted_at}`,
  ].join("\n");

  const subject = `[ColaSola 0฿ 预审] ${orderNo} | 手机: ${meta.phone}${meta.ref_code ? ` | 推荐码: ${meta.ref_code}` : ""}`;

  let res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromAddr,
      to: recipients,
      subject,
      html,
      text,
      attachments,
    }),
  });

  // Automatic fallback to onboarding@resend.dev if colasola.com DNS verification in Resend is still pending
  if (res.status === 403 && !fromAddr.includes("onboarding@resend.dev")) {
    res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "ColaSola Precheck <onboarding@resend.dev>",
        to: recipients,
        subject,
        html,
        text,
        attachments,
      }),
    });
  }

  if (!res.ok) {
    const errText = await res.text().catch(() => "unknown");
    console.error(
      JSON.stringify({
        event: "resend_email_failed",
        status: res.status,
        detail: errText.slice(0, 300),
      })
    );
  }
}

async function sendFeishuAlert(webhookUrl: string, summaryText: string): Promise<void> {
  const res = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      msg_type: "text",
      content: { text: summaryText },
    }),
  });
  if (!res.ok) {
    console.error(JSON.stringify({ event: "feishu_push_failed", status: res.status }));
  }
}

export const onRequestOptions = async (): Promise<Response> => {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
};

/**
 * Health & Configuration Diagnostic Endpoint: GET https://www.colasola.com/api/precheck
 * Never leaks secrets — only reports boolean readiness so non-technical admins can verify setup in 1 click.
 */
export const onRequestGet = async (context: PagesEventContext): Promise<Response> => {
  const { env } = context;
  const telegramReady = Boolean(env.TELEGRAM_BOT_TOKEN && env.TELEGRAM_CHAT_ID);
  const resendReady = Boolean(env.RESEND_API_KEY);
  const feishuReady = Boolean(env.FEISHU_WEBHOOK_URL);
  const webhookReady = Boolean(env.FORWARD_WEBHOOK_URL);
  const anyAlertReady = telegramReady || resendReady || feishuReady || webhookReady;

  return jsonResponse({
    ok: true,
    service: "colasola-peoples-solar-precheck",
    timestamp: new Date().toISOString(),
    alert_ready: anyAlertReady,
    alert_notice: anyAlertReady
      ? "Real-time lead notification channel is active."
      : "ACTION_NEEDED: Photos are archived to R2, but no real-time notification secret (RESEND_API_KEY, TELEGRAM_BOT_TOKEN+TELEGRAM_CHAT_ID, or FEISHU_WEBHOOK_URL) is set in Cloudflare Pages yet.",
    channels_ready: {
      r2_bucket_bound: Boolean(env.PRECHECK_BUCKET),
      telegram_configured: telegramReady,
      resend_email_configured: resendReady,
      feishu_configured: feishuReady,
      forward_webhook_configured: webhookReady,
    },
  });
};

export const onRequestPost = async (context: PagesEventContext): Promise<Response> => {
  const { request, env } = context;

  try {
    const contentType = request.headers.get("content-type") || "";
    if (!contentType.includes("multipart/form-data")) {
      return jsonResponse({ ok: false, error: "Expected multipart/form-data" }, 400);
    }

    const formData = await request.formData();

    const phone = String(formData.get("phone") || "").trim();
    const lineId = String(formData.get("line_id") || "").trim();
    const refCode = String(formData.get("ref_code") || "").trim();
    const ownRefCode = sanitizeOrGenerateOwnRefCode(formData.get("own_ref_code") as string | null);
    const source = String(formData.get("source") || "web").trim();
    const lang = String(formData.get("lang") || "th").trim();
    const pdpaConsent = String(formData.get("pdpa_consent") || "true").trim();
    const orderNo = sanitizeOrderNo(formData.get("order_no") as string | null);
    const submittedAt = new Date().toISOString();

    if (!/^0\d{9}$/.test(phone)) {
      return jsonResponse({ ok: false, error: "Invalid 10-digit Thai phone number" }, 400);
    }

    if (pdpaConsent !== "true") {
      return jsonResponse({ ok: false, error: "PDPA consent is required" }, 400);
    }

    const billEntry = formData.get("bill_image");
    const idCardEntry = formData.get("id_card_image");
    const roofEntries = formData.getAll("roof_image").filter((item): item is File => item instanceof File);

    if (!(billEntry instanceof File) || !(idCardEntry instanceof File) || roofEntries.length === 0) {
      return jsonResponse({ ok: false, error: "Missing required pre-check photo files" }, 400);
    }

    const rawFiles: Array<{ field: string; label: string; filename: string; file: File }> = [
      { field: "bill_image", label: "Electricity Bill", filename: `${orderNo}_1_bill.jpg`, file: billEntry },
      {
        field: "id_card_image",
        label: "Watermarked ID Card",
        filename: `${orderNo}_2_id_watermarked.jpg`,
        file: idCardEntry,
      },
      ...roofEntries.slice(0, 2).map((rf, idx) => ({
        field: `roof_image_${idx + 1}`,
        label: `Roof & Breaker #${idx + 1}`,
        filename: `${orderNo}_${3 + idx}_roof_${idx + 1}.jpg`,
        file: rf,
      })),
    ];

    const photos: NamedPhoto[] = [];
    for (const item of rawFiles) {
      if (item.file.size > MAX_FILE_BYTES) {
        return jsonResponse({ ok: false, error: `File ${item.field} exceeds 8MB limit` }, 413);
      }
      const bytes = await item.file.arrayBuffer();
      photos.push({
        field: item.field,
        label: item.label,
        filename: item.filename,
        contentType: item.file.type || "image/jpeg",
        bytes,
      });
    }

    const now = new Date();
    const monthFolder = `${now.getUTCFullYear()}-${String(now.getUTCMonth() + 1).padStart(2, "0")}`;
    const r2Prefix = env.PRECHECK_BUCKET ? `precheck/${monthFolder}/${orderNo}` : "";

    const cfCountry = request.headers.get("cf-ipcountry") || "TH";
    const metadata: Record<string, string> = {
      order_no: orderNo,
      source,
      phone,
      line_id: lineId,
      ref_code: refCode,
      own_ref_code: ownRefCode,
      lang,
      pdpa_consent: "true",
      country: cfCountry,
      photo_count: String(photos.length),
      r2_prefix: r2Prefix,
      submitted_at: submittedAt,
    };

    // 1. Persist to Cloudflare R2 immediately if bound
    if (env.PRECHECK_BUCKET) {
      await Promise.all([
        env.PRECHECK_BUCKET.put(`${r2Prefix}/metadata.json`, JSON.stringify(metadata, null, 2), {
          httpMetadata: { contentType: "application/json; charset=utf-8" },
        }),
        ...photos.map((p) =>
          env.PRECHECK_BUCKET!.put(`${r2Prefix}/${p.filename}`, p.bytes, {
            httpMetadata: { contentType: p.contentType },
            customMetadata: {
              order_no: orderNo,
              phone,
              field: p.field,
            },
          })
        ),
      ]);
    }

    // Structured observability log (no sensitive ID image payload)
    console.log(
      JSON.stringify({
        event: "precheck_submission_received",
        order_no: orderNo,
        lang,
        has_ref: Boolean(refCode),
        photo_count: photos.length,
        stored_in_r2: Boolean(env.PRECHECK_BUCKET),
      })
    );

    // 2. Dispatch real-time notifications in background via context.waitUntil
    const summaryText = [
      `☀️ [ColaSola 3kW 0฿ 新预审单]`,
      `单号: ${orderNo}`,
      `手机: ${phone}`,
      `LINE ID: ${lineId || "未填"}`,
      `上级推荐码: ${refCode || "无"}`,
      `客户裂变码: ${ownRefCode}`,
      `语言: ${lang.toUpperCase()} | 照片: ${photos.length} 张`,
      r2Prefix ? `R2归档: ${r2Prefix}` : `提示: 身份证已含本地 PDPA 防盗水印`,
      `时间: ${submittedAt}`,
    ].join("\n");

    const notificationTasks: Promise<unknown>[] = [];

    if (env.TELEGRAM_BOT_TOKEN && env.TELEGRAM_CHAT_ID) {
      notificationTasks.push(
        sendTelegramAlbum(env.TELEGRAM_BOT_TOKEN, env.TELEGRAM_CHAT_ID, summaryText, photos)
      );
    }

    if (env.RESEND_API_KEY) {
      const toEmail = env.NOTIFY_EMAIL_TO || "hi@colasola.com";
      const fromEmail = env.NOTIFY_EMAIL_FROM || "ColaSola Precheck <noreply@colasola.com>";
      notificationTasks.push(
        sendResendEmail(env.RESEND_API_KEY, toEmail, fromEmail, orderNo, metadata, photos)
      );
    }

    if (env.FEISHU_WEBHOOK_URL) {
      notificationTasks.push(sendFeishuAlert(env.FEISHU_WEBHOOK_URL, summaryText));
    }

    if (env.FORWARD_WEBHOOK_URL) {
      const forwardForm = new FormData();
      Object.entries(metadata).forEach(([k, v]) => forwardForm.append(k, v));
      photos.forEach((p) =>
        forwardForm.append(p.field, new Blob([p.bytes], { type: p.contentType }), p.filename)
      );
      notificationTasks.push(
        fetch(env.FORWARD_WEBHOOK_URL, { method: "POST", body: forwardForm })
      );
    }

    if (notificationTasks.length > 0) {
      context.waitUntil(Promise.allSettled(notificationTasks));
    }

    return jsonResponse({
      ok: true,
      order_no: orderNo,
      own_ref_code: ownRefCode,
      stored_r2: Boolean(env.PRECHECK_BUCKET),
      notified_channels: notificationTasks.length,
    });
  } catch (err) {
    console.error(
      JSON.stringify({
        event: "precheck_handler_error",
        message: err instanceof Error ? err.message : String(err),
      })
    );
    return jsonResponse({ ok: false, error: "Internal pre-check processing error" }, 500);
  }
};
