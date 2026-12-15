import { PaymentMethods } from './PaymentMethods';
import type { ReactNode } from 'react';
import { AR_CATEGORIES, AR_EXPERIENCE_GUIDE, AR_HOTELS, AR_HOTEL_GUIDE, AR_SAUDI, type ArEntry } from '../data/uaeArabic';
import type { GuideSection, UaeDetail } from '../data/uaeDetails';
import { attractionBySlug, attractionsIn } from '../data/uaeAttractions';
import { UAE_CATEGORIES, UAE_EMIRATES, UAE_HOTELS } from '../data/uaeExperiences';
import { COMPANY } from '../data/siteConfig';
import type { BreadcrumbItem } from '../lib/seo';
import { BookingContactButton } from './BookingContactButton';

const BUTTON = 'inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 rounded-full bg-[#C31A20] hover:bg-[#A3151A] text-white text-sm font-semibold';
const MORE = 'inline-flex items-center justify-center min-h-[44px] px-5 rounded-full border border-[#D9DCE3] hover:border-[#C31A20] text-sm font-semibold text-[#111318]';
const GRID = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6';
const WRAP = 'py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6';
const TEXT = 'text-[17px] text-[#2F3440] leading-[2]';

function ArLayout({ english, children }: { english: string; children: ReactNode }) {
  const links = [
    { href: '/ar/luxury-hotels-uae/', label: 'الفنادق الفاخرة' },
    { href: '/ar/uae-experiences/', label: 'الجولات والأنشطة' },
    { href: '/ar/saudi-travellers-dubai/', label: 'للزوار من السعودية' },
  ];
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111318]" dir="rtl" style={{ fontFamily: "'Segoe UI', Tahoma, 'Noto Naskh Arabic', Arial, sans-serif" }}>
      <header className="border-b border-[#ECEEF2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          <a href="/" aria-label="طويق للسفر والسياحة">
            <img src={COMPANY.logos.colour} alt="طويق للسفر والسياحة" width={COMPANY.logos.width} height={COMPANY.logos.height} className="block h-8 w-auto" />
          </a>
          <nav aria-label="التنقل الرئيسي" className="order-3 w-full sm:order-2 sm:w-auto flex flex-wrap gap-x-5 text-sm font-semibold text-[#4B5160]">
            {links.map((l) => <a key={l.href} href={l.href} className="py-2 hover:text-[#C31A20]">{l.label}</a>)}
            <a href={english} lang="en" hrefLang="en" className="py-2 hover:text-[#C31A20]">English</a>
          </nav>
          <a href={`https://wa.me/${COMPANY.contact.whatsappDigits}?text=${encodeURIComponent('السلام عليكم، أود التخطيط لرحلة إلى دبي.')}`} target="_blank" rel="noopener noreferrer" className="order-2 sm:order-3 inline-flex items-center h-10 px-4 rounded-full bg-[#118444] text-white text-sm font-semibold">احجز الآن</a>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="bg-[#0E0F12] text-white/85 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8"><PaymentMethods lang="ar" dark /></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-3 text-sm">
          <p>طويق للسفر والسياحة، شركة من مجموعة الباسل، دبي.</p>
          <p dir="ltr" className="text-right">{COMPANY.address.full}</p>
          <p className="flex flex-wrap gap-x-5">
            <a href="/about/" className="underline">من نحن (English)</a>
            <a href="/licence/" className="underline">الرخصة التجارية</a>
            <a href="/photo-credits/" className="underline">حقوق الصور</a>
            <a href="/privacy/" className="underline">الخصوصية</a>
          </p>
        </div>
      </footer>
    </div>
  );
}

function Hero({ breadcrumbs, title, lead, image, imageAlt }: { breadcrumbs: BreadcrumbItem[]; title: string; lead: string; image: string; imageAlt: string }) {
  return (
    <section className="relative bg-[#0A1020] text-white overflow-hidden">
      <img src={image} alt={imageAlt} width={960} height={640} loading="eager" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A1020]/90 via-[#0A1020]/45 to-[#0A1020]/30" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-8 sm:pt-28 sm:pb-12">
        <nav aria-label="مسار الصفحة" className="text-xs text-white/85">
          {breadcrumbs.map((b, i) => (
            <span key={b.url}>
              {i > 0 && ' / '}
              <a href={b.url} className="hover:underline">{b.name}</a>
            </span>
          ))}
        </nav>
        <h1 className="mt-3 text-3xl sm:text-5xl font-semibold leading-snug text-white">{title}</h1>
        <p className="mt-2 max-w-2xl text-base text-white">{lead}</p>
      </div>
    </section>
  );
}

