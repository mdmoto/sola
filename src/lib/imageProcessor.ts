import { SUBSIDY_CONFIG } from "@/config/subsidyConfig";

export interface ProcessedImageResult {
  file: File;
  previewUrl: string;
  width: number;
  height: number;
  originalSizeKB: number;
  compressedSizeKB: number;
  watermarked: boolean;
  watermarkDate?: string;
}

function formatTodayDate(): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

async function loadImageSource(
  rawFile: File
): Promise<{ source: CanvasImageSource; width: number; height: number; cleanup: () => void }> {
  if (typeof createImageBitmap === "function") {
    try {
      const bitmap = await createImageBitmap(rawFile, {
        imageOrientation: "from-image",
      } as ImageBitmapOptions);
      return {
        source: bitmap,
        width: bitmap.width,
        height: bitmap.height,
        cleanup: () => bitmap.close(),
      };
    } catch {
      // Fallback to HTMLImageElement below
    }
  }

  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(rawFile);
    const img = new Image();
    img.onload = () => {
      resolve({
        source: img,
        width: img.naturalWidth || img.width,
        height: img.naturalHeight || img.height,
        cleanup: () => URL.revokeObjectURL(objectUrl),
      });
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("IMAGE_DECODE_FAILED"));
    };
    img.src = objectUrl;
  });
}

/**
 * Draws diagonal semi-transparent anti-theft watermark directly onto the Canvas
 * before generating the uploadable Blob, ensuring raw unwatermarked ID card images
 * never leave the user's device.
 */
function drawIdCardAntiTheftWatermark(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  dateStr: string
) {
  const mainText = SUBSIDY_CONFIG.ID_CARD_WATERMARK_TEXT;
  const subText = `วันที่ ${dateStr} • Colasola PDPA Protected`;

  ctx.save();

  const diagonal = Math.sqrt(width * width + height * height);
  const baseFontSize = Math.max(16, Math.min(34, Math.round(diagonal * 0.023)));
  const subFontSize = Math.max(13, Math.round(baseFontSize * 0.78));

  ctx.translate(width / 2, height / 2);
  ctx.rotate((-24 * Math.PI) / 180);

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  // 1. Tiled diagonal security pattern across entire image so cropping cannot remove it
  const stepY = Math.max(115, Math.round(baseFontSize * 4.6));
  const stepX = Math.max(460, Math.round(baseFontSize * 22));

  for (let y = -diagonal * 0.65; y <= diagonal * 0.65; y += stepY) {
    for (let x = -diagonal * 0.65; x <= diagonal * 0.65; x += stepX) {
      const isCenterRow = Math.abs(y) < stepY * 0.6 && Math.abs(x) < stepX * 0.5;

      if (isCenterRow) {
        // Prominent semi-transparent central security strip
        const stripW = Math.min(diagonal * 0.92, baseFontSize * 25);
        const stripH = baseFontSize * 2.9;
        ctx.fillStyle = "rgba(0, 51, 89, 0.34)";
        ctx.beginPath();
        if (typeof ctx.roundRect === "function") {
          ctx.roundRect(x - stripW / 2, y - stripH / 2, stripW, stripH, 10);
        } else {
          ctx.rect(x - stripW / 2, y - stripH / 2, stripW, stripH);
        }
        ctx.fill();

        ctx.strokeStyle = "rgba(255, 255, 255, 0.45)";
        ctx.lineWidth = Math.max(1, Math.round(baseFontSize * 0.06));
        ctx.stroke();
      }

      // Subtle dark shadow for contrast on white ID card areas
      ctx.font = `700 ${baseFontSize}px -apple-system, BlinkMacSystemFont, "Noto Sans Thai", "Segoe UI", sans-serif`;
      ctx.fillStyle = isCenterRow ? "rgba(0, 0, 0, 0.45)" : "rgba(0, 0, 0, 0.24)";
      ctx.fillText(mainText, x + 1.5, y - subFontSize * 0.55 + 1.5);

      // Crisp light foreground stroke/fill
      ctx.fillStyle = isCenterRow ? "rgba(255, 255, 255, 0.88)" : "rgba(255, 255, 255, 0.58)";
      ctx.fillText(mainText, x, y - subFontSize * 0.55);

      // Date & PDPA line
      ctx.font = `600 ${subFontSize}px -apple-system, BlinkMacSystemFont, "Noto Sans Thai", "Segoe UI", sans-serif`;
      ctx.fillStyle = isCenterRow ? "rgba(255, 203, 79, 0.92)" : "rgba(255, 255, 255, 0.52)";
      ctx.fillText(subText, x, y + baseFontSize * 0.65);
    }
  }

  ctx.restore();
}

