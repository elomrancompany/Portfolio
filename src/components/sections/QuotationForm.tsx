"use client";

import React, { useState, useCallback, useEffect } from "react";
import { Check, MessageCircle, Send } from "lucide-react";
import { DEFAULT_SERVICES, DEFAULT_SITE_SETTINGS } from "@/lib/data";
import type { Locale, ServiceItem, SiteSettings } from "@/lib/types";

interface QuotationFormProps {
  locale?: Locale;
  services?: ServiceItem[];
  settings?: SiteSettings;
  initialServiceSlug?: string;
}

interface FormState {
  full_name: string;
  company_name: string;
  phone: string;
  email: string;
  project_location: string;
  project_type: string;
  required_services: string[];
  project_details: string;
}

interface FormErrors {
  full_name?: string;
  phone?: string;
  email?: string;
  project_location?: string;
  project_type?: string;
  required_services?: string;
  project_details?: string;
}

export default function QuotationForm({
  locale = "ar",
  services = DEFAULT_SERVICES,
  settings = DEFAULT_SITE_SETTINGS,
  initialServiceSlug,
}: QuotationFormProps) {
  const [form, setForm] = useState<FormState>({
    full_name: "",
    company_name: "",
    phone: "",
    email: "",
    project_location: "",
    project_type: "",
    required_services: [],
    project_details: "",
  });

  useEffect(() => {
    if (!initialServiceSlug) return;
    const match = services.find((s) => s.slug === initialServiceSlug);
    if (match) {
      const label = locale === "en" ? match.name_en : match.name_ar;
      setForm((prev) =>
        prev.required_services.includes(label)
          ? prev
          : { ...prev, required_services: [label] }
      );
    }
  }, [initialServiceSlug, services, locale]);

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [serverError, setServerError] = useState<string>("");
  const [lastSubmittedMsg, setLastSubmittedMsg] = useState<string>("");
  const [savedToDb, setSavedToDb] = useState<boolean>(true);

  const isEn = locale === "en";

  const labels = {
    fullName: isEn ? "Full Name *" : "الاسم الكامل *",
    fullNamePlaceholder: isEn ? "e.g. Ahmed Mohamed" : "مثال: أحمد محمد",
    companyName: isEn ? "Company Name" : "اسم الشركة (اختياري)",
    companyPlaceholder: isEn
      ? "Developer / Contracting Company"
      : "اسم الشركة أو الجهة المالكة",
    phone: isEn ? "Phone Number *" : "رقم الهاتف *",
    phonePlaceholder: isEn ? "+20 1X XXXX XXXX" : "مثال: 01153895074",
    email: isEn ? "Email Address *" : "البريد الإلكتروني *",
    emailPlaceholder: isEn ? "name@company.com" : "name@company.com",
    location: isEn ? "Project Location *" : "موقع المشروع *",
    locationPlaceholder: isEn
      ? "e.g. New Cairo, Egypt"
      : "مثال: القاهرة الجديدة / الساحل الشمالي",
    projectType: isEn ? "Project Type *" : "نوع المشروع *",
    projectTypePlaceholder: isEn
      ? "Residential / Commercial / Infrastructure"
      : "سكني / تجاري / بنية تحتية / فيلا",
    requiredServices: isEn
      ? "Required Services * (Select one or more)"
      : "الخدمات المطلوبة * (يمكنك اختيار أكثر من خدمة)",
    details: isEn ? "Project Details & Scope *" : "تفاصيل المشروع والمتطلبات *",
    detailsPlaceholder: isEn
      ? "Share drawings status, approximate scope, or target start date..."
      : "اكتب تفاصيل الأعمال المطلوبة، حالة الرسومات، أو الموعد المستهدف للتنفيذ...",
    submit: isEn ? "Submit Quotation Request" : "إرسال طلب عرض السعر",
    submitting: isEn ? "Submitting..." : "جاري إرسال الطلب...",
    successTitle: isEn
      ? "Quotation request received successfully!"
      : "تم استلام طلب عرض السعر بنجاح!",
    successBody: isEn
      ? "Our engineering team will review your requirements and contact you shortly."
      : "سيقوم فريقنا الهندسي بمراجعة بيانات المشروع والتواصل معك في أقرب وقت.",
    whatsappFollowup: isEn
      ? "Send Copy via WhatsApp"
      : "إرسال نسخة فورية عبر واتساب",
  };

  const toggleService = (serviceLabel: string) => {
    setForm((prev) => {
      const exists = prev.required_services.includes(serviceLabel);
      const next = exists
        ? prev.required_services.filter((s) => s !== serviceLabel)
        : [...prev.required_services, serviceLabel];
      return { ...prev, required_services: next };
    });
    if (errors.required_services) {
      setErrors((prev) => ({ ...prev, required_services: undefined }));
    }
  };

  const validate = useCallback((): boolean => {
    const newErrors: FormErrors = {};
    if (!form.full_name.trim()) {
      newErrors.full_name = isEn ? "Full name is required" : "الاسم الكامل مطلوب";
    }
    const cleanPhone = form.phone.replace(/[\s\-()]/g, "");
    if (!cleanPhone || cleanPhone.length < 8) {
      newErrors.phone = isEn
        ? "Valid phone number is required"
        : "يرجى إدخال رقم هاتف صحيح";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      newErrors.email = isEn
        ? "Valid email address is required"
        : "يرجى إدخال بريد إلكتروني صحيح";
    }
    if (!form.project_location.trim()) {
      newErrors.project_location = isEn
        ? "Project location is required"
        : "موقع المشروع مطلوب";
    }
    if (!form.project_type.trim()) {
      newErrors.project_type = isEn
        ? "Project type is required"
        : "نوع المشروع مطلوب";
    }
    if (form.required_services.length === 0) {
      newErrors.required_services = isEn
        ? "Please select at least one service"
        : "يرجى اختيار خدمة واحدة على الأقل";
    }
    if (form.project_details.trim().length < 10) {
      newErrors.project_details = isEn
        ? "Please provide at least 10 characters of project details"
        : "يرجى كتابة تفاصيل المشروع (10 أحرف على الأقل)";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [form, isEn]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError("");
    if (!validate()) {
      setStatus("error");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/quotations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, locale }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Failed to submit quotation");
      }

      const waMsg = [
        isEn ? "New Quotation Request — EL OMRAN" : "طلب عرض سعر جديد — شركة العمران",
        `${isEn ? "Name" : "الاسم"}: ${form.full_name}`,
        form.company_name
          ? `${isEn ? "Company" : "الشركة"}: ${form.company_name}`
          : "",
        `${isEn ? "Phone" : "الهاتف"}: ${form.phone}`,
        `${isEn ? "Email" : "البريد"}: ${form.email}`,
        `${isEn ? "Location" : "الموقع"}: ${form.project_location}`,
        `${isEn ? "Project Type" : "نوع المشروع"}: ${form.project_type}`,
        `${isEn ? "Services" : "الخدمات"}: ${form.required_services.join(" | ")}`,
        `${isEn ? "Details" : "التفاصيل"}: ${form.project_details}`,
      ]
        .filter(Boolean)
        .join("\n");

      setLastSubmittedMsg(waMsg);
      setSavedToDb(Boolean(data?.persisted));
      setStatus("success");
      setForm({
        full_name: "",
        company_name: "",
        phone: "",
        email: "",
        project_location: "",
        project_type: "",
        required_services: [],
        project_details: "",
      });
    } catch (err) {
      setStatus("error");
      setServerError(
        err instanceof Error
          ? err.message
          : isEn
          ? "Something went wrong. Please try again."
          : "حدث خطأ أثناء إرسال الطلب، يرجى المحاولة مرة أخرى."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`glass-card-premium p-6 sm:p-8 md:p-10 shadow-deep ${
        isEn ? "text-left" : "text-right"
      }`}
      noValidate
    >
      {status === "success" && (
        <div className="mb-6 p-5 bg-emerald-500/15 border border-emerald-400/40 rounded-xl space-y-3">
          <div className="text-emerald-300 font-bold text-base">
            ✓ {labels.successTitle}
          </div>
          <p className="text-xs sm:text-sm text-cream/80">{labels.successBody}</p>
          {!savedToDb && (
            <p className="text-xs text-gold/90">
              {isEn
                ? "Note: Database storage is in preview mode; click below to send directly via WhatsApp."
                : "ملاحظة: قاعدة البيانات في وضع المعاينة حالياً — يمكنك إرسال نسخة فورية عبر واتساب من الزر التالي."}
            </p>
          )}
          <a
            href={`https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(
              lastSubmittedMsg
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#25D366] text-white text-xs font-bold hover:opacity-90 transition-opacity"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{labels.whatsappFollowup}</span>
          </a>
        </div>
      )}

      {status === "error" && (
        <div className="mb-6 p-4 bg-red-500/15 border border-red-400/40 rounded-xl">
          <p className="text-red-300 text-sm font-semibold">
            {serverError ||
              (isEn
                ? "Please review the highlighted fields below."
                : "يرجى مراجعة الحقول المطلوبة أدناه.")}
          </p>
        </div>
      )}

      {/* Row 1: Full Name + Company Name */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-xs font-bold text-gold mb-1.5">
            {labels.fullName}
          </label>
          <input
            name="full_name"
            autoComplete="name"
            value={form.full_name}
            onChange={handleChange}
            placeholder={labels.fullNamePlaceholder}
            className={`form-input ${errors.full_name ? "error" : ""}`}
            disabled={isSubmitting}
          />
          {errors.full_name && (
            <p className="text-red-400 text-xs mt-1">{errors.full_name}</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-bold text-gold mb-1.5">
            {labels.companyName}
          </label>
          <input
            name="company_name"
            value={form.company_name}
            onChange={handleChange}
            placeholder={labels.companyPlaceholder}
            className="form-input"
            disabled={isSubmitting}
          />
        </div>
      </div>

      {/* Row 2: Phone + Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-xs font-bold text-gold mb-1.5">
            {labels.phone}
          </label>
          <input
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={handleChange}
            placeholder={labels.phonePlaceholder}
            dir="ltr"
            className={`form-input ${errors.phone ? "error" : ""}`}
            disabled={isSubmitting}
          />
          {errors.phone && (
            <p className="text-red-400 text-xs mt-1">{errors.phone}</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-bold text-gold mb-1.5">
            {labels.email}
          </label>
          <input
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            placeholder={labels.emailPlaceholder}
            dir="ltr"
            className={`form-input ${errors.email ? "error" : ""}`}
            disabled={isSubmitting}
          />
          {errors.email && (
            <p className="text-red-400 text-xs mt-1">{errors.email}</p>
          )}
        </div>
      </div>

      {/* Row 3: Location + Project Type */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
        <div>
          <label className="block text-xs font-bold text-gold mb-1.5">
            {labels.location}
          </label>
          <input
            name="project_location"
            value={form.project_location}
            onChange={handleChange}
            placeholder={labels.locationPlaceholder}
            className={`form-input ${errors.project_location ? "error" : ""}`}
            disabled={isSubmitting}
          />
          {errors.project_location && (
            <p className="text-red-400 text-xs mt-1">
              {errors.project_location}
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-bold text-gold mb-1.5">
            {labels.projectType}
          </label>
          <input
            name="project_type"
            value={form.project_type}
            onChange={handleChange}
            placeholder={labels.projectTypePlaceholder}
            className={`form-input ${errors.project_type ? "error" : ""}`}
            disabled={isSubmitting}
          />
          {errors.project_type && (
            <p className="text-red-400 text-xs mt-1">{errors.project_type}</p>
          )}
        </div>
      </div>

      {/* Row 4: Multi-select Required Services (Task 14) */}
      <div className="mb-5">
        <label className="block text-xs font-bold text-gold mb-2">
          {labels.requiredServices}
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {services.map((service) => {
            const label = isEn ? service.name_en : service.name_ar;
            const selected = form.required_services.includes(label);
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => toggleService(label)}
                disabled={isSubmitting}
                className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition-all ${
                  isEn ? "text-left" : "text-right"
                } ${
                  selected
                    ? "border-gold bg-gold/15 text-white shadow-sm"
                    : "border-gold/15 bg-navy/50 text-cream/75 hover:border-gold/40"
                }`}
              >
                <span
                  className={`w-4 h-4 rounded flex items-center justify-center flex-shrink-0 border ${
                    selected
                      ? "bg-gold border-gold text-navy"
                      : "border-gold/40 bg-transparent"
                  }`}
                >
                  {selected && <Check className="w-3 h-3 stroke-[3]" />}
                </span>
                <span className="line-clamp-1">{label}</span>
              </button>
            );
          })}
        </div>
        {errors.required_services && (
          <p className="text-red-400 text-xs mt-1.5">
            {errors.required_services}
          </p>
        )}
      </div>

      {/* Row 5: Project Details */}
      <div className="mb-5">
        <label className="block text-xs font-bold text-gold mb-1.5">
          {labels.details}
        </label>
        <textarea
          name="project_details"
          value={form.project_details}
          onChange={handleChange}
          placeholder={labels.detailsPlaceholder}
          rows={4}
          className={`form-input resize-none ${
            errors.project_details ? "error" : ""
          }`}
          disabled={isSubmitting}
        />
        {errors.project_details && (
          <p className="text-red-400 text-xs mt-1">{errors.project_details}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-gold w-full py-4 text-sm sm:text-base rounded-xl flex items-center justify-center gap-2"
      >
        <Send className="w-4 h-4" />
        <span>{isSubmitting ? labels.submitting : labels.submit}</span>
      </button>
    </form>
  );
}
