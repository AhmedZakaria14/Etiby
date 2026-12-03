import { NextRequest, NextResponse } from 'next/server';
import { SITE_CONFIG } from '@/lib/data/site';

interface QuotePayload {
  name?: string;
  phone?: string;
  city?: string;
  serviceType?: string;
  eventDate?: string;
  guestCount?: string;
  details?: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as QuotePayload;

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const rawPhone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const normalizedPhone = rawPhone.replace(/[\s-]/g, '');
    const city = typeof body.city === 'string' ? body.city.trim() : 'الرياض';
    const serviceType =
      typeof body.serviceType === 'string'
        ? body.serviceType.trim()
        : 'تنظيم الحفلات والمناسبات';
    const eventDate =
      typeof body.eventDate === 'string' ? body.eventDate.trim() : '';
    const guestCount =
      typeof body.guestCount === 'string' ? body.guestCount.trim() : '';
    const details = typeof body.details === 'string' ? body.details.trim() : '';

    if (name.length < 2 || name.length > 120) {
      return NextResponse.json(
        { ok: false, error: 'يرجى إدخال الاسم أو اسم الجهة بشكل صحيح.' },
        { status: 400 }
      );
    }

    if (!/^(?:\+?966|0)?5\d{8}$/.test(normalizedPhone)) {
      return NextResponse.json(
        {
          ok: false,
          error: 'يرجى إدخال رقم جوال سعودي صحيح يبدأ بـ 05.',
        },
        { status: 400 }
      );
    }

    const referenceId = `OTB-${Date.now().toString().slice(-6)}`;

    const summaryLines = [
      `طلب عرض سعر جديد (${referenceId})`,
      `الاسم/الجهة: ${name}`,
      `الجوال: ${rawPhone}`,
      `الخدمة: ${serviceType}`,
      `المدينة: ${city}`,
      eventDate ? `التاريخ المتوقع: ${eventDate}` : null,
      guestCount ? `العدد التقديري: ${guestCount}` : null,
      details ? `التفاصيل: ${details}` : null,
    ].filter(Boolean);

    const whatsappUrl = `${SITE_CONFIG.whatsappHref}?text=${encodeURIComponent(
      summaryLines.join('\n')
    )}`;

    return NextResponse.json({
      ok: true,
      referenceId,
      whatsappUrl,
      message:
        'شكراً لتواصلكم مع شركة العتيبي للحفلات والمناسبات والافتتاحات. تم تسجيل بيانات طلبكم ويمكنكم إرسال نسخة فورية عبر واتساب أو انتظار اتصال فريق التنسيق.',
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'تعذر معالجة الطلب، يرجى التحقق من البيانات المدخلة.' },
      { status: 400 }
    );
  }
}