const Sections = ({ sections }: { sections: GuideSection[] }) => (
  <div className="max-w-3xl pt-8 space-y-6">
    {sections.map((s) => (
      <section key={s.heading} className="space-y-3">
        <h2 className="text-2xl font-semibold text-[#111318]">{s.heading}</h2>
        {s.paragraphs.map((p) => <p key={p} className={TEXT}>{p}</p>)}
      </section>
    ))}
  </div>
);

const Questions = ({ faqs }: { faqs: { question: string; answer: string }[] }) => (
  <section className="max-w-3xl space-y-4">
    <h2 className="text-xl font-semibold text-[#111318]">أسئلة شائعة</h2>
    {faqs.map((f) => (
      <div key={f.question}>
        <h3 className="font-semibold text-[#111318]">{f.question}</h3>
        <p className="text-[#4B5160] leading-[1.9]">{f.answer}</p>
      </div>
    ))}
  </section>
);

function Card({ href, image, imageAlt, title, meta, body, price, subject, button }: { href: string; image: string; imageAlt: string; title: string; meta?: string; body: ReactNode; price: string; subject: string; button: string }) {
  return (
    <article className="flex flex-col rounded-2xl border border-[#ECEEF2] overflow-hidden">
      <a href={href}><img src={image} alt={imageAlt} width={960} height={640} loading="lazy" className="w-full aspect-[3/2] object-cover" /></a>
      <div className="flex flex-col gap-2 p-5 grow">
        <h3 className="text-lg font-semibold text-[#111318]"><a href={href} className="hover:underline">{title}</a></h3>
        {meta && <p className="text-xs text-[#5B6170]">{meta}</p>}
        <div className="text-sm text-[#4B5160] grow">{body}</div>
        <p className="text-sm font-semibold text-[#111318]">{price}</p>
        <div className="flex flex-wrap gap-2">
          <BookingContactButton subject={subject} label={button} className={BUTTON} />
          <a href={href} className={MORE}>عرض التفاصيل</a>
        </div>
      </div>
    </article>
  );
}

const PRICE = 'السعر عند الطلب';

export function ArHotelsView({ breadcrumbs }: { breadcrumbs: BreadcrumbItem[] }) {
  return (
    <ArLayout english="/luxury-hotels-uae/">
      <Hero breadcrumbs={breadcrumbs} title="الفنادق الفاخرة في الإمارات" lead="إقامات في المدينة وعلى الشاطئ وفي الصحراء بين دبي وأبوظبي. أرسل تواريخك ونرد عليك بالأسعار." image="/images/uae/burj-al-arab.webp" imageAlt="برج العرب مضاءً ليلاً" />
      <section className={WRAP}>
        <p className={`max-w-3xl ${TEXT}`}>تختلف الأسعار حسب الموسم ونوع الغرفة ومدة الإقامة، لذلك نسعّر لتواريخك. أضف إلى إقامتك <a href="/ar/uae-experiences/" className="underline">الجولات والأنشطة في الإمارات</a>.</p>
        <h2 className="text-2xl font-semibold">فنادق دبي وأبوظبي</h2>
        <div className={GRID}>
          {UAE_HOTELS.map((h) => {
            const ar = AR_HOTELS[h.slug];
            return <Card key={h.slug} href={`/ar/luxury-hotels-uae/${h.slug}/`} image={h.image} imageAlt={ar.imageAlt} title={ar.name} meta={ar.area} body={<p>{ar.note}</p>} price={ar.closed ? 'مغلق مؤقتاً' : PRICE}
              subject={ar.closed ? `بدائل عن ${ar.name}` : `إقامة فندقية: ${ar.name}`} button={ar.closed ? 'اطلب البدائل' : 'احجز الآن'} />;
          })}
        </div>
        <p className="text-xs text-[#5B6170]">بعض الصور للمنطقة المحيطة لا للفندق نفسه. أسماء الفنادق ملك لأصحابها.</p>
        <Sections sections={AR_HOTEL_GUIDE} />
      </section>
    </ArLayout>
  );
}

