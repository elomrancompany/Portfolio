import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-navy flex flex-col items-center justify-center p-6 text-center">
      <span className="text-gold text-sm font-bold tracking-widest mb-2">
        404
      </span>
      <h1 className="text-3xl sm:text-4xl font-black text-white mb-3">
        الصفحة غير موجودة | Page Not Found
      </h1>
      <p className="text-sm text-cream/70 mb-8 max-w-md">
        عذراً، الرابط المطلوب غير متاح أو تم نقله. يمكنك العودة إلى الصفحة
        الرئيسية لشركة العمران للمقاولات العامة.
      </p>
      <div className="flex gap-4">
        <Link href="/" className="btn-gold text-sm">
          الرئيسية (AR)
        </Link>
        <Link href="/en" className="btn-outline text-sm">
          Home (EN)
        </Link>
      </div>
    </div>
  );
}
