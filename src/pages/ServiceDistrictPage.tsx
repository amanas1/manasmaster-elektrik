import { useParams, Link } from "react-router-dom";
import seoData from "../data/seo-data.json";
import SEO from "../components/SEO";
import { Phone, Clock, Shield, MapPin, CheckCircle, HelpCircle } from "lucide-react";

const BASE_URL = "https://manasmaster.kz";

const ServiceDistrictPage = () => {
  const { serviceId, districtId } = useParams();

  const isDistrictLanding = !serviceId && Boolean(districtId);
  const effectiveServiceId = serviceId || "vyzov-elektrika";
  const service = seoData.services.find((s) => s.id === effectiveServiceId);

  const district = seoData.districts.find((d) => d.id === districtId) || {
    id: "almaty",
    name: "Алматы",
    nameGenitive: "Алматы",
    nameDative: "Алматы",
    arrivalTime: "30–40 мин",
    microdistricts: [] as string[],
    housingNote: "",
  };

  if (!service) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <h1 className="text-3xl font-bold mb-4">Страница не найдена</h1>
        <Link to="/" className="text-[#DC2626] hover:underline font-medium">← Вернуться на главную</Link>
      </div>
    );
  }

  const isAlmatyPage = district.id === "almaty";
  const locationText = isAlmatyPage ? "Алматы" : `${district.nameGenitive} Алматы`;
  const districtShort = isAlmatyPage ? "Алматы" : district.name;
  const districtDative = isAlmatyPage ? "Алматы" : `${district.nameDative || district.nameGenitive} Алматы`;
  const arrivalTime = district.arrivalTime || "30–40 мин";

  // ── Title (CTR-оптимизированный) ──────────────────────────────────────────
  const title = isAlmatyPage
    ? `${service.title} в Алматы — ${service.price}, выезд за 30 мин, 24/7 | Мастер Манас`
    : isDistrictLanding
      ? `Электрик в ${locationText} — выезд за ${arrivalTime}, от 3 500 ₸, 24/7 | Мастер Манас`
      : `${service.title} в ${locationText} — ${service.price}, выезд за ${arrivalTime}, 24/7 | Мастер Манас`;

  // ── Description ───────────────────────────────────────────────────────────
  const microList = district.microdistricts?.slice(0, 4).join(", ");
  const description = isAlmatyPage
    ? `${service.title} в Алматы — ${service.price}. Выезд электрика за 30 минут, работаем 24/7. Гарантия качества. Звоните: +7 (705) 553-53-32.`
    : `${isDistrictLanding ? "Услуги электрика" : service.title} в ${locationText}${microList ? ` (${microList})` : ""} — ${service.price}. Выезд за ${arrivalTime}, 24/7, гарантия. ☎ +7 (705) 553-53-32.`;

  const keywords = isAlmatyPage
    ? `${service.title.toLowerCase()}, ${service.title.toLowerCase()} Алматы, ${service.seoTitle || ""}, электрик Алматы, выезд мастера`
    : `электрик ${district.name.toLowerCase()}, электрик в ${district.nameGenitive.toLowerCase()}, ${service.title.toLowerCase()} ${district.name.toLowerCase()}, электрик Алматы`;

  const canonical = isAlmatyPage
    ? `${BASE_URL}/${effectiveServiceId}-almaty`
    : isDistrictLanding
      ? `${BASE_URL}/elektrik-${district.id}-rayon`
      : `${BASE_URL}/uslugi/${effectiveServiceId}/${district.id}`;

  // ── Benefits ──────────────────────────────────────────────────────────────
  const benefits = [
    `Выезд мастера по ${districtDative} за ${arrivalTime}`,
    "Работаем 24/7, включая выходные и праздники",
    "Честные цены — стоимость согласуется до начала работ",
    "Гарантия на все виды работ",
    "Чистота после работы — убираем за собой",
    "Только сертифицированные материалы и инструмент",
  ];

  // ── FAQ (для FAQPage разметки) ─────────────────────────────────────────────
  const faqItems = [
    {
      q: `Сколько стоит «${service.title}» в ${locationText}?`,
      a: `Стоимость услуги «${service.title}» в ${locationText} — ${service.price}. Точная цена рассчитывается на месте после осмотра, согласуется до начала работ. Никаких скрытых доплат.`,
    },
    {
      q: `Как быстро приедет электрик в ${district.nameGenitive}?`,
      a: `Мастер приедет по ${districtDative} в течение ${arrivalTime} после звонка. Работаем круглосуточно, 7 дней в неделю, без выходных.`,
    },
    {
      q: "Есть ли гарантия на выполненные работы?",
      a: "Да, на все выполненные работы предоставляется гарантия. Срок гарантии зависит от вида работы и используемых материалов. Все условия фиксируются до начала работ.",
    },
    {
      q: "Нужно ли покупать материалы заранее?",
      a: "Нет, мастер приедет со своим инструментом и расходными материалами. Если нужны специфические комплектующие — заранее уточним по телефону.",
    },
    {
      q: "Как оформить заявку на вызов электрика?",
      a: `Позвоните по номеру +7 (705) 553-53-32 или +7 (707) 479-10-20, либо напишите в WhatsApp. Мастер-электрик выедет по ${districtDative} в течение ${arrivalTime}.`,
    },
  ];

  // ── Schema.org JSON-LD ────────────────────────────────────────────────────
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Главная", "item": BASE_URL },
      { "@type": "ListItem", "position": 2, "name": "Услуги", "item": `${BASE_URL}/services` },
      { "@type": "ListItem", "position": 3, "name": service.title, "item": `${BASE_URL}/${serviceId}-almaty` },
      ...(isAlmatyPage ? [] : [{ "@type": "ListItem", "position": 4, "name": district.name, "item": canonical }]),
    ],
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": `${service.title} в ${districtShort}`,
    "description": service.longDescription || service.description,
    "url": canonical,
    "image": `${BASE_URL}${service.image}`,
    "provider": {
      "@type": "Electrician",
      "name": "Мастер Манас",
      "url": BASE_URL,
      "telephone": ["+77055535332", "+77074791020"],
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "мкр. Аксай 4-11",
        "addressLocality": "Алматы",
        "addressCountry": "KZ",
      },
    },
    "areaServed": {
      "@type": "City",
      "name": "Алматы",
    },
    "offers": {
      "@type": "Offer",
      "price": service.price.replace(/[^0-9]/g, ""),
      "priceCurrency": "KZT",
      "availability": "https://schema.org/InStock",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqItems.map((item) => ({
      "@type": "Question",
      "name": item.q,
      "acceptedAnswer": { "@type": "Answer", "text": item.a },
    })),
  };

  const otherServices = seoData.services.filter((s) => s.id !== serviceId).slice(0, 4);

  return (
    <div className="min-h-screen bg-white">
      <SEO
        title={title}
        description={description}
        keywords={keywords}
        canonical={canonical}
        ogImage={`${BASE_URL}${service.image}`}
      />

      {/* JSON-LD Schemas */}
      <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>

      {/* Hero Banner */}
      <div className="relative min-h-[350px] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${service.image}')` }}
          aria-hidden="true"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#DC2626]/95 to-[#E11D48]/85" />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-6 py-16">
          {/* Breadcrumb (визуальный) */}
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-white/80 flex items-center gap-2 flex-wrap">
            <Link to="/" className="hover:text-white transition-colors">Главная</Link>
            <span aria-hidden="true">/</span>
            <Link to="/services" className="hover:text-white transition-colors">Услуги</Link>
            <span aria-hidden="true">/</span>
            <span>{service.title}</span>
            {!isAlmatyPage && (
              <>
                <span aria-hidden="true">/</span>
                <span>{district.name}</span>
              </>
            )}
          </nav>

          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
            {isDistrictLanding ? `Электрик в ${locationText}` : `${service.title} в ${locationText}`}
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mb-6">
            {service.price} · Выезд за {arrivalTime} · 24/7
          </p>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm">
              <Clock size={16} /> {service.time}
            </div>
            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm">
              <Shield size={16} /> Гарантия на работу
            </div>
            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm">
              <MapPin size={16} /> {districtShort}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">

            {/* Описание услуги */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
              <h2 className="text-2xl font-bold mb-4">Об услуге</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                {service.longDescription || service.description}
              </p>
              {district.housingNote && (
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-5 mb-6">
                  <h3 className="text-base font-bold text-gray-900 mb-2">
                    Особенности работы в {locationText}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{district.housingNote}</p>
                </div>
              )}
              {district.microdistricts && district.microdistricts.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-base font-bold text-gray-900 mb-3">
                    Обслуживаемые микрорайоны и ориентиры:
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {district.microdistricts.map((m) => (
                      <span
                        key={m}
                        className="inline-flex items-center gap-1 text-xs font-semibold bg-red-50 text-[#DC2626] px-3 py-1.5 rounded-full"
                      >
                        <MapPin size={12} /> {m}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              <h3 className="text-xl font-bold mb-4">Наши преимущества в {locationText}:</h3>
              <ul className="space-y-3">
                {benefits.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle size={20} className="text-[#4ADE80] shrink-0 mt-0.5" />
                    <span className="text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
              {(() => {
                const guideMap: Record<string, { url: string; label: string }> = {
                  "vyzov-elektrika": {
                    url: "/blog/vyzov-elektrika",
                    label: "Вызвать электрика в Алматы 24/7: как проходит срочный выезд и честная смета"
                  },
                  "podkluchenie-tehniki": {
                    url: "/blog/appliances",
                    label: "Установка бытовой техники в Алматы: пошаговое руководство мастера Манаса"
                  },
                  "ustanovka-generatora": {
                    url: "/blog/ustanovka-generatora",
                    label: "Установка генератора в Алматы: АВР, рубильник I–0–II и 5 опасных ошибок"
                  },
                  "remont-lustry": {
                    url: "/blog/remont-lustry",
                    label: "Ремонт люстры в Алматы: замена LED-драйвера, блока пульта и проводки"
                  },
                  "ustanovka-lyustr": {
                    url: "/blog/lighting",
                    label: "Установка люстры в Алматы: монтаж на натяжной и бетонный потолок"
                  },
                  "remont-provodki": {
                    url: "/blog/wiring",
                    label: "Признаки неисправной проводки: диагностика и ремонт от мастера Манаса"
                  },
                  "sborka-schitov": {
                    url: "/blog/shield",
                    label: "Современный электрощит, УЗО и реле напряжения: стандарт 2026"
                  }
                };
                const guide = guideMap[effectiveServiceId];
                if (!guide) return null;
                return (
                  <div className="mt-6 p-5 bg-red-50 border border-red-100 rounded-xl">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#DC2626] mb-1">
                      Подробная статья от лица мастера
                    </div>
                    <Link to={guide.url} className="font-bold text-gray-900 hover:text-[#DC2626] transition-colors text-base block">
                      {guide.label} →
                    </Link>
                  </div>
                );
              })()}
            </div>

            {/* Фото услуги */}
            <div className="rounded-2xl overflow-hidden shadow-sm border border-gray-100">
              <img
                src={service.image}
                alt={service.alt}
                title={service.title}
                className="w-full h-64 object-cover"
                loading="lazy"
                width="800"
                height="256"
              />
            </div>

            {/* FAQ */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <HelpCircle size={24} className="text-[#DC2626]" />
                Часто задаваемые вопросы
              </h2>
              <div className="space-y-5">
                {faqItems.map((item, i) => (
                  <div key={i} className="border-b border-gray-100 pb-5 last:border-0 last:pb-0">
                    <h3 className="font-bold text-gray-900 mb-2">{item.q}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{item.a}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Другие услуги */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
              <h2 className="text-2xl font-bold mb-6">Другие услуги в {locationText}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {otherServices.map((s) => (
                  <Link
                    key={s.id}
                    to={districtId ? `/uslugi/${s.id}/${districtId}` : `/${s.id}-almaty`}
                    className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-[#DC2626] hover:text-white transition-all group"
                  >
                    <img
                      src={s.image}
                      alt={s.alt}
                      title={s.title}
                      className="w-16 h-16 rounded-lg object-cover shrink-0"
                      loading="lazy"
                      width="64"
                      height="64"
                    />
                    <div>
                      <p className="font-bold text-sm">{s.title}</p>
                      <p className="text-xs text-gray-400 group-hover:text-white/70">{s.price}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Другие районы */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
              <h2 className="text-2xl font-bold mb-6">{service.title} в других районах</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {seoData.districts
                  .filter((d) => d.id !== districtId)
                  .map((d) => (
                    <Link
                      key={d.id}
                      to={`/uslugi/${effectiveServiceId}/${d.id}`}
                      className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl hover:bg-[#DC2626] hover:text-white text-sm font-medium transition-all"
                    >
                      <MapPin size={16} className="shrink-0" />
                      {d.name}
                    </Link>
                  ))}
              </div>
            </div>
          </div>

          {/* Right Column — Sidebar */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-lg p-8 sticky top-24">
              <h3 className="text-lg font-bold mb-2 text-center">Стоимость услуги</h3>
              <div className="text-center mb-6">
                <span className="text-4xl font-extrabold text-[#DC2626]">{service.price}</span>
              </div>
              <div className="space-y-4 mb-6">
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <Clock size={18} className="text-[#DC2626] shrink-0" />
                  <span>{service.time}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <Shield size={18} className="text-[#4ADE80] shrink-0" />
                  <span>Гарантия на работу</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <MapPin size={18} className="text-amber-500 shrink-0" />
                  <span>Выезд по {districtDative} ({arrivalTime})</span>
                </div>
              </div>
              <div className="flex flex-col gap-3 mb-4">
                <a
                  href="tel:+77055535332"
                  className="w-full flex items-center justify-center gap-2 bg-[#4ADE80] hover:bg-[#3dca72] text-gray-900 py-4 rounded-xl font-bold text-lg transition-colors shadow-md"
                >
                  <Phone size={20} />
                  +7 705 553 53 32
                </a>
                <a
                  href="tel:+77074791020"
                  className="w-full flex items-center justify-center gap-2 bg-[#4ADE80] hover:bg-[#3dca72] text-gray-900 py-4 rounded-xl font-bold text-lg transition-colors shadow-md"
                >
                  <Phone size={20} />
                  +7 707 479 10 20
                </a>
              </div>
              <a
                href="https://wa.me/77055535332"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-[#DC2626] hover:bg-[#B91C1C] text-white py-3 rounded-xl font-bold text-sm transition-colors mt-3"
              >
                💬 WhatsApp
              </a>
              <Link
                to="/calculator"
                className="w-full flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 py-3 rounded-xl font-bold text-sm transition-colors mt-2.5"
              >
                🧮 Рассчитать в калькуляторе
              </Link>
              <p className="text-xs text-gray-400 text-center mt-3">Звонок или WhatsApp · 24/7</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ServiceDistrictPage;