export async function processUploadImage(
  rawFile: File,
  options: {
    applyIdWatermark?: boolean;
    filePrefix?: string;
  } = {}
): Promise<ProcessedImageResult> {
  const maxDim = SUBSIDY_CONFIG.IMAGE_MAX_DIMENSION;
  const quality = SUBSIDY_CONFIG.IMAGE_JPEG_QUALITY;
  const applyWatermark = Boolean(options.applyIdWatermark);
  const dateStr = formatTodayDate();

  const loaded = await loadImageSource(rawFile);

  try {
    let targetW = loaded.width;
    let targetH = loaded.height;

    if (targetW > maxDim || targetH > maxDim) {
      if (targetW >= targetH) {
        targetH = Math.max(1, Math.round((targetH * maxDim) / targetW));
        targetW = maxDim;
      } else {
        targetW = Math.max(1, Math.round((targetW * maxDim) / targetH));
        targetH = maxDim;
      }
    }

    const canvas = document.createElement("canvas");
    canvas.width = targetW;
    canvas.height = targetH;

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      throw new Error("CANVAS_CONTEXT_UNAVAILABLE");
    }

    // White base layer prevents transparent PNGs from turning black in JPEG
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, targetW, targetH);

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(loaded.source, 0, 0, targetW, targetH);

    if (applyWatermark) {
      drawIdCardAntiTheftWatermark(ctx, targetW, targetH, dateStr);
    }

    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (b) => {
          if (b) resolve(b);
          else reject(new Error("BLOB_ENCODE_FAILED"));
        },
        "image/jpeg",
        quality
      );
    });

    const prefix = options.filePrefix || (applyWatermark ? "id_card_watermarked" : "solar_precheck");
    const outFile = new File([blob], `${prefix}_${Date.now()}.jpg`, {
      type: "image/jpeg",
      lastModified: Date.now(),
    });

    const previewUrl = URL.createObjectURL(blob);

    return {
      file: outFile,
      previewUrl,
      width: targetW,
      height: targetH,
      originalSizeKB: Math.max(1, Math.round(rawFile.size / 1024)),
      compressedSizeKB: Math.max(1, Math.round(outFile.size / 1024)),
      watermarked: applyWatermark,
      watermarkDate: applyWatermark ? dateStr : undefined,
    };
  } finally {
    loaded.cleanup();
  }
}

/**
 * Normalizes Thai mobile input (+66812345678 / 081-234-5678 -> 0812345678)
 * and checks 10-digit Thai phone validity.
 */
export function normalizeThaiPhone(input: string): string {
  let digits = input.replace(/[^\d+]/g, "");
  if (digits.startsWith("+66")) {
    digits = "0" + digits.slice(3);
  } else if (digits.startsWith("66") && digits.length === 11) {
    digits = "0" + digits.slice(2);
  }
  return digits.replace(/\D/g, "");
}

export function isValidThaiPhone(input: string): boolean {
  const normalized = normalizeThaiPhone(input);
  return /^0[689]\d{8}$/.test(normalized) || /^0[2-57]\d{7,8}$/.test(normalized) && normalized.length === 10;
}