export function ArExperiencesView({ breadcrumbs }: { breadcrumbs: BreadcrumbItem[] }) {
  const cards = (list: typeof UAE_CATEGORIES) => (
    <div className={GRID}>
      {list.map((c) => {
        const ar = AR_CATEGORIES[c.slug];
        return <Card key={c.slug} href={`/ar/uae-experiences/${c.slug}/`} image={c.image} imageAlt={ar.imageAlt} title={ar.name} body={<ul className="space-y-1">{ar.items.map((i) => <li key={i}>{i}</li>)}</ul>} price={PRICE} subject={`${ar.name} (الإمارات)`} button="احجز الآن" />;
      })}
    </div>
  );
  return (
    <ArLayout english="/uae-experiences/">
      <Hero breadcrumbs={breadcrumbs} title="الجولات والأنشطة في الإمارات" lead="جولات ومعالم وأيام ممتعة في دبي وأبوظبي ورأس الخيمة يرتبها فريقنا في دبي." image="/images/uae/desert-safari.webp" imageAlt="سفاري الصحراء وقت الغروب قرب دبي" />
      <section className={WRAP}>
        <p className={`max-w-3xl ${TEXT}`}>اختر ما تحب وأرسل تواريخك وعدد المسافرين، ونؤكد لك التوفر والسعر قبل الحجز. وللإقامة اطلع على <a href="/ar/luxury-hotels-uae/" className="underline">الفنادق الفاخرة في الإمارات</a>.</p>
        <h2 className="text-2xl font-semibold">ماذا تفعل</h2>
        {cards(UAE_CATEGORIES)}
        <h2 className="pt-6 text-2xl font-semibold">خارج دبي</h2>
        {cards(UAE_EMIRATES)}
        <Sections sections={AR_EXPERIENCE_GUIDE} />
      </section>
    </ArLayout>
  );
}

function Detail({ detail, subject, button, items }: { detail: UaeDetail; subject: string; button: string; items?: string[] }) {
  return (
    <div className="space-y-6">
      {detail.closed && <p role="status" className="max-w-3xl rounded-xl border border-[#E7C9A0] bg-[#FFF7EA] p-4 text-sm font-medium text-[#5C3B07]">{detail.closed}</p>}
      {detail.paragraphs.map((p) => <p key={p} className={`max-w-3xl ${TEXT}`}>{p}</p>)}
      <dl className="max-w-3xl grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#ECEEF2] border border-[#ECEEF2] rounded-xl overflow-hidden">
        {detail.facts.map(([term, value]) => (
          <div key={term} className="bg-white p-4">
            <dt className="text-xs text-[#5B6170]">{term}</dt>
            <dd className="text-sm font-semibold text-[#111318]">{value}</dd>
          </div>
        ))}
      </dl>
      {items && (
        <section className="max-w-3xl space-y-2">
          <h2 className="text-xl font-semibold">ما يمكنك حجزه</h2>
          <ul className="list-disc pr-5 space-y-1">{items.map((i) => <li key={i}>{i}</li>)}</ul>
        </section>
      )}
      <div className="flex flex-wrap items-center gap-3">
        <BookingContactButton subject={subject} label={button} className={BUTTON} />
        <span className="text-sm font-semibold">{detail.closed ? 'نرد عليك بالمتاح حالياً' : PRICE}</span>
      </div>
      <PaymentMethods lang="ar" compact />
      <Questions faqs={detail.faqs} />
    </div>
  );
}

const Related = ({ title, links }: { title: string; links: { href: string; label: string }[] }) => (
  <nav aria-label={title} className="pt-8 border-t border-[#ECEEF2]">
    <h2 className="text-base font-semibold mb-3">{title}</h2>
    <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
      {links.map((l) => <a key={l.href} href={l.href} className="py-1.5 text-[#4B5160] hover:underline">{l.label}</a>)}
    </div>
  </nav>
);

export function ArHotelView({ slug, breadcrumbs }: { slug: string; breadcrumbs: BreadcrumbItem[] }) {
  const hotel = UAE_HOTELS.find((h) => h.slug === slug)!;
  const ar = AR_HOTELS[slug];
  return (
    <ArLayout english={`/luxury-hotels-uae/${slug}/`}>
      <Hero breadcrumbs={breadcrumbs} title={ar.h1} lead={`${ar.name}، ${ar.area}`} image={hotel.image} imageAlt={ar.imageAlt} />
      <section className={WRAP}>
        <Detail detail={ar} subject={ar.closed ? `بدائل عن ${ar.name}` : `إقامة فندقية: ${ar.name}`} button={ar.closed ? 'اطلب البدائل' : 'احجز الآن'} />
        <Related title="فنادق أخرى" links={[...UAE_HOTELS.filter((h) => h.slug !== slug).map((h) => ({ href: `/ar/luxury-hotels-uae/${h.slug}/`, label: AR_HOTELS[h.slug].name })), { href: '/ar/uae-experiences/', label: 'الجولات والأنشطة' }]} />
      </section>
    </ArLayout>
  );
}

