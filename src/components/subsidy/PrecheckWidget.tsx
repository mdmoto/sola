import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Camera,
  Check,
  CheckCircle2,
  Copy,
  Eye,
  FileText,
  Home,
  Loader2,
  Lock,
  QrCode,
  RefreshCw,
  Share2,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { SUBSIDY_CONFIG } from "@/config/subsidyConfig";
import {
  ProcessedImageResult,
  isValidThaiPhone,
  normalizeThaiPhone,
  processUploadImage,
} from "@/lib/imageProcessor";
import { CampaignCopy, CampaignLang } from "@/locales/subsidyCampaign";
import { getOrCreateOwnRefCode } from "@/lib/referralCode";

interface PrecheckWidgetProps {
  copy: CampaignCopy["precheck"];
  lang: CampaignLang;
  requestedTab?: "web" | "line";
}

const REF_STORAGE_KEY = "colasola_ref_code";

function LineLogoSvg({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12 2C6.48 2 2 5.83 2 10.5c0 4.07 3.53 7.48 8.3 8.33.32.07.76.22.87.5.1.25.07.65.03.91l-.14.85c-.04.25-.2.97.85.53s5.65-3.33 7.71-5.7C21.53 13.78 22 12.2 22 10.5 22 5.83 17.52 2 12 2zm-3.38 11.03H6.58a.6.6 0 01-.6-.6V8.6a.6.6 0 011.2 0v3.23h1.44a.6.6 0 010 1.2zm1.86-.6a.6.6 0 01-1.2 0V8.6a.6.6 0 011.2 0v3.83zm4.24 0a.6.6 0 01-.48.59.6.6 0 01-.65-.28l-2.04-2.78v2.47a.6.6 0 01-1.2 0V8.6a.6.6 0 01.48-.59.6.6 0 01.65.28l2.04 2.78V8.6a.6.6 0 011.2 0v3.83zm3.28-2.63a.6.6 0 010 1.2H16.56v1.03H18a.6.6 0 010 1.2h-2.04a.6.6 0 01-.6-.6V8.6a.6.6 0 01.6-.6H18a.6.6 0 010 1.2h-1.44v1.0H18a.6.6 0 010 1.2z" />
    </svg>
  );
}

/**
 * Crisp illustrative QR Code SVG placeholder when LINE_OA_QR_URL is not yet provided via env,
 * ensuring zero broken image icons and immediate visual clarity for scanning / clicking.
 */
