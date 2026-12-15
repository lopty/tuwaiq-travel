import { PaymentMethods } from './PaymentMethods';
import { EXPERIENCE_DETAILS, EXPERIENCE_GUIDE, HOTEL_DETAILS, HOTEL_GUIDE, type GuideSection, type UaeDetail } from '../data/uaeDetails';
import { attractionBySlug, attractionsIn } from '../data/uaeAttractions';
import { UAE_CATEGORIES, UAE_EMIRATES, UAE_HOTELS, type UaeCategory, type UaeHotel } from '../data/uaeExperiences';
import type { BreadcrumbItem } from '../lib/seo';
import { BookingContactButton } from './BookingContactButton';
import { Layout } from './Layout';

const BUTTON = 'inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 rounded-full bg-[#C31A20] hover:bg-[#A3151A] text-white text-sm font-semibold';
const MORE = 'inline-flex items-center justify-center min-h-[44px] px-5 rounded-full border border-[#D9DCE3] hover:border-[#C31A20] text-sm font-semibold text-[#111318]';

function Hero({ breadcrumbs, title, lead, image, imageAlt }: { breadcrumbs: BreadcrumbItem[]; title: string; lead: string; image: string; imageAlt: string }) {
  return (
    <section className="relative bg-[#0A1020] text-white overflow-hidden">
      <img src={image} alt={imageAlt} width={960} height={640} loading="eager" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A1020]/90 via-[#0A1020]/45 to-[#0A1020]/30" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-8 sm:pt-28 sm:pb-12">
        <nav aria-label="Breadcrumb" className="text-xs text-white/85">
          {breadcrumbs.map((b, i) => (
            <span key={b.url}>
              {i > 0 && ' / '}
              <a href={b.url} className="hover:underline">{b.name}</a>
            </span>
          ))}
        </nav>
        <h1 className="mt-3 text-3xl sm:text-5xl font-medium tracking-[-0.02em] text-white">{title}</h1>
        <p className="mt-2 max-w-2xl text-sm sm:text-base text-white">{lead}</p>
        <a href={`/ar${breadcrumbs[breadcrumbs.length - 1].url}`} lang="ar" hrefLang="ar" className="inline-block mt-3 text-sm font-semibold underline">العربية</a>
      </div>
    </section>
  );
}

function Guide({ sections }: { sections: GuideSection[] }) {
  return (
    <div className="max-w-3xl pt-8 space-y-6">
      {sections.map((s) => (
        <section key={s.heading} className="space-y-3">
          <h2 className="text-2xl font-semibold text-[#111318]">{s.heading}</h2>
          {s.paragraphs.map((p) => <p key={p} className="text-[16px] text-[#2F3440] leading-[1.8]">{p}</p>)}
        </section>
      ))}
    </div>
  );
}