export function ArExperienceView({ slug, breadcrumbs }: { slug: string; breadcrumbs: BreadcrumbItem[] }) {
  const all = [...UAE_CATEGORIES, ...UAE_EMIRATES];
  const category = all.find((c) => c.slug === slug)!;
  const ar = AR_CATEGORIES[slug];
  return (
    <ArLayout english={`/uae-experiences/${slug}/`}>
      <Hero breadcrumbs={breadcrumbs} title={ar.h1} lead="بترتيب من طويق للسفر في دبي" image={category.image} imageAlt={ar.imageAlt} />
      <section className={WRAP}>
        <Detail detail={ar} subject={`${ar.name} (الإمارات)`} button="احجز الآن" items={ar.items} />
        {attractionsIn(slug).length > 0 && <Related title="تعرف على كل تجربة" links={attractionsIn(slug).map((a) => ({ href: `/ar/uae-experiences/${a.slug}/`, label: a.nameAr }))} />}
        <Related title="تجارب أخرى" links={[...all.filter((c) => c.slug !== slug).map((c) => ({ href: `/ar/uae-experiences/${c.slug}/`, label: AR_CATEGORIES[c.slug].name })), { href: '/ar/luxury-hotels-uae/', label: 'الفنادق الفاخرة' }]} />
      </section>
    </ArLayout>
  );
}

export function ArSaudiView({ breadcrumbs }: { breadcrumbs: BreadcrumbItem[] }) {
  return (
    <ArLayout english="/saudi-travellers-dubai/">
      <Hero breadcrumbs={breadcrumbs} title={AR_SAUDI.h1} lead={AR_SAUDI.intro} image="/images/destinations/uae.webp" imageAlt="أبراج مرسى دبي" />
      <section className={WRAP}>
        <Sections sections={AR_SAUDI.sections} />
        <div className="flex flex-wrap gap-3 pt-4">
          <BookingContactButton subject="عطلة عائلية في دبي من السعودية" label="احجز الآن" className={BUTTON} />
          <a href="/ar/luxury-hotels-uae/" className={MORE}>الفنادق الفاخرة</a>
          <a href="/ar/uae-experiences/" className={MORE}>الجولات والأنشطة</a>
        </div>
        <PaymentMethods lang="ar" compact />
        <Questions faqs={AR_SAUDI.faqs} />
      </section>
    </ArLayout>
  );
}

export function ArAttractionView({ slug, breadcrumbs }: { slug: string; breadcrumbs: BreadcrumbItem[] }) {
  const attraction = attractionBySlug(slug)!;
  const category = [...UAE_CATEGORIES, ...UAE_EMIRATES].find((c) => c.slug === attraction.category)!;
  const detail = attraction.ar;
  const siblings = attractionsIn(category.slug).filter((a) => a.slug !== slug);
  return (
    <ArLayout english={`/uae-experiences/${slug}/`}>
      <Hero breadcrumbs={breadcrumbs} title={detail.h1} lead={`${AR_CATEGORIES[category.slug].name}، بترتيب من طويق للسفر`} image={category.image} imageAlt={AR_CATEGORIES[category.slug].imageAlt} />
      <section className={WRAP}>
        <Detail detail={detail} subject={detail.closed ? `بدائل عن ${attraction.nameAr}` : `${attraction.nameAr} (الإمارات)`} button={detail.closed ? 'اطلب البدائل' : 'احجز الآن'} />
        <Related title="تجارب ذات صلة" links={[...siblings.map((a) => ({ href: `/ar/uae-experiences/${a.slug}/`, label: a.nameAr })), { href: `/ar/uae-experiences/${category.slug}/`, label: AR_CATEGORIES[category.slug].name }, { href: '/ar/uae-experiences/', label: 'كل الأنشطة' }, { href: '/ar/luxury-hotels-uae/', label: 'الفنادق الفاخرة' }]} />
      </section>
    </ArLayout>
  );
}
