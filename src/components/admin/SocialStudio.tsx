"use client";

import React, { useEffect, useRef, useState } from "react";
import { Copy, Download, Film, Image as ImageIcon, Check } from "lucide-react";
import {
  MEDIA_CATEGORIES,
  type ProjectMediaItem,
  type SiteSettings,
} from "@/lib/types";

interface SocialStudioProps {
  media: ProjectMediaItem[];
  settings: SiteSettings;
}

const PROGRESS_STAGES = MEDIA_CATEGORIES.filter(
  (c) => c.key !== "site_preparation"
); // The 7 construction progress post templates from Task 20

const REEL_TEMPLATES = [
  {
    id: "site-overview",
    title: "لقطات الموقع (Site Establishing Reel)",
    duration: "25–35 ثانية",
    shots: [
      "0–4s: غلاف الريل الموحد بشعار EL OMRAN واسم المشروع Zomra East",
      "4–12s: لقطة واسعة (Wide Shot) للموقع والمعدات والحركة الميدانية",
      "12–22s: لقطات قريبة لتنفيذ البند الهندسي (حفر / حدادة / شدات / صب)",
      "22–30s: شاشة ختامية بشعار الشركة وبيانات التواصل",
    ],
  },
  {
    id: "stage-progress",
    title: "تقدم مراحل التنفيذ (Execution Stages)",
    duration: "30–45 ثانية",
    shots: [
      "0–3s: عنوان المرحلة + تاريخ التوثيق على غلاف EL OMRAN",
      "3–15s: تسلسل سريع لمراحل العمل داخل الموقع",
      "15–30s: إظهار إشراف المهندسين ومراجعة اللوحات والجودة",
      "30–40s: ملخص ما تم إنجازه + دعوة للتواصل",
    ],
  },
  {
    id: "work-details",
    title: "تفاصيل الأعمال الهندسية (Craftsmanship & QA)",
    duration: "20–30 ثانية",
    shots: [
      "0–4s: غلاف المرحلة بتصميم الشركة",
      "4–16s: لقطات تفصيلية لدقة التربيط / الشدات / المحارة / العزل",
      "16–25s: نهاية سريعة بشعار EL OMRAN ورقم الهاتف",
    ],
  },
  {
    id: "before-after",
    title: "قبل وبعد التنفيذ (Before & After — عند توافرها)",
    duration: "20–35 ثانية",
    shots: [
      "0–5s: لقطة الموقع قبل بدء البند (Before)",
      "5–18s: مونتاج سريع أثناء التنفيذ الفعلي",
      "18–30s: النتيجة المعتمدة بعد التنفيذ (After) + شعار EL OMRAN",
    ],
  },
];

