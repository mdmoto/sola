import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { X } from "lucide-react";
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

/**
 * Clean minimal QR fallback frame if /line-oa-qr.png is unavailable.
 */
function StylizedQrPlaceholder() {
  return (
    <div className="w-44 h-44 sm:w-48 sm:h-48 mx-auto bg-white p-3 rounded-lg border border-slate-300 flex items-center justify-center">
      <svg
        viewBox="0 0 120 120"
        className="w-full h-full text-ink"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M8 8h32v32H8V8zm6 6v20h20V14H14zm5 5h10v10H19V19z" />
        <path d="M80 8h32v32H80V8zm6 6v20h20V14H86zm5 5h10v10H91V19z" />
        <path d="M8 80h32v32H8V80zm6 6v20h20V86H14zm5 5h10v10H19V91z" />
        <rect x="46" y="10" width="6" height="6" />
        <rect x="58" y="10" width="6" height="12" />
        <rect x="68" y="16" width="6" height="6" />
        <rect x="46" y="24" width="12" height="6" />
        <rect x="64" y="28" width="8" height="6" />
        <rect x="10" y="46" width="12" height="6" />
        <rect x="28" y="46" width="6" height="12" />
        <rect x="14" y="58" width="8" height="6" />
        <rect x="82" y="46" width="8" height="6" />
        <rect x="96" y="46" width="14" height="6" />
        <rect x="86" y="58" width="6" height="10" />
        <rect x="46" y="82" width="10" height="6" />
        <rect x="62" y="80" width="6" height="12" />
        <rect x="48" y="96" width="6" height="14" />
        <rect x="60" y="102" width="14" height="8" />
        <rect x="80" y="80" width="12" height="6" />
        <rect x="98" y="80" width="12" height="12" />
      </svg>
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
      // Mandatory local HTML5 Canvas diagonal anti-theft watermark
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
            // Non-JSON 2xx webhook response is valid
          }
        } else {
          throw new Error(`Webhook returned ${response.status}`);
        }
      } else {
        await new Promise((resolve) => setTimeout(resolve, 900));
      }

      setReceiptData({
        orderNo: generatedOrderNo,
        ownRefCode,
      });
    } catch (err) {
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
    const origin =
      typeof window !== "undefined" ? window.location.origin : "https://www.colasola.com";
    const link = `${origin}/?ref=${encodeURIComponent(receiptData.ownRefCode)}`;
    try {
      await navigator.clipboard.writeText(link);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 2500);
    } catch {
      // ignore
    }
  };

  const completedCount =
    (billPhoto ? 1 : 0) + (idCardPhoto ? 1 : 0) + (roofPhotos.length > 0 ? 1 : 0);

  return (
    <div className="w-full leading-[1.65]">
      {/* Mobile Dual-Track Tab Bar */}
      <div className="lg:hidden mb-5">
        <div className="grid grid-cols-2 gap-1 bg-slate-200 p-1 rounded-lg">
          <button
            type="button"
            onClick={() => setMobileTab("web")}
            className={`py-2.5 px-3 rounded-md text-sm font-semibold text-center leading-tight ${
              mobileTab === "web"
                ? "bg-cola-blue-deep text-white"
                : "text-slate-700 hover:bg-white/60"
            }`}
          >
            {copy.tabWeb}
          </button>
          <button
            type="button"
            onClick={() => setMobileTab("line")}
            className={`py-2.5 px-3 rounded-md text-sm font-semibold text-center leading-tight ${
              mobileTab === "line"
                ? "bg-cola-blue-deep text-white"
                : "text-slate-700 hover:bg-white/60"
            }`}
          >
            {copy.tabLine}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* ================= ENTRY A: WEB DIRECT UPLOAD FORM ================= */}
        <div className={`lg:col-span-7 min-w-0 ${mobileTab === "web" ? "block" : "hidden lg:block"}`}>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="bg-white rounded-lg border border-slate-200 p-5 sm:p-8 space-y-6"
          >
            <div className="border-b border-slate-200 pb-4 space-y-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xl font-bold text-ink">{copy.formTitle}</h3>
                {refCode && (
                  <span className="text-xs text-slate-600">
                    {copy.refAppliedLabel}{" "}
                    <strong className="font-mono text-cola-blue-deep">{refCode}</strong>
                  </span>
                )}
              </div>
              <p className="text-sm text-slate-600 max-w-[62ch]">{copy.formSubtitle}</p>
            </div>

            <input type="hidden" name="ref_code" value={refCode} />

            {/* Contact Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="precheck-phone"
                  className="block text-sm font-semibold text-ink mb-1.5"
                >
                  {copy.phoneLabel} <span className="text-slate-400">*</span>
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
                  className={`w-full px-3.5 py-3 rounded-lg bg-white border text-base text-ink placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                    showPhoneError
                      ? "border-red-500 focus:ring-red-500"
                      : "border-slate-300 focus:ring-cola-yellow focus:border-transparent"
                  }`}
                />
                {showPhoneError && (
                  <p className="text-xs font-semibold text-red-600 mt-1.5">{copy.phoneError}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="precheck-line-id"
                  className="flex items-baseline justify-between text-sm font-semibold text-ink mb-1.5"
                >
                  <span>{copy.lineIdLabel}</span>
                  <span className="text-xs font-normal text-slate-400">{copy.lineIdOptional}</span>
                </label>
                <input
                  id="precheck-line-id"
                  name="line_id"
                  type="text"
                  value={lineId}
                  onChange={(e) => setLineId(e.target.value)}
                  placeholder={copy.lineIdPlaceholder}
                  className="w-full px-3.5 py-3 rounded-lg bg-white border border-slate-300 text-base text-ink placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cola-yellow focus:border-transparent"
                />
              </div>
            </div>

            {/* 3 Photo Upload Slots */}
            <div className="space-y-4">
              <div className="flex items-baseline justify-between">
                <h4 className="text-sm sm:text-base font-bold text-ink">{copy.uploadsTitle}</h4>
                <span className="text-xs font-mono text-slate-500">{completedCount} / 3</span>
              </div>

              {/* Slot 1: Electricity Bill */}
              <div className="rounded-lg border border-slate-200 bg-paper p-4 space-y-2">
                <input
                  ref={billInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleBillSelect}
                  className="hidden"
                />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-sm sm:text-base font-bold text-ink">
                    {copy.slots.bill.title}
                  </p>
                  {billPhoto && (
                    <span className="text-xs text-slate-500 font-mono">
                      {copy.compressedBadge} {billPhoto.compressedSizeKB} KB
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-slate-600 max-w-[62ch]">
                  {copy.slots.bill.hint}
                </p>

                {processingSlot === "bill" ? (
                  <p className="text-sm font-semibold text-cola-blue-deep pt-1">
                    {copy.processingImg}
                  </p>
                ) : billPhoto ? (
                  <div className="pt-2 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setPreviewModalImage({
                          url: billPhoto.previewUrl,
                          title: copy.slots.bill.title,
                        })
                      }
                      className="w-20 h-20 rounded-md overflow-hidden border border-slate-300 shrink-0"
                    >
                      <img
                        src={billPhoto.previewUrl}
                        alt="Electricity bill preview"
                        className="w-full h-full object-cover"
                      />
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
                        className="px-3 py-2 rounded-md bg-white border border-slate-300 text-xs font-semibold text-ink hover:bg-slate-50"
                      >
                        {copy.zoomBtn}
                      </button>
                      <button
                        type="button"
                        onClick={() => billInputRef.current?.click()}
                        className="px-3 py-2 rounded-md bg-white border border-slate-300 text-xs font-semibold text-cola-blue-deep hover:bg-slate-50"
                      >
                        {copy.retakeBtn}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => billInputRef.current?.click()}
                      className="w-full sm:w-auto px-4 py-2.5 rounded-lg bg-white border border-cola-blue-deep text-cola-blue-deep text-sm font-semibold hover:bg-slate-50"
                    >
                      {copy.slots.bill.cta}
                    </button>
                  </div>
                )}
              </div>

              {/* Slot 2: Thai ID Card (Local Watermark) */}
              <div className="rounded-lg border border-slate-200 bg-paper p-4 space-y-2">
                <input
                  ref={idCardInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleIdCardSelect}
                  className="hidden"
                />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-sm sm:text-base font-bold text-ink">
                    {copy.slots.idCard.title}
                  </p>
                  <span className="text-xs text-cola-blue-deep font-medium">
                    {copy.slots.idCard.securityTag}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 max-w-[62ch]">
                  {copy.slots.idCard.hint}
                </p>

                {processingSlot === "idCard" ? (
                  <p className="text-sm font-semibold text-cola-blue-deep pt-1">
                    {copy.processingImg}
                  </p>
                ) : idCardPhoto ? (
                  <div className="pt-2 space-y-2">
                    <p className="text-xs font-semibold text-cola-blue-deep">
                      {copy.watermarkedBadge} ({idCardPhoto.compressedSizeKB} KB)
                    </p>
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
                        className="w-24 h-16 rounded-md overflow-hidden border border-cola-blue-deep shrink-0"
                      >
                        <img
                          src={idCardPhoto.previewUrl}
                          alt="Watermarked ID card preview"
                          className="w-full h-full object-cover"
                        />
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
                          className="px-3 py-2 rounded-md bg-white border border-slate-300 text-xs font-semibold text-ink hover:bg-slate-50"
                        >
                          {copy.zoomBtn}
                        </button>
                        <button
                          type="button"
                          onClick={() => idCardInputRef.current?.click()}
                          className="px-3 py-2 rounded-md bg-white border border-slate-300 text-xs font-semibold text-cola-blue-deep hover:bg-slate-50"
                        >
                          {copy.retakeBtn}
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => idCardInputRef.current?.click()}
                      className="w-full sm:w-auto px-4 py-2.5 rounded-lg bg-white border border-cola-blue-deep text-cola-blue-deep text-sm font-semibold hover:bg-slate-50"
                    >
                      {copy.slots.idCard.cta}
                    </button>
                  </div>
                )}
              </div>

              {/* Slot 3: Roof & Breaker Box (1-2 photos) */}
              <div className="rounded-lg border border-slate-200 bg-paper p-4 space-y-2">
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
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-sm sm:text-base font-bold text-ink">
                    {copy.slots.roof.title}
                  </p>
                  {roofPhotos.length > 0 && (
                    <span className="text-xs text-slate-500 font-mono">
                      {roofPhotos.length}/2 {copy.compressedBadge}
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-slate-600 max-w-[62ch]">
                  {copy.slots.roof.hint}
                </p>

                {processingSlot === "roof" ? (
                  <p className="text-sm font-semibold text-cola-blue-deep pt-1">
                    {copy.processingImg}
                  </p>
                ) : roofPhotos.length > 0 ? (
                  <div className="pt-2 space-y-2.5">
                    <div className="flex flex-wrap items-center gap-3">
                      {roofPhotos.map((rp, idx) => (
                        <div
                          key={rp.previewUrl}
                          className="rounded-md border border-slate-300 bg-white p-1.5 flex items-center gap-2.5"
                        >
                          <button
                            type="button"
                            onClick={() =>
                              setPreviewModalImage({
                                url: rp.previewUrl,
                                title: `${copy.slots.roof.title} ${idx + 1}`,
                              })
                            }
                            className="w-16 h-16 rounded overflow-hidden shrink-0"
                          >
                            <img
                              src={rp.previewUrl}
                              alt={`Roof preview ${idx + 1}`}
                              className="w-full h-full object-cover"
                            />
                          </button>
                          <div className="pr-1 space-y-1">
                            <div className="text-xs font-mono text-slate-600">
                              {rp.compressedSizeKB} KB
                            </div>
                            <button
                              type="button"
                              onClick={() => handleRemoveRoofPhoto(idx)}
                              className="text-xs font-semibold text-red-600 hover:underline"
                            >
                              {copy.removePhotoBtn}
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
                          className="px-3 py-2 rounded-md bg-white border border-slate-300 text-xs font-semibold text-ink hover:bg-slate-50"
                        >
                          {copy.addSecondPhotoBtn}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => roofInputRef.current?.click()}
                        className="px-3 py-2 rounded-md bg-white border border-slate-300 text-xs font-semibold text-cola-blue-deep hover:bg-slate-50"
                      >
                        {copy.retakeBtn}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => roofInputRef.current?.click()}
                      className="w-full sm:w-auto px-4 py-2.5 rounded-lg bg-white border border-cola-blue-deep text-cola-blue-deep text-sm font-semibold hover:bg-slate-50"
                    >
                      {copy.slots.roof.cta}
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Mandatory PDPA Consent */}
            <div className="rounded-lg bg-paper border border-slate-200 p-4">
              <label className="flex items-start gap-3 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={pdpaAccepted}
                  onChange={(e) => setPdpaAccepted(e.target.checked)}
                  className="mt-1 w-5 h-5 rounded border-slate-300 text-cola-blue-deep focus:ring-cola-yellow shrink-0 cursor-pointer"
                />
                <span className="text-xs sm:text-sm leading-[1.65] text-ink">
                  <span className="font-semibold block">{copy.pdpaTextTh}</span>
                  {copy.pdpaSubNote && (
                    <span className="text-slate-600 text-xs block mt-1">{copy.pdpaSubNote}</span>
                  )}
                  <Link
                    to="/privacy"
                    target="_blank"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-block mt-1.5 text-xs font-semibold text-cola-blue-deep underline underline-offset-4"
                  >
                    {lang === "th"
                      ? "อ่านนโยบายความเป็นส่วนตัว PDPA ฉบับเต็ม"
                      : lang === "zh"
                      ? "查看泰国 PDPA 隐私保护政策全文"
                      : "Read full Thailand PDPA Privacy Policy"}
                  </Link>
                </span>
              </label>
            </div>

            {formError && (
              <div
                role="alert"
                className="rounded-lg bg-red-50 border border-red-300 px-4 py-3 text-sm font-semibold text-red-700"
              >
                {formError}
              </div>
            )}

            <button
              type="submit"
              disabled={!pdpaAccepted || isSubmitting || processingSlot !== null}
              className="w-full py-4 px-6 rounded-lg text-base sm:text-lg font-display font-bold text-cola-blue-deep bg-cola-yellow hover:bg-cola-yellow-light disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed"
            >
              {isSubmitting ? copy.submittingBtn : copy.submitBtn}
            </button>

            <p className="text-xs text-slate-500 leading-[1.6]">{copy.privacyFooter}</p>
          </form>

          {/* Mobile Alternative LINE Card below form */}
          <div className="lg:hidden mt-5 rounded-lg bg-white border border-slate-200 p-5 space-y-3">
            <div className="text-base font-bold text-ink">{copy.lineCard.title}</div>
            <p className="text-xs text-slate-600 leading-[1.6]">{copy.lineCard.subtitle}</p>
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={SUBSIDY_CONFIG.LINE_OA_ADD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center py-3 px-3 rounded-lg bg-cola-line hover:bg-cola-line-dark text-white text-xs font-bold"
              >
                LINE OA
              </a>
              <button
                type="button"
                onClick={() => setMobileTab("line")}
                className="inline-flex items-center justify-center py-3 px-3 rounded-lg bg-white border border-slate-300 text-ink text-xs font-semibold"
              >
                QR Code
              </button>
            </div>
          </div>
        </div>

        {/* ================= ENTRY B: LINE OA SCAN DIRECT CARD ================= */}
        <div
          className={`lg:col-span-5 min-w-0 lg:sticky lg:top-24 ${
            mobileTab === "line" ? "block" : "hidden lg:block"
          }`}
        >
          <div className="bg-white rounded-lg border border-slate-200 p-6 sm:p-7 space-y-6">
            <div className="space-y-1.5 border-b border-slate-200 pb-4">
              <h3 className="text-xl font-bold text-ink">{copy.lineCard.title}</h3>
              <p className="text-sm text-slate-600 leading-[1.65]">{copy.lineCard.subtitle}</p>
            </div>

            <div className="rounded-lg bg-paper border border-slate-200 p-5 text-center">
              {SUBSIDY_CONFIG.LINE_OA_QR_URL && !qrImgFailed && (
                <img
                  src={SUBSIDY_CONFIG.LINE_OA_QR_URL}
                  alt="ColaSola LINE OA QR Code"
                  onLoad={() => setQrImgLoaded(true)}
                  onError={() => setQrImgFailed(true)}
                  className={`${
                    qrImgLoaded ? "block" : "hidden"
                  } w-44 h-44 sm:w-48 sm:h-48 mx-auto rounded-lg object-contain bg-white p-2 border border-slate-200`}
                />
              )}
              {(!SUBSIDY_CONFIG.LINE_OA_QR_URL || qrImgFailed || !qrImgLoaded) && (
                <a
                  href={SUBSIDY_CONFIG.LINE_OA_ADD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                  title={copy.lineCard.addBtn}
                >
                  <StylizedQrPlaceholder />
                </a>
              )}

              <p className="text-xs font-semibold text-ink mt-3">{copy.lineCard.qrCaption}</p>
              <p className="text-xs text-slate-500 mt-0.5">
                {copy.lineCard.handleLabel}{" "}
                <span className="font-mono font-semibold text-ink">
                  {SUBSIDY_CONFIG.LINE_OA_HANDLE}
                </span>
              </p>
            </div>

            <ol className="divide-y divide-slate-200 border-y border-slate-200">
              {copy.lineCard.steps.map((st) => (
                <li key={st.num} className="py-3.5 flex items-baseline gap-3">
                  <span className="font-display text-xs font-bold text-cola-blue-deep tabular-nums shrink-0">
                    0{st.num}
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-ink">{st.title}</div>
                    <div className="text-xs text-slate-600 mt-0.5 leading-[1.6]">{st.desc}</div>
                  </div>
                </li>
              ))}
            </ol>

            {/* Official LINE Green used ONLY on the LINE action button */}
            <a
              href={SUBSIDY_CONFIG.LINE_OA_ADD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center py-4 px-6 rounded-lg bg-cola-line hover:bg-cola-line-dark text-white text-base font-bold"
            >
              {copy.lineCard.addBtn}
            </a>
          </div>
        </div>
      </div>

      {/* ================= IMAGE ZOOM / WATERMARK INSPECTION MODAL ================= */}
      {previewModalImage && (
        <div
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
          onClick={() => setPreviewModalImage(null)}
        >
          <div
            className="bg-white rounded-lg max-w-xl w-full overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-3">
              <div>
                <h4 className="font-bold text-ink text-sm sm:text-base">
                  {previewModalImage.title}
                </h4>
                {previewModalImage.watermarked && (
                  <p className="text-xs font-semibold text-cola-blue-deep mt-0.5">
                    {copy.watermarkedBadge}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setPreviewModalImage(null)}
                className="p-2 rounded-md bg-slate-100 hover:bg-slate-200 text-ink"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 bg-ink flex items-center justify-center max-h-[75vh] overflow-auto">
              <img
                src={previewModalImage.url}
                alt={previewModalImage.title}
                className="max-h-[68vh] w-auto object-contain rounded"
              />
            </div>
          </div>
        </div>
      )}

      {/* ================= SUBMISSION SUCCESS RECEIPT MODAL ================= */}
      {receiptData && (
        <div className="fixed inset-0 z-50 bg-ink/80 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-lg max-w-lg w-full overflow-hidden border border-slate-200 my-auto">
            <div className="bg-cola-blue-deep px-6 py-6 text-white relative">
              <button
                type="button"
                onClick={() => setReceiptData(null)}
                className="absolute top-4 right-4 p-2 rounded-md bg-white/10 hover:bg-white/20 text-white"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
              <p className="text-xs font-semibold text-cola-yellow">{copy.receipt.badge}</p>
              <h3 className="text-xl sm:text-2xl font-bold mt-1">{copy.receipt.title}</h3>
              <p className="text-xs sm:text-sm text-white/80 mt-1.5 leading-[1.6]">
                {copy.receipt.subtitle}
              </p>
            </div>

            <div className="p-6 space-y-5">
              <div className="rounded-lg bg-paper border border-slate-300 p-4 text-center space-y-1.5">
                <div className="text-xs font-semibold text-slate-500">
                  {copy.receipt.orderNoLabel}
                </div>
                <div className="flex items-center justify-center gap-3">
                  <span className="text-2xl sm:text-3xl font-bold font-mono text-cola-blue-deep tracking-tight">
                    {receiptData.orderNo}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyOrderNo}
                    className="px-3 py-1.5 rounded-md bg-white border border-slate-300 text-cola-blue-deep text-xs font-semibold hover:bg-slate-50"
                  >
                    {copiedId ? copy.receipt.copiedBtn : copy.receipt.copyBtn}
                  </button>
                </div>
                <p className="text-xs text-slate-600">{copy.receipt.watermarkVerified}</p>
              </div>

              <div className="space-y-2">
                <p className="text-xs text-slate-600">{copy.receipt.nextStepTip}</p>
                <a
                  href={SUBSIDY_CONFIG.LINE_OA_ADD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center py-4 px-5 rounded-lg bg-cola-line hover:bg-cola-line-dark text-white text-sm sm:text-base font-bold text-center"
                >
                  {copy.receipt.bindLineBtn}
                </a>
              </div>

              <div className="rounded-lg bg-paper border border-slate-200 p-4 space-y-2.5">
                <div className="flex items-baseline justify-between gap-2 text-sm font-bold text-ink">
                  <span>{copy.receipt.referralBoxTitle}</span>
                  <span className="font-mono text-xs text-cola-blue-deep">
                    {receiptData.ownRefCode}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-[1.6]">
                  {copy.receipt.referralBoxDesc}
                </p>
                <button
                  type="button"
                  onClick={handleCopyReferralFromReceipt}
                  className="w-full py-2.5 px-4 rounded-lg bg-cola-yellow hover:bg-cola-yellow-light text-cola-blue-deep text-xs font-display font-bold"
                >
                  {copiedRef ? copy.receipt.copiedBtn : copy.receipt.copyRefLinkBtn}
                </button>
              </div>

              <button
                type="button"
                onClick={() => setReceiptData(null)}
                className="w-full py-2 text-xs font-semibold text-slate-500 hover:text-ink"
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