function StylizedQrPlaceholder() {
  return (
    <div className="relative w-44 h-44 sm:w-48 sm:h-48 mx-auto bg-white p-3 rounded-2xl shadow-inner border-2 border-[#06C755]/30 flex items-center justify-center">
      <svg
        viewBox="0 0 120 120"
        className="w-full h-full text-gray-900"
        fill="currentColor"
        aria-hidden="true"
      >
        {/* Top-left finder */}
        <path d="M8 8h32v32H8V8zm6 6v20h20V14H14zm5 5h10v10H19V19z" />
        {/* Top-right finder */}
        <path d="M80 8h32v32H80V8zm6 6v20h20V14H86zm5 5h10v10H91V19z" />
        {/* Bottom-left finder */}
        <path d="M8 80h32v32H8V80zm6 6v20h20V86H14zm5 5h10v10H19V91z" />
        {/* Data modules pattern */}
        <rect x="46" y="10" width="6" height="6" />
        <rect x="58" y="10" width="6" height="12" />
        <rect x="68" y="16" width="6" height="6" />
        <rect x="46" y="24" width="12" height="6" />
        <rect x="64" y="28" width="8" height="6" />
        <rect x="10" y="46" width="12" height="6" />
        <rect x="28" y="46" width="6" height="12" />
        <rect x="14" y="58" width="8" height="6" />
        <rect x="26" y="64" width="10" height="6" />
        <rect x="82" y="46" width="8" height="6" />
        <rect x="96" y="46" width="14" height="6" />
        <rect x="86" y="58" width="6" height="10" />
        <rect x="102" y="58" width="8" height="14" />
        <rect x="46" y="82" width="10" height="6" />
        <rect x="62" y="80" width="6" height="12" />
        <rect x="48" y="96" width="6" height="14" />
        <rect x="60" y="102" width="14" height="8" />
        <rect x="80" y="80" width="12" height="6" />
        <rect x="98" y="80" width="12" height="12" />
        <rect x="82" y="94" width="8" height="16" />
        <rect x="96" y="100" width="14" height="10" />
      </svg>
      {/* Center LINE badge */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-12 h-12 rounded-xl bg-[#06C755] text-white shadow-md flex items-center justify-center ring-4 ring-white">
          <LineLogoSvg className="w-7 h-7" />
        </div>
      </div>
    </div>
  );
}

function generateOrderNumber(): string {
  const now = new Date();
  const yyyymm = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}`;
  const randomBytes = new Uint16Array(1);
  if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") {
    crypto.getRandomValues(randomBytes);
    return `CS-${yyyymm}-${1000 + (randomBytes[0] % 9000)}`;
  }
  return `CS-${yyyymm}-${Math.floor(1000 + Math.random() * 9000)}`;
}

export default function PrecheckWidget({
  copy,
  lang,
  requestedTab,
}: PrecheckWidgetProps) {
  const [mobileTab, setMobileTab] = useState<"web" | "line">("web");
  const [refCode, setRefCode] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [phoneTouched, setPhoneTouched] = useState<boolean>(false);
  const [lineId, setLineId] = useState<string>("");

  const [billPhoto, setBillPhoto] = useState<ProcessedImageResult | null>(null);
  const [idCardPhoto, setIdCardPhoto] = useState<ProcessedImageResult | null>(null);
  const [roofPhotos, setRoofPhotos] = useState<ProcessedImageResult[]>([]);

  const [processingSlot, setProcessingSlot] = useState<"bill" | "idCard" | "roof" | null>(null);
  const [pdpaAccepted, setPdpaAccepted] = useState<boolean>(false);
  const [formError, setFormError] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const [qrImgLoaded, setQrImgLoaded] = useState<boolean>(false);
  const [qrImgFailed, setQrImgFailed] = useState<boolean>(false);
  const [previewModalImage, setPreviewModalImage] = useState<{
    url: string;
    title: string;
    watermarked?: boolean;
  } | null>(null);

  const [receiptData, setReceiptData] = useState<{
    orderNo: string;
    ownRefCode: string;
  } | null>(null);
  const [copiedId, setCopiedId] = useState<boolean>(false);
  const [copiedRef, setCopiedRef] = useState<boolean>(false);

  const billInputRef = useRef<HTMLInputElement | null>(null);
  const idCardInputRef = useRef<HTMLInputElement | null>(null);
  const roofInputRef = useRef<HTMLInputElement | null>(null);
  const roofAddInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (requestedTab) {
      setMobileTab(requestedTab);
    }
  }, [requestedTab]);

  // Capture ?ref=XXX from URL and persist in sessionStorage
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlRef = params.get("ref")?.trim();
      if (urlRef) {
        setRefCode(urlRef);
        sessionStorage.setItem(REF_STORAGE_KEY, urlRef);
      } else {
        const storedRef = sessionStorage.getItem(REF_STORAGE_KEY)?.trim();
        if (storedRef) setRefCode(storedRef);
      }
    } catch {
      // ignore
    }
  }, []);

  // Cleanup blob URLs on unmount
  useEffect(() => {
    return () => {
      if (billPhoto) URL.revokeObjectURL(billPhoto.previewUrl);
      if (idCardPhoto) URL.revokeObjectURL(idCardPhoto.previewUrl);
      roofPhotos.forEach((p) => URL.revokeObjectURL(p.previewUrl));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleBillSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawFile = e.target.files?.[0];
    e.target.value = "";
    if (!rawFile) return;

    setFormError("");
    setProcessingSlot("bill");
    try {
      const processed = await processUploadImage(rawFile, {
        applyIdWatermark: false,
        filePrefix: "bill_image",
      });
      setBillPhoto((prev) => {
        if (prev) URL.revokeObjectURL(prev.previewUrl);
        return processed;
      });
    } catch {
      setFormError("Image processing failed. Please try another photo.");
    } finally {
      setProcessingSlot(null);
    }
  };

  const handleIdCardSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawFile = e.target.files?.[0];
    e.target.value = "";
    if (!rawFile) return;

    setFormError("");
    setProcessingSlot("idCard");
    try {
      // CRITICAL: Apply mandatory local HTML5 Canvas diagonal anti-theft watermark immediately!
      const processed = await processUploadImage(rawFile, {
        applyIdWatermark: true,
        filePrefix: "id_card_watermarked",
      });
      setIdCardPhoto((prev) => {
        if (prev) URL.revokeObjectURL(prev.previewUrl);
        return processed;
      });
    } catch {
      setFormError("ID card watermark processing failed. Please try another photo.");
    } finally {
      setProcessingSlot(null);
    }
  };

  const handleRoofSelect = async (
    e: React.ChangeEvent<HTMLInputElement>,
    appendMode: boolean
  ) => {
    const files = Array.from(e.target.files ?? []);
    e.target.value = "";
    if (files.length === 0) return;

    setFormError("");
    setProcessingSlot("roof");
    try {
      const maxToTake = appendMode ? Math.max(0, 2 - roofPhotos.length) : 2;
      const selected = files.slice(0, maxToTake);
      const processedList: ProcessedImageResult[] = [];

      for (let i = 0; i < selected.length; i++) {
        const res = await processUploadImage(selected[i], {
          applyIdWatermark: false,
          filePrefix: `roof_image_${i + 1}`,
        });
        processedList.push(res);
      }

      setRoofPhotos((prev) => {
        if (appendMode) {
          return [...prev, ...processedList].slice(0, 2);
        }
        prev.forEach((p) => URL.revokeObjectURL(p.previewUrl));
        return processedList;
      });
    } catch {
      setFormError("Roof photo processing failed. Please try again.");
    } finally {
      setProcessingSlot(null);
    }
  };

  const handleRemoveRoofPhoto = (idx: number) => {
    setRoofPhotos((prev) => {
      const target = prev[idx];
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((_, i) => i !== idx);
    });
  };

  const phoneValid = isValidThaiPhone(phone);
  const showPhoneError = phoneTouched && phone.trim().length > 0 && !phoneValid;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPhoneTouched(true);
    setFormError("");

    if (!phoneValid) {
      setFormError(copy.phoneError);
      return;
    }

    if (!billPhoto || !idCardPhoto || roofPhotos.length === 0) {
      setFormError(copy.missingPhotosError);
      return;
    }

    if (!pdpaAccepted) {
      return;
    }

    const normalizedPhone = normalizeThaiPhone(phone);
    let generatedOrderNo = generateOrderNumber();
    let ownRefCode = getOrCreateOwnRefCode();

    // Build compliant FormData payload
    const formData = new FormData();
    formData.append("source", "web");
    formData.append("order_no", generatedOrderNo);
    formData.append("ref_code", refCode);
    formData.append("own_ref_code", ownRefCode);
    formData.append("phone", normalizedPhone);
    formData.append("line_id", lineId.trim());
    formData.append("lang", lang);
    formData.append("pdpa_consent", "true");
    formData.append("submitted_at", new Date().toISOString());

    // Attach compressed images (id_card_image is strictly the Canvas-watermarked file)
    formData.append("bill_image", billPhoto.file, billPhoto.file.name);
    formData.append("id_card_image", idCardPhoto.file, idCardPhoto.file.name);
    roofPhotos.forEach((rp) => {
      formData.append("roof_image", rp.file, rp.file.name);
    });

    setIsSubmitting(true);
    try {
      if (SUBSIDY_CONFIG.PRECHECK_WEBHOOK_URL) {
        const response = await fetch(SUBSIDY_CONFIG.PRECHECK_WEBHOOK_URL, {
          method: "POST",
          body: formData,
        });
        if (response.ok) {
          try {
            const json = await response.json();
            if (json?.order_no || json?.precheck_id || json?.id) {
              generatedOrderNo = String(json.order_no || json.precheck_id || json.id);
            }
            if (json?.own_ref_code) {
              ownRefCode = String(json.own_ref_code);
            }
          } catch {
            // Non-JSON 2xx webhook response (e.g. Make.com "Accepted") is completely valid
          }
        } else {
          throw new Error(`Webhook returned ${response.status}`);
        }
      } else {
        // Built-in smooth Mock receipt for local & Cloudflare Pages demo before webhook binding
        await new Promise((resolve) => setTimeout(resolve, 900));
      }

      setReceiptData({
        orderNo: generatedOrderNo,
        ownRefCode,
      });
    } catch (err) {
      // Never show a success receipt when the server did not receive the photos:
      // the customer would believe they applied while the lead is lost.
      console.error("Pre-check submission failed:", err);
      setFormError(copy.submitError);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyOrderNo = async () => {
    if (!receiptData) return;
    try {
      await navigator.clipboard.writeText(receiptData.orderNo);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2500);
    } catch {
      // ignore
    }
  };

  const handleCopyReferralFromReceipt = async () => {
    if (!receiptData) return;
    const origin = typeof window !== "undefined" ? window.location.origin : "https://www.colasola.com";
    const link = `${origin}/?ref=${encodeURIComponent(receiptData.ownRefCode)}`;
    try {
      await navigator.clipboard.writeText(link);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 2500);
    } catch {
      // ignore
    }
  };

  return (
    <div className="w-full">
      {/* Mobile Dual-Track Tab Bar */}
      <div className="lg:hidden mb-5">
        <div className="grid grid-cols-2 gap-1.5 bg-gray-200/80 p-1.5 rounded-2xl border border-gray-200">
          <button
            type="button"
            onClick={() => setMobileTab("web")}
            className={`flex items-center justify-center gap-2 py-3 px-3 rounded-xl text-sm font-bold transition-all ${
              mobileTab === "web"
                ? "bg-cola-blue text-white shadow-md"
                : "text-gray-700 hover:bg-white/60"
            }`}
          >
            <Smartphone className="w-4 h-4 shrink-0" />
            <span className="text-center leading-tight">{copy.tabWeb}</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileTab("line")}
            className={`flex items-center justify-center gap-2 py-3 px-3 rounded-xl text-sm font-bold transition-all ${
              mobileTab === "line"
                ? "bg-[#06C755] text-white shadow-md"
                : "text-gray-700 hover:bg-white/60"
            }`}
          >
            <LineLogoSvg className="w-4 h-4 shrink-0" />
            <span className="text-center leading-tight">{copy.tabLine}</span>
          </button>
        </div>
      </div>

      {/* Desktop Side-by-Side / Mobile Tabbed Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-8 items-start">
        {/* ================= ENTRY A: WEB DIRECT UPLOAD FORM ================= */}
        <div
          className={`lg:col-span-7 ${
            mobileTab === "web" ? "block" : "hidden lg:block"
          }`}
        >
          <form
            onSubmit={handleSubmit}
            noValidate
            className="bg-white rounded-3xl shadow-xl shadow-cola-blue/8 border border-gray-200/90 overflow-hidden"
          >
            {/* Form Header */}
            <div className="bg-gradient-to-r from-cola-blue-dark via-cola-blue to-cola-blue-light px-5 sm:px-7 py-5 text-white">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-cola-yellow-light text-xs font-bold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{copy.tabWeb}</span>
                </span>
                {refCode && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/25 border border-emerald-300/40 text-emerald-100 text-xs font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
                    <span>
                      {copy.refAppliedLabel} <strong className="font-mono">{refCode}</strong>
                    </span>
                  </span>
                )}
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold mt-2.5 leading-snug">
                {copy.formTitle}
              </h3>
              <p className="text-xs sm:text-sm text-blue-100 mt-1">{copy.formSubtitle}</p>
            </div>

            <div className="p-5 sm:p-7 space-y-6">
              {/* Hidden ref_code input */}
              <input type="hidden" name="ref_code" value={refCode} />

              {/* Basic Contact Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="precheck-phone"
                    className="block text-sm font-bold text-gray-800 mb-1.5"
                  >
                    {copy.phoneLabel} <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="precheck-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    required
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (formError) setFormError("");
                    }}
                    onBlur={() => setPhoneTouched(true)}
                    placeholder={copy.phonePlaceholder}
                    className={`w-full px-4 py-3.5 rounded-2xl bg-gray-50 border-2 text-base font-medium text-gray-900 placeholder:text-gray-400 focus:outline-none focus:bg-white transition-all ${
                      showPhoneError
                        ? "border-red-400 focus:border-red-500"
                        : phoneValid
                        ? "border-emerald-400 focus:border-emerald-500"
                        : "border-gray-200 focus:border-cola-blue"
                    }`}
                  />
                  {showPhoneError && (
                    <p className="text-xs font-semibold text-red-600 mt-1.5">
                      {copy.phoneError}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="precheck-line-id"
                    className="flex items-center justify-between text-sm font-bold text-gray-800 mb-1.5"
                  >
                    <span>{copy.lineIdLabel}</span>
                    <span className="text-xs font-normal text-gray-400">
                      ({copy.lineIdOptional})
                    </span>
                  </label>
                  <input
                    id="precheck-line-id"
                    name="line_id"
                    type="text"
                    value={lineId}
                    onChange={(e) => setLineId(e.target.value)}
                    placeholder={copy.lineIdPlaceholder}
                    className="w-full px-4 py-3.5 rounded-2xl bg-gray-50 border-2 border-gray-200 text-base text-gray-900 placeholder:text-gray-400 focus:outline-none focus:bg-white focus:border-cola-blue transition-all"
                  />
                </div>
              </div>

              {/* 3 Structured Photo Upload Boxes */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm sm:text-base font-extrabold text-gray-900 flex items-center gap-2">
                    <Camera className="w-4 h-4 text-cola-blue" />
                    <span>{copy.uploadsTitle}</span>
                  </h4>
                  <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                    {[
                      billPhoto ? 1 : 0,
                      idCardPhoto ? 1 : 0,
                      roofPhotos.length > 0 ? 1 : 0,
                    ].reduce((a, b) => a + b, 0)}{" "}
                    / 3
                  </span>
                </div>

                {/* -------- SLOT 1: Electricity Bill (bill_image) -------- */}
                <div
                  className={`rounded-2xl border-2 p-4 transition-all ${
                    billPhoto
                      ? "border-emerald-300 bg-emerald-50/30"
                      : "border-dashed border-gray-300 bg-gray-50/70 hover:border-cola-blue/60"
                  }`}
                >
                  <input
                    ref={billInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleBillSelect}
                    className="hidden"
                  />
                  <div className="flex items-start gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-cola-blue/10 text-cola-blue flex items-center justify-center shrink-0 mt-0.5">
                      <FileText className="w-6 h-6" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-extrabold uppercase tracking-wide text-cola-blue">
                          {copy.slots.bill.step}
                        </span>
                        {billPhoto && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                            <Check className="w-3 h-3" />
                            {copy.compressedBadge} ({billPhoto.compressedSizeKB} KB)
                          </span>
                        )}
                      </div>
                      <p className="text-sm sm:text-base font-bold text-gray-900 mt-0.5">
                        {copy.slots.bill.title}
                      </p>
                      <p className="text-xs sm:text-sm text-gray-600 mt-1 leading-relaxed">
                        {copy.slots.bill.hint}
                      </p>

                      {processingSlot === "bill" ? (
                        <div className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-cola-blue">
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>{copy.processingImg}</span>
                        </div>
                      ) : billPhoto ? (
                        <div className="mt-3 flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() =>
                              setPreviewModalImage({
                                url: billPhoto.previewUrl,
                                title: copy.slots.bill.title,
                              })
                            }
                            className="relative w-20 h-20 rounded-xl overflow-hidden border border-gray-200 shadow-xs group shrink-0"
                          >
                            <img
                              src={billPhoto.previewUrl}
                              alt="Electricity bill preview"
                              className="w-full h-full object-cover"
                            />
                            <span className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white transition-opacity">
                              <Eye className="w-4 h-4" />
                            </span>
                          </button>
                          <div className="flex flex-wrap gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                setPreviewModalImage({
                                  url: billPhoto.previewUrl,
                                  title: copy.slots.bill.title,
                                })
                              }
                              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-gray-200 text-xs font-bold text-gray-700 hover:bg-gray-50"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>{copy.zoomBtn}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => billInputRef.current?.click()}
                              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-cola-blue/10 text-xs font-bold text-cola-blue hover:bg-cola-blue/15"
                            >
                              <RefreshCw className="w-3.5 h-3.5" />
                              <span>{copy.retakeBtn}</span>
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => billInputRef.current?.click()}
                          className="mt-3 w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white border-2 border-cola-blue/25 hover:border-cola-blue text-cola-blue text-sm font-bold shadow-2xs active:scale-98 transition-all"
                        >
                          <Camera className="w-4 h-4" />
                          <span>{copy.slots.bill.cta}</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* -------- SLOT 2: Homeowner ID Card with Local Anti-Theft Canvas Watermark -------- */}
                <div
                  className={`rounded-2xl border-2 p-4 transition-all ${
                    idCardPhoto
                      ? "border-emerald-300 bg-emerald-50/30"
                      : "border-dashed border-cola-blue/35 bg-blue-50/30 hover:border-cola-blue"
                  }`}
                >
                  <input
                    ref={idCardInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleIdCardSelect}
                    className="hidden"
                  />
                  <div className="flex items-start gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-emerald-600/10 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-extrabold uppercase tracking-wide text-emerald-700">
                          {copy.slots.idCard.step}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-cola-blue-dark bg-amber-100/90 border border-amber-300/70 px-2.5 py-0.5 rounded-full">
                          <Lock className="w-3 h-3" />
                          {copy.slots.idCard.securityTag}
                        </span>
                      </div>
                      <p className="text-sm sm:text-base font-bold text-gray-900 mt-0.5">
                        {copy.slots.idCard.title}
                      </p>
                      <p className="text-xs sm:text-sm text-gray-600 mt-1 leading-relaxed">
                        {copy.slots.idCard.hint}
                      </p>

                      {processingSlot === "idCard" ? (
                        <div className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700">
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>{copy.processingImg}</span>
                        </div>
                      ) : idCardPhoto ? (
                        <div className="mt-3 space-y-2">
                          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 bg-emerald-100/90 px-2.5 py-1 rounded-lg">
                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                            <span>
                              {copy.watermarkedBadge} ({idCardPhoto.compressedSizeKB} KB)
                            </span>
                          </div>
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() =>
                                setPreviewModalImage({
                                  url: idCardPhoto.previewUrl,
                                  title: copy.slots.idCard.title,
                                  watermarked: true,
                                })
                              }
                              className="relative w-24 h-16 rounded-xl overflow-hidden border-2 border-emerald-400 shadow-xs group shrink-0"
                            >
                              <img
                                src={idCardPhoto.previewUrl}
                                alt="Watermarked ID card preview"
                                className="w-full h-full object-cover"
                              />
                              <span className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white transition-opacity">
                                <Eye className="w-4 h-4" />
                              </span>
                            </button>
                            <div className="flex flex-wrap gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  setPreviewModalImage({
                                    url: idCardPhoto.previewUrl,
                                    title: copy.slots.idCard.title,
                                    watermarked: true,
                                  })
                                }
                                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-emerald-300 text-xs font-bold text-emerald-800 hover:bg-emerald-50"
                              >
                                <Eye className="w-3.5 h-3.5" />
                                <span>{copy.zoomBtn}</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => idCardInputRef.current?.click()}
                                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-cola-blue/10 text-xs font-bold text-cola-blue hover:bg-cola-blue/15"
                              >
                                <RefreshCw className="w-3.5 h-3.5" />
                                <span>{copy.retakeBtn}</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => idCardInputRef.current?.click()}
                          className="mt-3 w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white border-2 border-emerald-600/30 hover:border-emerald-600 text-emerald-800 text-sm font-bold shadow-2xs active:scale-98 transition-all"
                        >
                          <Camera className="w-4 h-4 text-emerald-600" />
                          <span>{copy.slots.idCard.cta}</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* -------- SLOT 3: Roof & Distribution Box (roof_image • 1–2 photos) -------- */}
                <div
                  className={`rounded-2xl border-2 p-4 transition-all ${
                    roofPhotos.length > 0
                      ? "border-emerald-300 bg-emerald-50/30"
                      : "border-dashed border-gray-300 bg-gray-50/70 hover:border-cola-blue/60"
                  }`}
                >
                  <input
                    ref={roofInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={(e) => handleRoofSelect(e, false)}
                    className="hidden"
                  />
                  <input
                    ref={roofAddInputRef}
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleRoofSelect(e, true)}
                    className="hidden"
                  />
                  <div className="flex items-start gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-amber-500/15 text-amber-700 flex items-center justify-center shrink-0 mt-0.5">
                      <Home className="w-6 h-6" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-extrabold uppercase tracking-wide text-amber-700">
                          {copy.slots.roof.step}
                        </span>
                        {roofPhotos.length > 0 && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                            <Check className="w-3 h-3" />
                            {roofPhotos.length}/2 {copy.compressedBadge}
                          </span>
                        )}
                      </div>
                      <p className="text-sm sm:text-base font-bold text-gray-900 mt-0.5">
                        {copy.slots.roof.title}
                      </p>
                      <p className="text-xs sm:text-sm text-gray-600 mt-1 leading-relaxed">
                        {copy.slots.roof.hint}
                      </p>

                      {processingSlot === "roof" ? (
                        <div className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-cola-blue">
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>{copy.processingImg}</span>
                        </div>
                      ) : roofPhotos.length > 0 ? (
                        <div className="mt-3 space-y-2.5">
                          <div className="flex flex-wrap items-center gap-3">
                            {roofPhotos.map((rp, idx) => (
                              <div
                                key={rp.previewUrl}
                                className="relative group rounded-xl overflow-hidden border border-gray-200 bg-white p-1.5 flex items-center gap-2 shadow-2xs"
                              >
                                <button
                                  type="button"
                                  onClick={() =>
                                    setPreviewModalImage({
                                      url: rp.previewUrl,
                                      title: `${copy.slots.roof.title} (#${idx + 1})`,
                                    })
                                  }
                                  className="w-16 h-16 rounded-lg overflow-hidden shrink-0"
                                >
                                  <img
                                    src={rp.previewUrl}
                                    alt={`Roof preview ${idx + 1}`}
                                    className="w-full h-full object-cover"
                                  />
                                </button>
                                <div className="pr-1 space-y-1">
                                  <div className="text-[11px] font-bold text-gray-700">
                                    #{idx + 1} ({rp.compressedSizeKB} KB)
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => handleRemoveRoofPhoto(idx)}
                                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-red-600 hover:text-red-700"
                                  >
                                    <Trash2 className="w-3 h-3" />
                                    <span>{copy.removePhotoBtn}</span>
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {roofPhotos.length < 2 && (
                              <button
                                type="button"
                                onClick={() => roofAddInputRef.current?.click()}
                                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-600/10 text-xs font-bold text-emerald-800 hover:bg-emerald-600/15"
                              >
                                <Upload className="w-3.5 h-3.5" />
                                <span>{copy.addSecondPhotoBtn}</span>
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => roofInputRef.current?.click()}
                              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-cola-blue/10 text-xs font-bold text-cola-blue hover:bg-cola-blue/15"
                            >
                              <RefreshCw className="w-3.5 h-3.5" />
                              <span>{copy.retakeBtn}</span>
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => roofInputRef.current?.click()}
                          className="mt-3 w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white border-2 border-cola-blue/25 hover:border-cola-blue text-cola-blue text-sm font-bold shadow-2xs active:scale-98 transition-all"
                        >
                          <Camera className="w-4 h-4" />
                          <span>{copy.slots.roof.cta}</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Mandatory PDPA Consent Checkbox */}
              <div className="rounded-2xl bg-gray-50 border border-gray-200 p-4">
                <label className="flex items-start gap-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={pdpaAccepted}
                    onChange={(e) => setPdpaAccepted(e.target.checked)}
                    className="mt-1 w-5 h-5 rounded border-gray-300 text-cola-blue focus:ring-cola-blue shrink-0 cursor-pointer"
                  />
                  <span className="text-xs sm:text-sm leading-relaxed text-gray-800">
                    <span className="font-bold block">{copy.pdpaTextTh}</span>
                    {copy.pdpaSubNote && (
                      <span className="text-gray-500 text-xs block mt-1">
                        {copy.pdpaSubNote}
                      </span>
                    )}
                    <Link
                      to="/privacy"
                      target="_blank"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-block mt-1.5 text-xs font-semibold text-cola-blue hover:underline"
                    >
                      {lang === "th"
                        ? "อ่านนโยบายความเป็นส่วนตัว (PDPA) ฉบับเต็ม ↗"
                        : lang === "zh"
                        ? "查看《泰国 PDPA 隐私保护政策》全文 ↗"
                        : "Read full Thailand PDPA Privacy Policy ↗"}
                    </Link>
                  </span>
                </label>
              </div>

              {/* Validation Error Banner */}
              {formError && (
                <div role="alert" className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-sm font-semibold text-red-700">
                  {formError}
                </div>
              )}

              {/* Primary Submit Button (Disabled when PDPA is unchecked) */}
              <button
                type="submit"
                disabled={!pdpaAccepted || isSubmitting || processingSlot !== null}
                className="w-full flex items-center justify-center gap-2.5 py-4 px-6 rounded-2xl text-base sm:text-lg font-extrabold text-white bg-gradient-to-r from-cola-green to-emerald-600 hover:from-cola-green-dark hover:to-emerald-700 disabled:from-gray-300 disabled:to-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed shadow-lg shadow-emerald-600/20 disabled:shadow-none transition-all active:scale-99"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>{copy.submittingBtn}</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-5 h-5" />
                    <span>{copy.submitBtn}</span>
                  </>
                )}
              </button>

              <p className="text-[11px] sm:text-xs text-center text-gray-500 leading-relaxed">
                🔒 {copy.privacyFooter}
              </p>
            </div>
          </form>

          {/* Mobile Compact Bottom LINE Alternative Card (Visible below Web Form on mobile) */}
          <div className="lg:hidden mt-5 rounded-3xl bg-gradient-to-br from-[#06C755]/10 via-emerald-50 to-white border-2 border-[#06C755]/30 p-5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-[#06C755] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <LineLogoSvg className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#059642]">{copy.lineCard.badge}</div>
                  <div className="text-base font-extrabold text-gray-900">
                    {copy.lineCard.title}
                  </div>
                </div>
              </div>
            </div>
            <p className="text-xs text-gray-600 mt-2.5 leading-relaxed">
              {copy.lineCard.subtitle}
            </p>
            <div className="mt-3.5 grid grid-cols-2 gap-2.5">
              <a
                href={SUBSIDY_CONFIG.LINE_OA_ADD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="col-span-1 inline-flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl bg-[#06C755] hover:bg-[#05B04A] text-white text-xs font-extrabold shadow-sm"
              >
                <LineLogoSvg className="w-4 h-4" />
                <span>LINE OA</span>
              </a>
              <button
                type="button"
                onClick={() => setMobileTab("line")}
                className="col-span-1 inline-flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl bg-white border border-[#06C755]/40 text-gray-800 text-xs font-bold"
              >
                <QrCode className="w-4 h-4 text-[#06C755]" />
                <span>QR Code</span>
              </button>
            </div>
          </div>
        </div>

        {/* ================= ENTRY B: LINE OA SCAN DIRECT CARD ================= */}
        <div
          className={`lg:col-span-5 lg:sticky lg:top-24 ${
            mobileTab === "line" ? "block" : "hidden lg:block"
          }`}
        >
          <div className="bg-white rounded-3xl shadow-xl shadow-[#06C755]/10 border-2 border-[#06C755]/35 overflow-hidden">
            {/* LINE Header */}
            <div className="bg-[#06C755] px-6 py-5 text-white">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/15 text-white text-xs font-bold">
                <LineLogoSvg className="w-3.5 h-3.5" />
                <span>{copy.lineCard.badge}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold mt-2 leading-snug">
                {copy.lineCard.title}
              </h3>
              <p className="text-xs sm:text-sm text-white/90 mt-1 leading-relaxed">
                {copy.lineCard.subtitle}
              </p>
            </div>

            <div className="p-6 space-y-6">
              {/* QR Code Display Box */}
              <div className="rounded-2xl bg-gradient-to-b from-emerald-50/70 to-gray-50 border border-emerald-100 p-5 text-center">
                {SUBSIDY_CONFIG.LINE_OA_QR_URL && !qrImgFailed && (
                  <img
                    src={SUBSIDY_CONFIG.LINE_OA_QR_URL}
                    alt="ColaSola LINE OA QR Code"
                    onLoad={() => setQrImgLoaded(true)}
                    onError={() => setQrImgFailed(true)}
                    className={`${
                      qrImgLoaded ? "block" : "hidden"
                    } w-44 h-44 sm:w-48 sm:h-48 mx-auto rounded-2xl object-contain bg-white p-2 border-2 border-[#06C755]/30 shadow-xs`}
                  />
                )}
                {(!SUBSIDY_CONFIG.LINE_OA_QR_URL || qrImgFailed || !qrImgLoaded) && (
                  <a
                    href={SUBSIDY_CONFIG.LINE_OA_ADD_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block group"
                    title={copy.lineCard.addBtn}
                  >
                    <StylizedQrPlaceholder />
                  </a>
                )}

                <p className="text-xs font-bold text-gray-800 mt-3">{copy.lineCard.qrCaption}</p>
                <p className="text-[11px] text-gray-500 mt-0.5">
                  {copy.lineCard.handleLabel}{" "}
                  <span className="font-mono font-semibold text-gray-700">
                    {SUBSIDY_CONFIG.LINE_OA_HANDLE}
                  </span>
                </p>
                <p className="text-[11px] text-[#059642] font-medium mt-1">
                  {copy.lineCard.qrPlaceholderTip}
                </p>
              </div>

              {/* 3 Simple Steps */}
              <div className="space-y-3.5">
                {copy.lineCard.steps.map((st) => (
                  <div
                    key={st.num}
                    className="flex items-start gap-3.5 p-3 rounded-2xl bg-gray-50 border border-gray-100"
                  >
                    <div className="w-7 h-7 rounded-full bg-[#06C755] text-white text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                      {st.num}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-gray-900">{st.title}</div>
                      <div className="text-xs text-gray-600 mt-0.5 leading-relaxed">
                        {st.desc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Direct Add LINE Button */}
              <a
                href={SUBSIDY_CONFIG.LINE_OA_ADD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2.5 py-4 px-6 rounded-2xl bg-[#06C755] hover:bg-[#05B04A] text-white text-base font-extrabold shadow-lg shadow-[#06C755]/25 transition-all active:scale-98"
              >
                <LineLogoSvg className="w-6 h-6" />
                <span>{copy.lineCard.addBtn}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ================= IMAGE ZOOM / WATERMARK INSPECTION MODAL ================= */}
      {previewModalImage && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setPreviewModalImage(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between gap-3">
              <div>
                <h4 className="font-bold text-gray-900 text-sm sm:text-base">
                  {previewModalImage.title}
                </h4>
                {previewModalImage.watermarked && (
                  <p className="text-xs font-semibold text-emerald-700 flex items-center gap-1 mt-0.5">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>{copy.watermarkedBadge}</span>
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setPreviewModalImage(null)}
                className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 bg-gray-900 flex items-center justify-center max-h-[75vh] overflow-auto">
              <img
                src={previewModalImage.url}
                alt={previewModalImage.title}
                className="max-h-[68vh] w-auto object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}

      {/* ================= SUBMISSION SUCCESS RECEIPT MODAL ================= */}
      {receiptData && (
        <div className="fixed inset-0 z-50 bg-gray-950/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-gray-100 my-auto">
            <div className="bg-gradient-to-br from-emerald-600 via-cola-green to-cola-blue px-6 py-6 text-white text-center relative">
              <button
                type="button"
                onClick={() => setReceiptData(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/15 hover:bg-white/25 text-white"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-xs mx-auto flex items-center justify-center mb-3">
                <CheckCircle2 className="w-8 h-8 text-cola-yellow-light" />
              </div>
              <span className="inline-block px-3 py-0.5 rounded-full bg-white/15 text-xs font-bold">
                {copy.receipt.badge}
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold mt-2">{copy.receipt.title}</h3>
              <p className="text-xs sm:text-sm text-emerald-50 mt-1.5 leading-relaxed">
                {copy.receipt.subtitle}
              </p>
            </div>

            <div className="p-6 space-y-5">
              {/* Pre-Check Order Number Box */}
              <div className="rounded-2xl bg-gray-50 border-2 border-dashed border-cola-blue/30 p-4 text-center">
                <div className="text-xs font-bold uppercase tracking-wider text-gray-500">
                  {copy.receipt.orderNoLabel}
                </div>
                <div className="mt-1.5 flex items-center justify-center gap-2.5">
                  <span className="text-2xl sm:text-3xl font-black font-mono text-cola-blue tracking-tight">
                    {receiptData.orderNo}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyOrderNo}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-cola-blue/10 hover:bg-cola-blue/15 text-cola-blue text-xs font-bold transition-colors"
                  >
                    {copiedId ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>{copy.receipt.copiedBtn}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{copy.receipt.copyBtn}</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{copy.receipt.watermarkVerified}</span>
                </div>
              </div>

              {/* Prominent LINE Private-Domain Binding Button */}
              <div className="space-y-2">
                <p className="text-xs text-center font-semibold text-gray-600">
                  {copy.receipt.nextStepTip}
                </p>
                <a
                  href={SUBSIDY_CONFIG.LINE_OA_ADD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2.5 py-4 px-5 rounded-2xl bg-[#06C755] hover:bg-[#05B04A] text-white text-sm sm:text-base font-extrabold shadow-lg shadow-[#06C755]/30 transition-all active:scale-98 text-center"
                >
                  <LineLogoSvg className="w-6 h-6 shrink-0" />
                  <span>{copy.receipt.bindLineBtn}</span>
                </a>
              </div>

              {/* Viral 2,000 THB Neighbor Referral Quick Share */}
              <div className="rounded-2xl bg-amber-50/80 border border-amber-200 p-4 space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-sm font-extrabold text-amber-900">
                  <span className="flex items-center gap-2">
                    <Share2 className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>{copy.receipt.referralBoxTitle}</span>
                  </span>
                  <span className="font-mono text-xs px-2 py-0.5 rounded-md bg-amber-200/70 text-amber-950">
                    {receiptData.ownRefCode}
                  </span>
                </div>
                <p className="text-xs text-amber-800/90 leading-relaxed">
                  {copy.receipt.referralBoxDesc}
                </p>
                <button
                  type="button"
                  onClick={handleCopyReferralFromReceipt}
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-white hover:bg-amber-100/50 border border-amber-300 text-amber-900 text-xs font-extrabold transition-colors"
                >
                  {copiedRef ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{copy.receipt.copiedBtn}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{copy.receipt.copyRefLinkBtn}</span>
                    </>
                  )}
                </button>
              </div>

              <button
                type="button"
                onClick={() => setReceiptData(null)}
                className="w-full py-2.5 text-xs font-bold text-gray-500 hover:text-gray-800"
              >
                {copy.receipt.closeBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