export default function SocialStudio({ media, settings }: SocialStudioProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [format, setFormat] = useState<"post" | "reel">("post");
  const [selectedStage, setSelectedStage] = useState(PROGRESS_STAGES[0].key);
  const [projectName, setProjectName] = useState("Zomra East — New Cairo");
  const [docDate, setDocDate] = useState(
    new Date().toISOString().slice(0, 10)
  );
  const [description, setDescription] = useState(
    "توثيق ميداني لتقدم الأعمال وفق المواصفات الهندسية المعتمدة."
  );
  const [selectedImage, setSelectedImage] = useState<string>(
    media.find((m) => m.media_type === "image")?.media_url ||
      "/images/projects/construction-site.jpg"
  );
  const [copiedCaption, setCopiedCaption] = useState(false);

  const stageObj =
    PROGRESS_STAGES.find((s) => s.key === selectedStage) || PROGRESS_STAGES[0];

  const width = 1080;
  const height = format === "post" ? 1080 : 1920;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const render = (bgImg?: HTMLImageElement) => {
      ctx.clearRect(0, 0, width, height);

      // Navy fallback background
      ctx.fillStyle = "#0D1B2A";
      ctx.fillRect(0, 0, width, height);

      // Draw site image cover-fit
      if (bgImg) {
        const scale = Math.max(width / bgImg.width, height / bgImg.height);
        const w = bgImg.width * scale;
        const h = bgImg.height * scale;
        ctx.drawImage(bgImg, (width - w) / 2, (height - h) / 2, w, h);
      }

      // Brand Navy gradient overlay
      const grad = ctx.createLinearGradient(0, 0, 0, height);
      grad.addColorStop(0, "rgba(13, 27, 42, 0.85)");
      grad.addColorStop(0.45, "rgba(13, 27, 42, 0.25)");
      grad.addColorStop(1, "rgba(13, 27, 42, 0.96)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Outer Gold frame
      ctx.strokeStyle = "rgba(196, 154, 90, 0.65)";
      ctx.lineWidth = 4;
      ctx.strokeRect(32, 32, width - 64, height - 64);

      // Draw full uncropped EL OMRAN 3-pillar geometric logo mark (top-left)
      const lx = 72;
      const ly = 68;
      ctx.save();
      ctx.translate(lx, ly);
      ctx.scale(0.95, 0.95);
      // Left tall column
      ctx.beginPath();
      ctx.moveTo(25, 75);
      ctx.lineTo(25, 25);
      ctx.lineTo(40, 15);
      ctx.lineTo(40, 65);
      ctx.closePath();
      ctx.fillStyle = "#0D1B2A";
      ctx.fill();
      ctx.strokeStyle = "#C49A5A";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Middle column
      ctx.beginPath();
      ctx.moveTo(45, 80);
      ctx.lineTo(45, 35);
      ctx.lineTo(60, 25);
      ctx.lineTo(60, 70);
      ctx.closePath();
      ctx.fillStyle = "#0D1B2A";
      ctx.fill();
      ctx.stroke();

      // Right gold column
      ctx.beginPath();
      ctx.moveTo(65, 85);
      ctx.lineTo(65, 45);
      ctx.lineTo(80, 35);
      ctx.lineTo(80, 75);
      ctx.closePath();
      ctx.fillStyle = "#C49A5A";
      ctx.fill();

      // Base line
      ctx.beginPath();
      ctx.moveTo(20, 78);
      ctx.lineTo(80, 88);
      ctx.strokeStyle = "#C49A5A";
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.restore();

      // Company header text next to logo
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "bold 36px Tahoma, sans-serif";
      ctx.textAlign = "left";
      ctx.fillText("EL OMRAN", 180, 112);

      ctx.fillStyle = "#C49A5A";
      ctx.font = "bold 18px Tahoma, sans-serif";
      ctx.fillText("GENERAL CONTRACTING", 180, 140);

      // Date badge (top-right)
      ctx.fillStyle = "rgba(196, 154, 90, 0.18)";
      ctx.fillRect(width - 280, 80, 210, 46);
      ctx.strokeStyle = "#C49A5A";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(width - 280, 80, 210, 46);
      ctx.fillStyle = "#E6E8EC";
      ctx.font = "bold 20px Tahoma, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(docDate, width - 175, 110);

      // Bottom Content Area
      const baseY = height - 290;

      // Stage Pill
      ctx.fillStyle = "#C49A5A";
      ctx.fillRect(72, baseY - 68, 440, 44);
      ctx.fillStyle = "#0D1B2A";
      ctx.font = "bold 20px Tahoma, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(stageObj.post_title_en.toUpperCase(), 292, baseY - 39);

      // Project Name
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "bold 46px Tahoma, sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(projectName, 72, baseY + 26);

      // Arabic Stage Title + Description (right-aligned)
      ctx.fillStyle = "#D4B07A";
      ctx.font = "bold 32px Tahoma, sans-serif";
      ctx.textAlign = "right";
      ctx.fillText(stageObj.post_title_ar, width - 72, baseY + 86);

      ctx.fillStyle = "#E6E8EC";
      ctx.font = "24px Tahoma, sans-serif";
      ctx.fillText(description.slice(0, 75), width - 72, baseY + 132);

      // Footer Contact Strip
      ctx.strokeStyle = "rgba(196, 154, 90, 0.35)";
      ctx.beginPath();
      ctx.moveTo(72, height - 115);
      ctx.lineTo(width - 72, height - 115);
      ctx.stroke();

      ctx.fillStyle = "#C49A5A";
      ctx.font = "bold 22px Tahoma, sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(
        `${settings.website}  |  ${settings.phone_formatted}`,
        72,
        height - 72
      );

      ctx.textAlign = "right";
      ctx.fillStyle = "#E6E8EC";
      ctx.fillText(settings.company_name_ar, width - 72, height - 72);
    };

    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => render(img);
    img.onerror = () => render();
    img.src = selectedImage;
  }, [
    selectedImage,
    selectedStage,
    projectName,
    docDate,
    description,
    format,
    height,
    stageObj,
    settings,
  ]);

  const downloadCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = `elomran-${selectedStage}-${format}-${docDate}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  const facebookCaption = `🏗️ ${stageObj.post_title_ar} | ${stageObj.post_title_en}
📍 المشروع: ${projectName}
🏢 المقاول المنفذ: ${settings.company_name_ar} (${settings.company_name_en})
📅 التاريخ: ${docDate}

${description}

