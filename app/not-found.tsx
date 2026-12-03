import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center bg-[#F6F7FB] px-4 py-20 text-center">
      <div className="max-w-lg rounded-3xl border border-slate-200 bg-white p-10 shadow-sm">
        <p className="text-sm font-extrabold text-[#6D28D9] tabular-nums">404</p>
        <h1 className="mt-3 text-2xl font-extrabold text-[#0F1021] sm:text-3xl">
          الصفحة المطلوبة غير متوفرة
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          قد يكون الرابط تغير أو تمت إزالته. يمكنك العودة إلى الصفحة الرئيسية أو
          تصفح خدماتنا.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-l from-[#6D28D9] to-[#4F46E5] px-6 py-2.5 text-sm font-bold text-white hover:opacity-95"
          >
            <ArrowRight className="h-4 w-4" />
            <span>العودة للرئيسية</span>
          </Link>
          <Link
            href="/services"
            className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-200 px-6 py-2.5 text-sm font-bold text-[#0F1021] hover:border-[#6D28D9] hover:text-[#6D28D9]"
          >
            استعراض الخدمات
          </Link>
        </div>
      </div>
    </section>
  );
}
