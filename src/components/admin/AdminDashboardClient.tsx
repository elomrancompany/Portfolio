"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Building2,
  CheckCircle2,
  Database,
  FileText,
  FolderKanban,
  Image as ImageIcon,
  Layers,
  LogOut,
  Plus,
  RefreshCw,
  Save,
  Settings,
  Share2,
  Trash2,
  Upload,
} from "lucide-react";
import Logo from "@/components/ui/Logo";
import SocialStudio from "@/components/admin/SocialStudio";
import {
  MEDIA_CATEGORIES,
  type MediaCategory,
  type ProjectItem,
  type ProjectMediaItem,
  type ProjectScopeItem,
  type ProjectStatus,
  type ProjectUpdateItem,
  type QuotationRequest,
  type QuotationStatus,
  type ScopeItemStatus,
  type ServiceItem,
  type SiteSettings,
} from "@/lib/types";

type AdminTab =
  | "quotations"
  | "zomra"
  | "media"
  | "services"
  | "projects"
  | "settings"
  | "social";

interface AdminPayload {
  githubConfigured: boolean;
  githubRepo: string;
  githubBranch: string;
  settings: SiteSettings;
  services: ServiceItem[];
  projects: ProjectItem[];
  scope_items: ProjectScopeItem[];
  media: ProjectMediaItem[];
  updates: ProjectUpdateItem[];
  quotations: QuotationRequest[];
}