للاستفسارات وطلبات عروض الأسعار:
📞 ${settings.phone_formatted}
🌐 ${settings.website}
#العمران_للمقاولات #EL_OMRAN #ZomraEast #مقاولات_عامة`;

  const copyCaption = async () => {
    await navigator.clipboard.writeText(facebookCaption);
    setCopiedCaption(true);
    setTimeout(() => setCopiedCaption(false), 2000);
  };

  const imageMedia = media.filter((m) => m.media_type === "image");

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="p-6 rounded-2xl border border-gold/25 bg-navy-mid/10">
        <h2 className="text-xl font-black text-white mb-2">
          استوديو السوشيال ميديا وتوحيد الهوية (Tasks 19–22)
        </h2>
        <p className="text-xs sm:text-sm text-cream/75">
          توليد قوالب منشورات مراحل التنفيذ الـ 7 (Facebook / Instagram) وأغلفة
          الريلز (9:16) بالهوية الرسمية كاملة بدون قص الشعار.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Controls */}
        <div className="lg:col-span-6 space-y-5 p-6 rounded-2xl border border-gold/15 bg-navy/80">
          <div>
            <label className="block text-xs font-bold text-gold mb-2">
              نوع التصميم (Format)
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setFormat("post")}
                className={`flex items-center justify-center gap-2 py-2.5 rounded-xl border text-xs font-bold ${
                  format === "post"
                    ? "bg-gold text-navy border-gold"
                    : "border-gold/20 text-cream/80"
                }`}
              >
                <ImageIcon className="w-4 h-4" />
                <span>بوست مربع (1080×1080)</span>
              </button>
              <button
                type="button"
                onClick={() => setFormat("reel")}
                className={`flex items-center justify-center gap-2 py-2.5 rounded-xl border text-xs font-bold ${
                  format === "reel"
                    ? "bg-gold text-navy border-gold"
                    : "border-gold/20 text-cream/80"
                }`}
              >
                <Film className="w-4 h-4" />
                <span>غلاف Reel (1080×1920)</span>
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gold mb-1.5">
              قالب المرحلة (7 مراحل معتمدة — Task 20)
            </label>
            <select
              value={selectedStage}
              onChange={(e) =>
                setSelectedStage(e.target.value as typeof selectedStage)
              }
              className="form-input bg-navy"
            >
              {PROGRESS_STAGES.map((st) => (
                <option key={st.key} value={st.key}>
                  {st.post_title_en} — {st.post_title_ar}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gold mb-1.5">
                اسم المشروع
              </label>
              <input
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                className="form-input"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gold mb-1.5">
                تاريخ التوثيق
              </label>
              <input
                type="date"
                value={docDate}
                onChange={(e) => setDocDate(e.target.value)}
                className="form-input"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gold mb-1.5">
              وصف المرحلة
            </label>
            <input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="form-input"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gold mb-2">
              اختر صورة من مكتبة الموقع (Task 19)
            </label>
            <div className="grid grid-cols-4 gap-2 max-h-40 overflow-y-auto">
              {[
                "/images/projects/structural-crane-frame.jpg",
                "/images/projects/deep-foundation-rebar.jpg",
                "/images/projects/night-dual-pumps.jpg",
                "/images/projects/night-slab-pump.jpg",
                "/images/projects/footing-formwork.jpg",
                "/images/projects/construction-site.jpg",
                "/images/projects/concrete-night.png",
                "/images/projects/pipe-crane.jpg",
                ...imageMedia.map((m) => m.media_url),
              ]
                .filter((v, i, a) => a.indexOf(v) === i)
                .map((url) => (
                  <button
                    key={url}
                    type="button"
                    onClick={() => setSelectedImage(url)}
                    className={`relative aspect-square rounded-lg overflow-hidden border-2 ${
                      selectedImage === url
                        ? "border-gold"
                        : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={url}
                      alt="Site"
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
            </div>
          </div>

          {/* Caption Box */}
          <div className="p-4 rounded-xl bg-navy-mid/15 border border-gold/15 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-gold">
                نص منشور Facebook الجاهز
              </span>
              <button
                type="button"
                onClick={copyCaption}
                className="inline-flex items-center gap-1 text-xs text-gold hover:underline"
              >
                {copiedCaption ? (
                  <>
                    <Check className="w-3.5 h-3.5" /> تم النسخ
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" /> نسخ النص
                  </>
                )}
              </button>
            </div>
            <pre className="text-[11px] text-cream/80 whitespace-pre-wrap font-sans leading-relaxed">
              {facebookCaption}
            </pre>
          </div>
        </div>

        {/* Live Canvas Preview */}
        <div className="lg:col-span-6 flex flex-col items-center gap-4">
          <div className="w-full max-w-[460px] rounded-2xl overflow-hidden border border-gold/30 shadow-2xl bg-black">
            <canvas
              ref={canvasRef}
              width={width}
              height={height}
              className="w-full h-auto block"
            />
          </div>
          <button
            type="button"
            onClick={downloadCanvas}
            className="btn-gold text-sm"
          >
            <Download className="w-4 h-4" />
            <span>تحميل التصميم جاهز للنشر (PNG)</span>
          </button>
        </div>
      </div>

      {/* Task 21 — Reels & Video Storyboard Templates */}
      <div className="p-6 rounded-2xl border border-gold/20 bg-navy-mid/10">
        <h3 className="text-lg font-bold text-white mb-4">
          قوالب سيناريو الفيديوهات والريلز (20–45 ثانية — Task 21)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {REEL_TEMPLATES.map((tpl) => (
            <div
              key={tpl.id}
              className="p-5 rounded-xl bg-navy/80 border border-gold/15 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-sm font-bold text-gold">{tpl.title}</h4>
                <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-gold/15 text-gold">
                  {tpl.duration}
                </span>
              </div>
              <ul className="space-y-1.5 text-xs text-cream/80 list-disc list-inside">
                {tpl.shots.map((shot, idx) => (
                  <li key={idx}>{shot}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