function CategoryCard({ category }: { category: UaeCategory }) {
  const href = `/uae-experiences/${category.slug}/`;
  return (
    <article className="flex flex-col rounded-2xl border border-[#ECEEF2] overflow-hidden">
      <a href={href}><img src={category.image} alt={category.imageAlt} width={960} height={640} loading="lazy" className="w-full aspect-[3/2] object-cover" /></a>
      <div className="flex flex-col gap-3 p-5 grow">
        <h3 className="text-lg font-semibold text-[#111318]"><a href={href} className="hover:underline">{category.name}</a></h3>
        <ul className="space-y-1.5 text-sm text-[#4B5160] grow">
          {category.items.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <p className="text-sm font-semibold text-[#111318]">Price on request</p>
        <div className="flex flex-wrap gap-2">
          <BookingContactButton subject={`${category.name} (UAE)`} label="Book now" className={BUTTON} />
          <a href={href} className={MORE}>See details</a>
        </div>
      </div>
    </article>
  );
}

function HotelCard({ hotel }: { hotel: UaeHotel }) {
  const href = `/luxury-hotels-uae/${hotel.slug}/`;
  const closed = HOTEL_DETAILS[hotel.slug]?.closed;
  return (
    <article className="flex flex-col rounded-2xl border border-[#ECEEF2] overflow-hidden">
      <a href={href}><img src={hotel.image} alt={hotel.imageAlt} width={960} height={640} loading="lazy" className="w-full aspect-[3/2] object-cover" /></a>
      <div className="flex flex-col gap-2 p-5 grow">
        <h3 className="text-lg font-semibold text-[#111318]"><a href={href} className="hover:underline">{hotel.name}</a></h3>
        <p className="text-xs text-[#5B6170]">{hotel.area}</p>
        <p className="text-sm text-[#4B5160] grow">{hotel.note}</p>
        <p className="text-sm font-semibold text-[#111318]">{closed ? 'Temporarily closed' : 'Price on request'}</p>
        <div className="flex flex-wrap gap-2">
          <BookingContactButton subject={closed ? `Alternatives to ${hotel.name}` : `Hotel stay: ${hotel.name}`} label={closed ? 'Ask for alternatives' : 'Book now'} className={BUTTON} />
          <a href={href} className={MORE}>See details</a>
        </div>
      </div>
    </article>
  );
}

const GRID = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6';
const WRAP = 'py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6';

export function UaeExperiencesView({ breadcrumbs }: { breadcrumbs: BreadcrumbItem[] }) {
  return (
    <Layout currentPath="/uae-experiences/">
      <Hero breadcrumbs={breadcrumbs} title="UAE Tours & Experiences" lead="Tours, attractions and days out in Dubai, Abu Dhabi and Ras Al Khaimah, arranged by our Dubai team." image="/images/uae/desert-safari.webp" imageAlt="Desert safari at sunset near Dubai" />
      <section className={WRAP}>
        <p className="max-w-3xl text-[16px] text-[#2F3440] leading-[1.8]">
          Choose what you would like to do and send us your dates and group size. We confirm availability and price before you book. For where to sleep, see our <a href="/luxury-hotels-uae/" className="underline">luxury hotels in the UAE</a>.
        </p>
        <h2 className="text-2xl font-semibold text-[#111318]">Things to do</h2>
        <div className={GRID}>{UAE_CATEGORIES.map((c) => <CategoryCard key={c.slug} category={c} />)}</div>
        <h2 className="pt-6 text-2xl font-semibold text-[#111318]">Beyond Dubai</h2>
        <div className={GRID}>{UAE_EMIRATES.map((c) => <CategoryCard key={c.slug} category={c} />)}</div>
        <Guide sections={EXPERIENCE_GUIDE} />
      </section>
    </Layout>
  );
}

export function UaeHotelsView({ breadcrumbs }: { breadcrumbs: BreadcrumbItem[] }) {
  return (
    <Layout currentPath="/luxury-hotels-uae/">
      <Hero breadcrumbs={breadcrumbs} title="Luxury Hotels in the UAE" lead="City, beach and desert stays in Dubai and Abu Dhabi. Tell us your dates and we come back with rates." image="/images/uae/burj-al-arab.webp" imageAlt="Burj Al Arab lit at night" />
      <section className={WRAP}>
        <p className="max-w-3xl text-[16px] text-[#2F3440] leading-[1.8]">
          Rates change with the season, room type and length of stay, so we quote for your dates. Pair a stay with our <a href="/uae-experiences/" className="underline">UAE tours and experiences</a>.
        </p>
        <h2 className="text-2xl font-semibold text-[#111318]">Hotels in Dubai and Abu Dhabi</h2>
        <div className={GRID}>{UAE_HOTELS.map((h) => <HotelCard key={h.slug} hotel={h} />)}</div>
        <p className="text-xs text-[#5B6170]">Some photos show the surrounding area, not the hotel itself. Hotel names belong to their owners.</p>
        <Guide sections={HOTEL_GUIDE} />
      </section>
    </Layout>
  );
}

function DetailBody({ detail, subject, buttonLabel, items }: { detail: UaeDetail; subject: string; buttonLabel: string; items?: string[] }) {
  return (
    <div className="max-w-3xl space-y-6">
      {detail.closed && <p role="status" className="rounded-xl border border-[#E7C9A0] bg-[#FFF7EA] p-4 text-sm font-medium text-[#5C3B07]">{detail.closed}</p>}
      {detail.paragraphs.map((p) => <p key={p} className="text-[16px] sm:text-[17px] text-[#2F3440] leading-[1.8]">{p}</p>)}
      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#ECEEF2] border border-[#ECEEF2] rounded-xl overflow-hidden">
        {detail.facts.map(([term, value]) => (
          <div key={term} className="bg-white p-4">
            <dt className="text-xs text-[#5B6170]">{term}</dt>
            <dd className="text-sm font-semibold text-[#111318]">{value}</dd>
          </div>
        ))}
      </dl>
      {items && (
        <section className="space-y-2">
          <h2 className="text-xl font-semibold text-[#111318]">What you can book</h2>
          <ul className="list-disc pl-5 space-y-1 text-[#2F3440]">{items.map((i) => <li key={i}>{i}</li>)}</ul>
        </section>
      )}
      <div className="flex flex-wrap items-center gap-3">
        <BookingContactButton subject={subject} label={buttonLabel} className={BUTTON} />
        <span className="text-sm font-semibold text-[#111318]">{detail.closed ? 'We reply with what is open' : 'Price on request'}</span>
      </div>
      <PaymentMethods compact />
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-[#111318]">Common questions</h2>
        {detail.faqs.map((f) => (
          <div key={f.question}>
            <h3 className="font-semibold text-[#111318]">{f.question}</h3>
            <p className="text-[#4B5160] leading-[1.7]">{f.answer}</p>
          </div>
        ))}
      </section>
    </div>
  );
}

const Related = ({ title, links }: { title: string; links: { href: string; label: string }[] }) => (
  <nav aria-label={title} className="pt-8 border-t border-[#ECEEF2]">
    <h2 className="text-base font-semibold text-[#111318] mb-3">{title}</h2>
    <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
      {links.map((l) => <a key={l.href} href={l.href} className="py-1.5 text-[#4B5160] hover:underline">{l.label}</a>)}
    </div>
  </nav>
);

export function UaeHotelView({ slug, breadcrumbs }: { slug: string; breadcrumbs: BreadcrumbItem[] }) {
  const hotel = UAE_HOTELS.find((h) => h.slug === slug)!;
  const detail = HOTEL_DETAILS[slug];
  return (
    <Layout currentPath="/luxury-hotels-uae/">
      <Hero breadcrumbs={breadcrumbs} title={detail.h1} lead={`${hotel.name}, ${hotel.area}`} image={hotel.image} imageAlt={hotel.imageAlt} />
      <section className={WRAP}>
        <DetailBody detail={detail} subject={detail.closed ? `Alternatives to ${hotel.name}` : `Hotel stay: ${hotel.name}`} buttonLabel={detail.closed ? 'Ask for alternatives' : 'Book now'} />
        <Related title="Other hotels" links={[...UAE_HOTELS.filter((h) => h.slug !== slug).map((h) => ({ href: `/luxury-hotels-uae/${h.slug}/`, label: h.name })), { href: '/uae-experiences/', label: 'UAE tours and experiences' }]} />
      </section>
    </Layout>
  );
}

export function UaeExperienceView({ slug, breadcrumbs }: { slug: string; breadcrumbs: BreadcrumbItem[] }) {
  const all = [...UAE_CATEGORIES, ...UAE_EMIRATES];
  const category = all.find((c) => c.slug === slug)!;
  const detail = EXPERIENCE_DETAILS[slug];
  return (
    <Layout currentPath="/uae-experiences/">
      <Hero breadcrumbs={breadcrumbs} title={detail.h1} lead="Arranged by Tuwaiq Travel from Dubai" image={category.image} imageAlt={category.imageAlt} />
      <section className={WRAP}>
        <DetailBody detail={detail} subject={`${category.name} (UAE)`} buttonLabel="Book now" items={category.items} />
        {attractionsIn(slug).length > 0 && <Related title="Read about each one" links={attractionsIn(slug).map((a) => ({ href: `/uae-experiences/${a.slug}/`, label: a.name }))} />}
        <Related title="More experiences" links={[...all.filter((c) => c.slug !== slug).map((c) => ({ href: `/uae-experiences/${c.slug}/`, label: c.name })), { href: '/luxury-hotels-uae/', label: 'Luxury hotels in the UAE' }]} />
      </section>
    </Layout>
  );
}

export function UaeAttractionView({ slug, breadcrumbs }: { slug: string; breadcrumbs: BreadcrumbItem[] }) {
  const attraction = attractionBySlug(slug)!;
  const category = [...UAE_CATEGORIES, ...UAE_EMIRATES].find((c) => c.slug === attraction.category)!;
  const detail = attraction.en;
  const siblings = attractionsIn(category.slug).filter((a) => a.slug !== slug);
  return (
    <Layout currentPath="/uae-experiences/">
      <Hero breadcrumbs={breadcrumbs} title={detail.h1} lead={`${category.name}, arranged by Tuwaiq Travel`} image={category.image} imageAlt={category.imageAlt} />
      <section className={WRAP}>
        <DetailBody detail={detail} subject={detail.closed ? `Alternatives to ${attraction.name}` : `${attraction.name} (UAE)`} buttonLabel={detail.closed ? 'Ask for alternatives' : 'Book now'} />
        <Related title="Related experiences" links={[...siblings.map((a) => ({ href: `/uae-experiences/${a.slug}/`, label: a.name })), { href: `/uae-experiences/${category.slug}/`, label: category.name }, { href: '/uae-experiences/', label: 'All UAE experiences' }, { href: '/luxury-hotels-uae/', label: 'Luxury hotels in the UAE' }]} />
      </section>
    </Layout>
  );
}
