'use client';

import { useState, type FormEvent } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { SERVICES } from '@/lib/data/services';
import { getWhatsAppUrl } from '@/lib/data/site';
import { cn } from '@/lib/utils';

interface QuoteFormProps {
  defaultService?: string;
  variant?: 'light' | 'dark';
}

interface QuoteResponse {
  ok: boolean;
  referenceId?: string;
  whatsappUrl?: string;
  message?: string;
  error?: string;
}

export default function QuoteForm({
  defaultService = 'تنظيم الحفلات والمناسبات',
  variant = 'light',
}: QuoteFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('الرياض');
  const [serviceType, setServiceType] = useState(defaultService);
  const [eventDate, setEventDate] = useState('');
  const [guestCount, setGuestCount] = useState('');
  const [details, setDetails] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [result, setResult] = useState<QuoteResponse | null>(null);

  const isDark = variant === 'dark';

  const inputClass = cn(
    'w-full min-h-[46px] rounded-xl border px-4 py-2.5 text-sm transition-colors focus:outline-none',
    isDark
      ? 'border-white/15 bg-[#0F1021]/80 text-white placeholder:text-slate-400 focus:border-[#A78BFA]'
      : 'border-slate-200 bg-[#F6F7FB] text-[#0F1021] placeholder:text-slate-400 focus:border-[#6D28D9] focus:bg-white'
  );

  const labelClass = cn(
    'mb-1.5 block text-xs font-semibold',
    isDark ? 'text-slate-200' : 'text-slate-700'
  );

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg('');

    const cleanName = name.trim();
    const cleanPhone = phone.trim();

    if (cleanName.length < 2) {
      setErrorMsg('يرجى إدخال الاسم أو اسم الجهة بشكل صحيح.');
      return;
    }

    if (!/^(?:\+?966|0)?5\d{8}$/.test(cleanPhone.replace(/[\s-]/g, ''))) {
      setErrorMsg('يرجى إدخال رقم جوال سعودي صحيح (مثال: 0557399443).');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          phone: cleanPhone,
          city,
          serviceType,
          eventDate,
          guestCount,
          details: details.trim(),
        }),
      });

      const data = (await response.json()) as QuoteResponse;
      if (!response.ok || !data.ok) {
        setErrorMsg(
          data.error || 'تعذر إرسال الطلب حالياً. يرجى المحاولة أو التواصل عبر واتساب.'
        );
        return;
      }

      setResult(data);
      if (data.whatsappUrl && typeof document !== 'undefined') {
        const link = document.createElement('a');
        link.href = data.whatsappUrl;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    } catch {
      setErrorMsg('حدث خطأ في الاتصال. يمكنك التواصل معنا مباشرة على 0557399443.');
    } finally {
      setSubmitting(false);
    }
  }

  function handleReset() {
    setResult(null);
    setName('');
    setPhone('');
    setEventDate('');
    setGuestCount('');
    setDetails('');
    setErrorMsg('');
  }

  if (result?.ok) {
    return (
      <div
        className={cn(
          'rounded-2xl border p-6 sm:p-8',
          isDark
            ? 'border-[#10B981]/40 bg-[#0F1021] text-white'
            : 'border-[#10B981]/30 bg-[#ECFDF5]/60 text-[#0F1021]'
        )}
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#10B981]" />
          <div>
            <h3 className="text-lg font-extrabold">تم استلام طلب عرض السعر بنجاح</h3>
            <p
              className={cn(
                'mt-2 text-sm leading-relaxed',
                isDark ? 'text-slate-300' : 'text-slate-600'
              )}
            >
              {result.message}
            </p>
            {result.referenceId && (
              <p className="mt-3 text-xs font-bold text-[#10B981]">
                رقم المرجع:{' '}
                <span className="tabular-nums" dir="ltr">
                  {result.referenceId}
                </span>
              </p>
            )}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          {result.whatsappUrl && (
            <a
              href={result.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#25D366] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#1EBE5D]"
            >
              <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
              <span>فتح المحادثة في واتساب الآن</span>
            </a>
          )}
          <button
            type="button"
            onClick={handleReset}
            className={cn(
              'inline-flex min-h-[44px] items-center rounded-xl border px-5 py-2.5 text-sm font-semibold transition-colors',
              isDark
                ? 'border-white/20 text-white hover:border-[#A78BFA]'
                : 'border-slate-300 bg-white text-[#0F1021] hover:border-[#6D28D9]'
            )}
          >
            إرسال طلب آخر
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {errorMsg && (
        <div
          role="alert"
          className={cn(
            'flex items-start gap-2.5 rounded-xl border p-3.5 text-sm',
            isDark
              ? 'border-[#FB7185]/40 bg-[#E11D48]/15 text-[#FECDD3]'
              : 'border-[#E11D48]/30 bg-[#FFF1F2] text-[#BE123C]'
          )}
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="quote-name" className={labelClass}>
            الاسم الكامل أو اسم الجهة <span className="text-[#E11D48]">*</span>
          </label>
          <input
            id="quote-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="مثال: شركة المدار التجارية"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="quote-phone" className={labelClass}>
            رقم الجوال <span className="text-[#E11D48]">*</span>
          </label>
          <input
            id="quote-phone"
            type="tel"
            required
            dir="ltr"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="0557399443"
            className={cn(inputClass, 'text-right tabular-nums')}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="quote-service" className={labelClass}>
            الخدمة المطلوبة
          </label>
          <select
            id="quote-service"
            value={serviceType}
            onChange={(e) => setServiceType(e.target.value)}
            className={inputClass}
          >
            {SERVICES.map((s) => (
              <option key={s.slug} value={s.title} className="text-[#0F1021]">
                {s.title}
              </option>
            ))}
            <option
              value="تجهيز متكامل (أكثر من خدمة)"
              className="text-[#0F1021]"
            >
              تجهيز متكامل (أكثر من خدمة)
            </option>
          </select>
        </div>

        <div>
          <label htmlFor="quote-city" className={labelClass}>
            المدينة
          </label>
          <select
            id="quote-city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className={inputClass}
          >
            <option value="الرياض" className="text-[#0F1021]">
              الرياض
            </option>
            <option value="جدة" className="text-[#0F1021]">
              جدة
            </option>
            <option value="الدمام والخبر" className="text-[#0F1021]">
              الدمام والخبر
            </option>
            <option value="مكة المكرمة" className="text-[#0F1021]">
              مكة المكرمة
            </option>
            <option value="المدينة المنورة" className="text-[#0F1021]">
              المدينة المنورة
            </option>
            <option value="أخرى داخل المملكة" className="text-[#0F1021]">
              أخرى داخل المملكة
            </option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="quote-date" className={labelClass}>
            التاريخ المتوقع للفعالية
          </label>
          <input
            id="quote-date"
            type="date"
            value={eventDate}
            onChange={(e) => setEventDate(e.target.value)}
            className={cn(inputClass, 'tabular-nums')}
          />
        </div>

        <div>
          <label htmlFor="quote-guests" className={labelClass}>
            العدد التقديري للحضور
          </label>
          <select
            id="quote-guests"
            value={guestCount}
            onChange={(e) => setGuestCount(e.target.value)}
            className={inputClass}
          >
            <option value="" className="text-[#0F1021]">
              اختر النطاق التقريبي
            </option>
            <option value="أقل من 50 ضيف" className="text-[#0F1021]">
              أقل من 50 ضيف
            </option>
            <option value="50 إلى 150 ضيف" className="text-[#0F1021]">
              50 إلى 150 ضيف
            </option>
            <option value="150 إلى 400 ضيف" className="text-[#0F1021]">
              150 إلى 400 ضيف
            </option>
            <option value="أكثر من 400 ضيف" className="text-[#0F1021]">
              أكثر من 400 ضيف
            </option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="quote-details" className={labelClass}>
          تفاصيل الموقع والاحتياجات الإضافية
        </label>
        <textarea
          id="quote-details"
          rows={3}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="اذكر نوع الموقع (قاعة، فندق، محل تجاري، ساحة خارجية) وأي متطلبات خاصة..."
          className={cn(inputClass, 'min-h-[96px] resize-y')}
        />
      </div>

      <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#25D366] px-7 py-3 text-sm font-bold text-white shadow-md transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#1EBE5D] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
          <span>
            {submitting ? 'جاري تجهيز الرسالة...' : 'إرسال طلب عرض السعر عبر واتساب'}
          </span>
        </button>

        <a
          href={getWhatsAppUrl(`السلام عليكم، أرغب في طلب عرض سعر لخدمة: ${serviceType}`)}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            'inline-flex min-h-[44px] items-center justify-center gap-2 text-xs font-bold underline-offset-4 hover:underline',
            isDark ? 'text-[#25D366]' : 'text-[#059669]'
          )}
        >
          <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
          <span>أو محادثة فورية مباشرة على واتساب</span>
        </a>
      </div>
    </form>
  );
}