export default function AdminDashboardClient() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [userEmail, setUserEmail] = useState<string>("");
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  const [tab, setTab] = useState<AdminTab>("quotations");
  const [data, setData] = useState<AdminPayload | null>(null);
  const [loadingData, setLoadingData] = useState(false);
  const [toast, setToast] = useState<string>("");

  // Forms state
  const [newScope, setNewScope] = useState({
    title_ar: "",
    title_en: "",
    description_ar: "",
    description_en: "",
    status: "contracted_pending" as ScopeItemStatus,
    confirmed_executed: false,
  });

  const [newUpdate, setNewUpdate] = useState({
    update_date: new Date().toISOString().slice(0, 10),
    status: "in_progress" as ProjectStatus,
    title_ar: "",
    title_en: "",
    description_ar: "",
    description_en: "",
  });

  const [newMedia, setNewMedia] = useState({
    project_id: "zomra-east",
    service_slug: "",
    category: "excavation" as MediaCategory,
    media_type: "image" as "image" | "video",
    media_url: "",
    caption_ar: "",
    caption_en: "",
    stage_order: 2,
    captured_date: new Date().toISOString().slice(0, 10),
  });
  const [uploadingFile, setUploadingFile] = useState(false);

  const [newService, setNewService] = useState({
    code: "13",
    slug: "",
    name_ar: "",
    name_en: "",
    short_desc_ar: "",
    short_desc_en: "",
    full_desc_ar: "",
    full_desc_en: "",
    scope_text_ar: "",
    scope_text_en: "",
    image_url: "/images/projects/construction-site.jpg",
  });

  const [newProject, setNewProject] = useState({
    id: "",
    slug: "",
    name_ar: "",
    name_en: "",
    location_ar: "",
    location_en: "",
    category_ar: "الأعمال الإنشائية والمدنية",
    category_en: "Construction & Civil Works",
    status: "in_progress" as ProjectStatus,
    scope_summary_ar: "",
    scope_summary_en: "",
    image_url: "/images/projects/construction-site.jpg",
    featured: false,
  });

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 4000);
  };

  const fetchDashboard = useCallback(async () => {
    setLoadingData(true);
    try {
      const res = await fetch("/api/admin/cms");
      if (res.ok) {
        const json = (await res.json()) as AdminPayload;
        setData(json);
      }
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/admin/auth");
        const json = await res.json();
        setAuthenticated(Boolean(json.authenticated));
        setUserEmail(json.email || "");
        if (json.authenticated) {
          fetchDashboard();
        }
      } finally {
        setAuthChecked(true);
      }
    })();
  }, [fetchDashboard]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setLoginLoading(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      const json = await res.json();
      if (!res.ok) {
        setLoginError(json.error || "بيانات الدخول غير صحيحة");
        return;
      }
      setAuthenticated(true);
      setUserEmail(json.email || loginEmail);
      fetchDashboard();
    } catch {
      setLoginError("تعذر الاتصال بالخادم");
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
    setData(null);
  };

  const saveEntity = async (entity: string, payload: unknown, okMsg: string) => {
    const res = await fetch("/api/admin/cms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity, payload }),
    });
    const json = await res.json();
    if (!res.ok) {
      showToast("❌ " + (json.error || "فشل الحفظ"));
      return false;
    }
    showToast("✅ " + okMsg);
    await fetchDashboard();
    return true;
  };

  const deleteEntity = async (entity: string, id: string) => {
    const res = await fetch(
      `/api/admin/cms?entity=${encodeURIComponent(entity)}&id=${encodeURIComponent(
        id
      )}`,
      { method: "DELETE" }
    );
    const json = await res.json();
    if (!res.ok) {
      showToast("❌ " + (json.error || "فشل الحذف"));
      return;
    }
    showToast("🗑️ تم الحذف بنجاح");
    await fetchDashboard();
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingFile(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", newMedia.project_id || "zomra-east");
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const json = await res.json();
      if (!res.ok) {
        showToast("❌ " + (json.error || "فشل رفع الملف"));
        return;
      }
      setNewMedia((prev) => ({
        ...prev,
        media_url: json.url,
        media_type: json.media_type === "video" ? "video" : "image",
      }));
      showToast("✅ تم رفع الملف بنجاح وحفظه في المستودع");
    } finally {
      setUploadingFile(false);
    }
  };

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-navy flex items-center justify-center text-gold">
        جاري التحقق من الجلسة...
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-navy flex items-center justify-center p-4">
        <div className="w-full max-w-md glass-card-premium p-8 border border-gold/25 rounded-3xl shadow-2xl space-y-6">
          <div className="flex justify-center">
            <Logo />
          </div>
          <div className="text-center">
            <h1 className="text-2xl font-black text-white">
              لوحة تحكم إدارة الموقع
            </h1>
            <p className="text-xs text-cream/65 mt-1">
              EL OMRAN General Contracting — Admin Portal
            </p>
          </div>

          {loginError && (
            <div className="p-3 rounded-xl bg-red-500/15 border border-red-400/40 text-red-300 text-xs text-center">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gold mb-1.5">
                البريد الإلكتروني الإداري
              </label>
              <input
                type="email"
                required
                dir="ltr"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="elomrancompanyegy@gmail.com"
                className="form-input"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gold mb-1.5">
                كلمة المرور
              </label>
              <input
                type="password"
                required
                dir="ltr"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••"
                className="form-input"
              />
            </div>
            <button
              type="submit"
              disabled={loginLoading}
              className="btn-gold w-full justify-center py-3.5 text-sm"
            >
              {loginLoading ? "جاري تسجيل الدخول..." : "تسجيل الدخول"}
            </button>
          </form>

          <div className="text-center pt-2">
            <Link href="/" className="text-xs text-gold hover:underline">
              العودة إلى الموقع الرئيسي
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-navy text-cream pb-16">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-navy/95 backdrop-blur-xl border-b border-gold/15 px-4 sm:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Logo showText={false} />
            <div>
              <h1 className="text-base sm:text-lg font-black text-white">
                لوحة إدارة شركة العمران
              </h1>
              <p className="text-[11px] text-gold">{userEmail}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {data && (
              <button
                type="button"
                onClick={() =>
                  saveEntity("seed", {}, "تم حفظ ملف data/cms.json في مستودع GitHub")
                }
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-gold/30 bg-gold/10 text-xs font-bold text-gold hover:bg-gold hover:text-navy transition-colors"
              >
                <Database className="w-3.5 h-3.5" />
                <span>مزامنة البيانات مع GitHub</span>
              </button>
            )}
            <Link
              href="/"
              className="px-3 py-2 rounded-lg border border-gold/20 text-xs font-semibold hover:border-gold"
            >
              عرض الموقع
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-red-400/30 text-xs font-semibold text-red-300 hover:bg-red-500/15"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>خروج</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-6 space-y-6">
        {toast && (
          <div className="p-3.5 rounded-xl bg-navy-light/50 border border-gold/40 text-sm font-semibold text-white">
            {toast}
          </div>
        )}

        {data && !data.githubConfigured && (
          <div className="p-4 rounded-xl bg-amber-500/15 border border-amber-400/40 text-amber-200 text-xs sm:text-sm">
            ⚠️ تنبيه: لم يتم ربط <code>GITHUB_TOKEN</code> بعد. لحفظ التعديلات
            وطلبات الأسعار والصور مباشرة في مستودع GitHub على Vercel، أضف{" "}
            <code>GITHUB_TOKEN</code> و<code>GITHUB_REPO</code> (
            {data.githubRepo}) في Vercel Environment Variables.
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-gold/15 pb-4">
          {[
            { id: "quotations", label: "طلبات عروض الأسعار", icon: FileText },
            { id: "zomra", label: "نطاق وتحديثات Zomra East", icon: Layers },
            { id: "media", label: "معرض الصور والفيديوهات", icon: ImageIcon },
            { id: "services", label: "إدارة الخدمات", icon: Building2 },
            { id: "projects", label: "إدارة المشروعات", icon: FolderKanban },
            { id: "settings", label: "بيانات الشركة", icon: Settings },
            { id: "social", label: "استوديو السوشيال والريلز", icon: Share2 },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id as AdminTab)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold border transition-all ${
                  tab === item.id
                    ? "bg-gold text-navy border-gold shadow"
                    : "bg-navy-mid/10 text-cream/80 border-gold/15 hover:border-gold/45"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={fetchDashboard}
            className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs border border-gold/15 text-gold hover:border-gold"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${loadingData ? "animate-spin" : ""}`}
            />
            <span>تحديث</span>
          </button>
        </div>

        {!data ? (
          <div className="p-10 text-center text-cream/70">جاري تحميل البيانات...</div>
        ) : (
          <>
            {/* TAB 1: QUOTATIONS */}
            {tab === "quotations" && (
              <div className="space-y-4">
                <h2 className="text-xl font-bold text-white">
                  طلبات عروض الأسعار الواردة ({data.quotations.length})
                </h2>
                {data.quotations.length === 0 ? (
                  <div className="p-8 rounded-2xl border border-gold/15 bg-navy-mid/10 text-center text-sm text-cream/65">
                    لا توجد طلبات محفوظة حالياً. عند إرسال أي عميل لنموذج طلب
                    عرض السعر سيظهر هنا مباشرة.
                  </div>
                ) : (
                  <div className="space-y-4">
                    {data.quotations.map((q) => (
                      <div
                        key={q.id}
                        className="p-5 rounded-2xl border border-gold/20 bg-navy-mid/10 space-y-3"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <h3 className="text-base font-bold text-white">
                              {q.full_name}{" "}
                              {q.company_name ? `— ${q.company_name}` : ""}
                            </h3>
                            <div className="text-xs text-gold mt-0.5" dir="ltr">
                              {q.phone} • {q.email}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <select
                              value={q.status}
                              onChange={async (e) => {
                                const res = await fetch("/api/quotations", {
                                  method: "PATCH",
                                  headers: { "Content-Type": "application/json" },
                                  body: JSON.stringify({
                                    id: q.id,
                                    status: e.target.value as QuotationStatus,
                                  }),
                                });
                                if (res.ok) {
                                  showToast("✅ تم تحديث حالة الطلب");
                                  fetchDashboard();
                                }
                              }}
                              className="form-input !py-1.5 !px-3 text-xs w-auto bg-navy"
                            >
                              <option value="new">جديد (New)</option>
                              <option value="reviewed">قيد المراجعة</option>
                              <option value="quoted">تم إرسال عرض السعر</option>
                              <option value="closed">مغلق</option>
                            </select>
                            <button
                              type="button"
                              onClick={() => deleteEntity("quotation", q.id)}
                              className="p-2 text-red-400 hover:bg-red-500/15 rounded-lg"
                              title="حذف"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        <div className="text-xs text-cream/80">
                          <strong className="text-gold">الموقع:</strong>{" "}
                          {q.project_location} |{" "}
                          <strong className="text-gold">النوع:</strong>{" "}
                          {q.project_type}
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {(q.required_services || []).map((srv) => (
                            <span
                              key={srv}
                              className="px-2.5 py-0.5 rounded-full bg-gold/15 border border-gold/30 text-[11px] text-gold"
                            >
                              {srv}
                            </span>
                          ))}
                        </div>
                        <p className="text-xs text-cream/75 bg-navy/60 p-3 rounded-xl">
                          {q.project_details}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: ZOMRA EAST SCOPE & UPDATES */}
            {tab === "zomra" && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Scope of work */}
                <div className="space-y-4">
                  <h2 className="text-lg font-bold text-white">
                    بنود Scope of Work — مشروع Zomra East
                  </h2>
                  <p className="text-xs text-cream/70">
                    تنبيه: لا يتم عرض أي بند كـ &quot;تم التنفيذ&quot; في الصفحة
                    العامة إلا عند تفعيل علامة التأكيد.
                  </p>

                  <div className="space-y-3">
                    {data.scope_items.map((item) => (
                      <div
                        key={item.id}
                        className="p-4 rounded-xl border border-gold/15 bg-navy-mid/10 flex items-center justify-between gap-3"
                      >
                        <div>
                          <div className="text-sm font-bold text-white">
                            {item.title_ar} — {item.title_en}
                          </div>
                          <div className="text-xs text-cream/65">
                            {item.confirmed_executed
                              ? "✅ مؤكد تنفيذه"
                              : "⏳ قيد التعاقد / غير مؤكد التنفيذ بعد"}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              saveEntity(
                                "scope",
                                {
                                  ...item,
                                  confirmed_executed: !item.confirmed_executed,
                                  status: !item.confirmed_executed
                                    ? "confirmed_executed"
                                    : "in_progress",
                                },
                                "تم تحديث اعتماد البند"
                              )
                            }
                            className={`px-3 py-1.5 rounded-lg text-[11px] font-bold border ${
                              item.confirmed_executed
                                ? "bg-emerald-500/20 border-emerald-400/50 text-emerald-300"
                                : "bg-gold/10 border-gold/30 text-gold"
                            }`}
                          >
                            {item.confirmed_executed
                              ? "إلغاء التأكيد"
                              : "تأكيد التنفيذ"}
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteEntity("scope", item.id)}
                            className="p-1.5 text-red-400 hover:bg-red-500/15 rounded-lg"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Add scope item */}
                  <div className="p-5 rounded-2xl border border-gold/20 bg-navy/70 space-y-3">
                    <h3 className="text-sm font-bold text-gold">
                      إضافة بند جديد لنطاق الأعمال
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        placeholder="اسم البند (عربي)"
                        value={newScope.title_ar}
                        onChange={(e) =>
                          setNewScope({ ...newScope, title_ar: e.target.value })
                        }
                        className="form-input"
                      />
                      <input
                        placeholder="Scope Title (English)"
                        value={newScope.title_en}
                        onChange={(e) =>
                          setNewScope({ ...newScope, title_en: e.target.value })
                        }
                        className="form-input"
                      />
                    </div>
                    <input
                      placeholder="وصف مختصر (عربي)"
                      value={newScope.description_ar}
                      onChange={(e) =>
                        setNewScope({
                          ...newScope,
                          description_ar: e.target.value,
                        })
                      }
                      className="form-input"
                    />
                    <input
                      placeholder="Short Description (English)"
                      value={newScope.description_en}
                      onChange={(e) =>
                        setNewScope({
                          ...newScope,
                          description_en: e.target.value,
                        })
                      }
                      className="form-input"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        saveEntity(
                          "scope",
                          {
                            ...newScope,
                            project_id: "zomra-east",
                            sort_order: data.scope_items.length + 1,
                          },
                          "تمت إضافة بند نطاق الأعمال"
                        )
                      }
                      className="btn-gold text-xs !py-2.5"
                    >
                      <Plus className="w-4 h-4" /> إضافة البند
                    </button>
                  </div>
                </div>

                {/* Progress Updates (Task 12) */}
                <div className="space-y-4">
                  <h2 className="text-lg font-bold text-white">
                    تحديثات مراحل التنفيذ — Zomra East (Task 12)
                  </h2>
                  <div className="space-y-3">
                    {data.updates.map((u) => (
                      <div
                        key={u.id}
                        className="p-4 rounded-xl border border-gold/15 bg-navy-mid/10 flex items-start justify-between gap-3"
                      >
                        <div>
                          <div className="text-xs text-gold font-bold">
                            {u.update_date} • {u.status}
                          </div>
                          <div className="text-sm font-bold text-white mt-0.5">
                            {u.title_ar}
                          </div>
                          <p className="text-xs text-cream/70 mt-1">
                            {u.description_ar}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => deleteEntity("update", u.id)}
                          className="p-1.5 text-red-400 hover:bg-red-500/15 rounded-lg"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="p-5 rounded-2xl border border-gold/20 bg-navy/70 space-y-3">
                    <h3 className="text-sm font-bold text-gold">
                      إضافة تحديث تنفيذ جديد بتاريخه
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="date"
                        value={newUpdate.update_date}
                        onChange={(e) =>
                          setNewUpdate({
                            ...newUpdate,
                            update_date: e.target.value,
                          })
                        }
                        className="form-input"
                      />
                      <select
                        value={newUpdate.status}
                        onChange={(e) =>
                          setNewUpdate({
                            ...newUpdate,
                            status: e.target.value as ProjectStatus,
                          })
                        }
                        className="form-input bg-navy"
                      >
                        <option value="upcoming">Upcoming / قادم</option>
                        <option value="in_progress">
                          In Progress / جارٍ التنفيذ
                        </option>
                        <option value="completed">Completed / مكتمل</option>
                      </select>
                    </div>
                    <input
                      placeholder="عنوان التحديث (عربي)"
                      value={newUpdate.title_ar}
                      onChange={(e) =>
                        setNewUpdate({ ...newUpdate, title_ar: e.target.value })
                      }
                      className="form-input"
                    />
                    <input
                      placeholder="Update Title (English)"
                      value={newUpdate.title_en}
                      onChange={(e) =>
                        setNewUpdate({ ...newUpdate, title_en: e.target.value })
                      }
                      className="form-input"
                    />
                    <textarea
                      placeholder="وصف الأعمال المنفذة (عربي)"
                      rows={2}
                      value={newUpdate.description_ar}
                      onChange={(e) =>
                        setNewUpdate({
                          ...newUpdate,
                          description_ar: e.target.value,
                        })
                      }
                      className="form-input"
                    />
                    <textarea
                      placeholder="Executed Works Description (English)"
                      rows={2}
                      value={newUpdate.description_en}
                      onChange={(e) =>
                        setNewUpdate({
                          ...newUpdate,
                          description_en: e.target.value,
                        })
                      }
                      className="form-input"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        saveEntity(
                          "update",
                          { ...newUpdate, project_id: "zomra-east" },
                          "تمت إضافة تحديث المشروع"
                        )
                      }
                      className="btn-gold text-xs !py-2.5"
                    >
                      <Plus className="w-4 h-4" /> نشر التحديث
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: MEDIA UPLOAD & GALLERY */}
            {tab === "media" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-5 p-6 rounded-2xl border border-gold/20 bg-navy/70 space-y-4">
                  <h2 className="text-lg font-bold text-white">
                    رفع صورة أو فيديو جديد (Task 11)
                  </h2>

                  <div>
                    <label className="block text-xs font-bold text-gold mb-1.5">
                      رفع مباشر من الجهاز (حتى 4MB — للصور أو الفيديو القصير)
                    </label>
                    <label className="flex items-center justify-center gap-2 p-4 rounded-xl border-2 border-dashed border-gold/35 hover:border-gold cursor-pointer text-xs font-bold text-gold">
                      <Upload className="w-4 h-4" />
                      <span>
                        {uploadingFile
                          ? "جاري الرفع..."
                          : "اختر صورة أو فيديو من جهازك"}
                      </span>
                      <input
                        type="file"
                        accept="image/*,video/*"
                        onChange={handleFileUpload}
                        className="hidden"
                      />
                    </label>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gold mb-1">
                      أو رابط الملف (URL)
                    </label>
                    <input
                      dir="ltr"
                      value={newMedia.media_url}
                      onChange={(e) =>
                        setNewMedia({ ...newMedia, media_url: e.target.value })
                      }
                      placeholder="https://... or /images/..."
                      className="form-input"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-gold mb-1">
                        التصنيف (المرحلة)
                      </label>
                      <select
                        value={newMedia.category}
                        onChange={(e) => {
                          const cat = MEDIA_CATEGORIES.find(
                            (c) => c.key === e.target.value
                          );
                          setNewMedia({
                            ...newMedia,
                            category: e.target.value as MediaCategory,
                            stage_order: cat?.order || 1,
                          });
                        }}
                        className="form-input bg-navy"
                      >
                        {MEDIA_CATEGORIES.map((c) => (
                          <option key={c.key} value={c.key}>
                            {c.label_ar} ({c.label_en})
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gold mb-1">
                        النوع
                      </label>
                      <select
                        value={newMedia.media_type}
                        onChange={(e) =>
                          setNewMedia({
                            ...newMedia,
                            media_type: e.target.value as "image" | "video",
                          })
                        }
                        className="form-input bg-navy"
                      >
                        <option value="image">صورة (Image)</option>
                        <option value="video">فيديو (Video)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gold mb-1">
                      ربط بخدمة (اختياري — يظهر في صفحة تفاصيل الخدمة)
                    </label>
                    <select
                      value={newMedia.service_slug}
                      onChange={(e) =>
                        setNewMedia({
                          ...newMedia,
                          service_slug: e.target.value,
                        })
                      }
                      className="form-input bg-navy"
                    >
                      <option value="">بدون ربط بخدمة</option>
                      {data.services.map((s) => (
                        <option key={s.slug} value={s.slug}>
                          {s.name_ar}
                        </option>
                      ))}
                    </select>
                  </div>

                  <input
                    placeholder="وصف الصورة/الفيديو (عربي)"
                    value={newMedia.caption_ar}
                    onChange={(e) =>
                      setNewMedia({ ...newMedia, caption_ar: e.target.value })
                    }
                    className="form-input"
                  />
                  <input
                    placeholder="Caption (English)"
                    value={newMedia.caption_en}
                    onChange={(e) =>
                      setNewMedia({ ...newMedia, caption_en: e.target.value })
                    }
                    className="form-input"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      saveEntity(
                        "media",
                        newMedia,
                        "تمت إضافة الوسائط لمعرض المشروع"
                      )
                    }
                    className="btn-gold w-full justify-center text-xs !py-3"
                  >
                    <Plus className="w-4 h-4" /> حفظ في المعرض
                  </button>
                </div>

                <div className="lg:col-span-7 space-y-3">
                  <h2 className="text-lg font-bold text-white">
                    محتوى المعرض الحالي ({data.media.length})
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {data.media.map((m) => (
                      <div
                        key={m.id}
                        className="p-3 rounded-xl border border-gold/15 bg-navy-mid/10 space-y-2"
                      >
                        <div className="relative aspect-[16/10] rounded-lg overflow-hidden bg-black">
                          {m.media_type === "video" ? (
                            <video
                              src={m.media_url}
                              controls
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                              src={m.media_url}
                              alt={m.caption_ar}
                              className="w-full h-full object-cover"
                            />
                          )}
                        </div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="text-[10px] font-bold text-gold block">
                              {m.category} • #{m.stage_order}
                            </span>
                            <p className="text-xs text-cream/85 line-clamp-2">
                              {m.caption_ar}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => deleteEntity("media", m.id)}
                            className="p-1.5 text-red-400 hover:bg-red-500/15 rounded-lg"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: SERVICES */}
            {tab === "services" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-5 p-6 rounded-2xl border border-gold/20 bg-navy/70 space-y-3">
                  <h2 className="text-lg font-bold text-white">
                    إضافة / تعديل خدمة
                  </h2>
                  <div className="grid grid-cols-3 gap-2">
                    <input
                      placeholder="الكود"
                      value={newService.code}
                      onChange={(e) =>
                        setNewService({ ...newService, code: e.target.value })
                      }
                      className="form-input"
                    />
                    <input
                      placeholder="slug (e.g. tiling-works)"
                      dir="ltr"
                      value={newService.slug}
                      onChange={(e) =>
                        setNewService({ ...newService, slug: e.target.value })
                      }
                      className="form-input col-span-2"
                    />
                  </div>
                  <input
                    placeholder="اسم الخدمة (عربي)"
                    value={newService.name_ar}
                    onChange={(e) =>
                      setNewService({ ...newService, name_ar: e.target.value })
                    }
                    className="form-input"
                  />
                  <input
                    placeholder="Service Name (English)"
                    value={newService.name_en}
                    onChange={(e) =>
                      setNewService({ ...newService, name_en: e.target.value })
                    }
                    className="form-input"
                  />
                  <textarea
                    placeholder="وصف مختصر (عربي)"
                    rows={2}
                    value={newService.short_desc_ar}
                    onChange={(e) =>
                      setNewService({
                        ...newService,
                        short_desc_ar: e.target.value,
                      })
                    }
                    className="form-input"
                  />
                  <textarea
                    placeholder="Short Description (English)"
                    rows={2}
                    value={newService.short_desc_en}
                    onChange={(e) =>
                      setNewService({
                        ...newService,
                        short_desc_en: e.target.value,
                      })
                    }
                    className="form-input"
                  />
                  <textarea
                    placeholder="بنود نطاق الأعمال عربي (بند في كل سطر)"
                    rows={3}
                    value={newService.scope_text_ar}
                    onChange={(e) =>
                      setNewService({
                        ...newService,
                        scope_text_ar: e.target.value,
                      })
                    }
                    className="form-input"
                  />
                  <textarea
                    placeholder="Scope Items English (one per line)"
                    rows={3}
                    value={newService.scope_text_en}
                    onChange={(e) =>
                      setNewService({
                        ...newService,
                        scope_text_en: e.target.value,
                      })
                    }
                    className="form-input"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      saveEntity(
                        "service",
                        {
                          ...newService,
                          full_desc_ar:
                            newService.full_desc_ar || newService.short_desc_ar,
                          full_desc_en:
                            newService.full_desc_en || newService.short_desc_en,
                          scope_items_ar: newService.scope_text_ar
                            .split("\n")
                            .map((x) => x.trim())
                            .filter(Boolean),
                          scope_items_en: newService.scope_text_en
                            .split("\n")
                            .map((x) => x.trim())
                            .filter(Boolean),
                          sort_order: data.services.length + 1,
                        },
                        "تم حفظ الخدمة بنجاح"
                      )
                    }
                    className="btn-gold w-full justify-center text-xs !py-3"
                  >
                    <Save className="w-4 h-4" /> حفظ الخدمة
                  </button>
                </div>

                <div className="lg:col-span-7 space-y-3">
                  <h2 className="text-lg font-bold text-white">
                    الخدمات الحالية ({data.services.length})
                  </h2>
                  {data.services.map((s) => (
                    <div
                      key={s.id}
                      className="p-4 rounded-xl border border-gold/15 bg-navy-mid/10 flex items-center justify-between gap-3"
                    >
                      <div>
                        <span className="text-xs font-bold text-gold">
                          {s.code} • /{s.slug}
                        </span>
                        <h3 className="text-sm font-bold text-white">
                          {s.name_ar} — {s.name_en}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => deleteEntity("service", s.id)}
                        className="p-1.5 text-red-400 hover:bg-red-500/15 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 5: PROJECTS */}
            {tab === "projects" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-5 p-6 rounded-2xl border border-gold/20 bg-navy/70 space-y-3">
                  <h2 className="text-lg font-bold text-white">
                    إضافة / تعديل مشروع
                  </h2>
                  <input
                    placeholder="slug (e.g. new-capital-tower)"
                    dir="ltr"
                    value={newProject.slug}
                    onChange={(e) =>
                      setNewProject({
                        ...newProject,
                        id: e.target.value,
                        slug: e.target.value,
                      })
                    }
                    className="form-input"
                  />
                  <input
                    placeholder="اسم المشروع (عربي)"
                    value={newProject.name_ar}
                    onChange={(e) =>
                      setNewProject({ ...newProject, name_ar: e.target.value })
                    }
                    className="form-input"
                  />
                  <input
                    placeholder="Project Name (English)"
                    value={newProject.name_en}
                    onChange={(e) =>
                      setNewProject({ ...newProject, name_en: e.target.value })
                    }
                    className="form-input"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      placeholder="الموقع (عربي)"
                      value={newProject.location_ar}
                      onChange={(e) =>
                        setNewProject({
                          ...newProject,
                          location_ar: e.target.value,
                        })
                      }
                      className="form-input"
                    />
                    <input
                      placeholder="Location (English)"
                      value={newProject.location_en}
                      onChange={(e) =>
                        setNewProject({
                          ...newProject,
                          location_en: e.target.value,
                        })
                      }
                      className="form-input"
                    />
                  </div>
                  <select
                    value={newProject.status}
                    onChange={(e) =>
                      setNewProject({
                        ...newProject,
                        status: e.target.value as ProjectStatus,
                      })
                    }
                    className="form-input bg-navy"
                  >
                    <option value="upcoming">Upcoming / قادم</option>
                    <option value="in_progress">
                      In Progress / جارٍ التنفيذ
                    </option>
                    <option value="completed">Completed / مكتمل</option>
                  </select>
                  <textarea
                    placeholder="وصف نطاق أعمال شركة العمران بالمشروع (عربي)"
                    rows={2}
                    value={newProject.scope_summary_ar}
                    onChange={(e) =>
                      setNewProject({
                        ...newProject,
                        scope_summary_ar: e.target.value,
                      })
                    }
                    className="form-input"
                  />
                  <textarea
                    placeholder="EL OMRAN Scope Description (English)"
                    rows={2}
                    value={newProject.scope_summary_en}
                    onChange={(e) =>
                      setNewProject({
                        ...newProject,
                        scope_summary_en: e.target.value,
                      })
                    }
                    className="form-input"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      saveEntity(
                        "project",
                        {
                          ...newProject,
                          sort_order: data.projects.length + 1,
                        },
                        "تم حفظ المشروع بنجاح"
                      )
                    }
                    className="btn-gold w-full justify-center text-xs !py-3"
                  >
                    <Save className="w-4 h-4" /> حفظ المشروع
                  </button>
                </div>

                <div className="lg:col-span-7 space-y-3">
                  <h2 className="text-lg font-bold text-white">
                    المشروعات الحالية ({data.projects.length})
                  </h2>
                  {data.projects.map((p) => (
                    <div
                      key={p.id}
                      className="p-4 rounded-xl border border-gold/15 bg-navy-mid/10 flex flex-wrap items-center justify-between gap-3"
                    >
                      <div>
                        <span className="text-xs font-bold text-gold">
                          {p.location_ar} • {p.status}
                        </span>
                        <h3 className="text-sm font-bold text-white">
                          {p.name_ar} — {p.name_en}
                        </h3>
                      </div>
                      <div className="flex items-center gap-2">
                        <select
                          value={p.status}
                          onChange={(e) =>
                            saveEntity(
                              "project",
                              {
                                ...p,
                                status: e.target.value as ProjectStatus,
                              },
                              "تم تحديث حالة المشروع"
                            )
                          }
                          className="form-input !py-1.5 !px-3 text-xs w-auto bg-navy"
                        >
                          <option value="upcoming">Upcoming</option>
                          <option value="in_progress">In Progress</option>
                          <option value="completed">Completed</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => deleteEntity("project", p.id)}
                          className="p-1.5 text-red-400 hover:bg-red-500/15 rounded-lg"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 6: COMPANY SETTINGS */}
            {tab === "settings" && (
              <div className="max-w-3xl p-6 sm:p-8 rounded-2xl border border-gold/20 bg-navy/70 space-y-4">
                <h2 className="text-lg font-bold text-white">
                  تعديل بيانات الشركة والتواصل (Task 15)
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-gold mb-1">
                      اسم الشركة (عربي)
                    </label>
                    <input
                      value={data.settings.company_name_ar}
                      onChange={(e) =>
                        setData({
                          ...data,
                          settings: {
                            ...data.settings,
                            company_name_ar: e.target.value,
                          },
                        })
                      }
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gold mb-1">
                      Company Name (English)
                    </label>
                    <input
                      value={data.settings.company_name_en}
                      onChange={(e) =>
                        setData({
                          ...data,
                          settings: {
                            ...data.settings,
                            company_name_en: e.target.value,
                          },
                        })
                      }
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gold mb-1">
                      رقم الهاتف
                    </label>
                    <input
                      dir="ltr"
                      value={data.settings.phone_formatted}
                      onChange={(e) =>
                        setData({
                          ...data,
                          settings: {
                            ...data.settings,
                            phone_formatted: e.target.value,
                            phone: e.target.value,
                          },
                        })
                      }
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gold mb-1">
                      رقم واتساب (بدون +)
                    </label>
                    <input
                      dir="ltr"
                      value={data.settings.whatsapp}
                      onChange={(e) =>
                        setData({
                          ...data,
                          settings: {
                            ...data.settings,
                            whatsapp: e.target.value,
                          },
                        })
                      }
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gold mb-1">
                      البريد الإلكتروني
                    </label>
                    <input
                      dir="ltr"
                      value={data.settings.email}
                      onChange={(e) =>
                        setData({
                          ...data,
                          settings: { ...data.settings, email: e.target.value },
                        })
                      }
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gold mb-1">
                      رابط صفحة Facebook
                    </label>
                    <input
                      dir="ltr"
                      value={data.settings.facebook_url}
                      onChange={(e) =>
                        setData({
                          ...data,
                          settings: {
                            ...data.settings,
                            facebook_url: e.target.value,
                          },
                        })
                      }
                      className="form-input"
                    />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    saveEntity(
                      "settings",
                      data.settings,
                      "تم حفظ بيانات الشركة بنجاح"
                    )
                  }
                  className="btn-gold text-xs !py-3"
                >
                  <CheckCircle2 className="w-4 h-4" /> حفظ التغييرات
                </button>
              </div>
            )}

            {/* TAB 7: SOCIAL & REELS STUDIO */}
            {tab === "social" && (
              <SocialStudio media={data.media} settings={data.settings} />
            )}
          </>
        )}
      </div>
    </div>
  );
}
