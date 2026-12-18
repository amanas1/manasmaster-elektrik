import { Link, useNavigate } from "react-router-dom";
import seoData from "../data/seo-data.json";
import SEO from "../components/SEO";
import { Clock, ShieldCheck, ThumbsUp, Zap, MapPin, ArrowRight, CheckCircle2, Calendar, Phone, Calculator } from "lucide-react";
import { useState } from "react";

const Index = () => {
  const navigate = useNavigate();
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    message: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = encodeURIComponent(
      `Заявка с сайта!\nИмя: ${formData.name}\nТелефон: ${formData.phone}\nУслуга: ${formData.service}${formData.message ? `\nСообщение: ${formData.message}` : ""}`
    );
    window.open(`https://wa.me/77055535332?text=${msg}`, "_blank");
  };

  const handleDistrictSelect = (districtId: string) => {
    if (selectedService) {
      navigate(`/uslugi/${selectedService}/${districtId}`);
      setSelectedService(null);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <SEO
        title="Электрик Алматы — вызов электрика на дом за 30 мин, 24/7 | от 3 500 ₸"
        description="Профессиональный электрик в Алматы с выездом на дом за 30 минут, 24/7. Услуги электрика: ремонт проводки, установка и ремонт люстры, установка генератора, подключение бытовой техники и сборка щита. От 3 500 ₸. ☎ +7 (705) 553-53-32."
        keywords="электрик Алматы, электрик, вызвать электрика Алматы, установка люстры Алматы, ремонт люстры Алматы, установка генератора Алматы, установка бытовой техники Алматы, ремонт проводки Алматы, сборка щита"
        canonical="https://manasmaster.kz/"
        ogImage="https://manasmaster.kz/images/hero_electrician.png"
      />

      {/* Schema.org — LocalBusiness / Electrician */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Electrician",
          "name": "Электрик Алматы — Мастер Манас",
          "alternateName": ["Электрик Алматы", "Электрик на дом Алматы", "Услуги электрика Алматы"],
          "description": "Профессиональный электрик в Алматы с круглосуточным выездом за 30 минут: ремонт и замена проводки, сборка электрощитов, розетки, освещение и подключение техники.",
          "image": "https://manasmaster.kz/images/hero_electrician.png",
          "url": "https://manasmaster.kz",
          "telephone": ["+77055535332", "+77074791020"],
          "priceRange": "₸₸",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "мкр. Аксай 4-11",
            "addressLocality": "Алматы",
            "addressRegion": "Алматы",
            "postalCode": "050000",
            "addressCountry": "KZ"
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": 43.238949,
            "longitude": 76.889709
          },
          "openingHoursSpecification": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
            "opens": "00:00",
            "closes": "23:59"
          },
          "areaServed": [
            { "@type": "City", "name": "Алматы" },
            { "@type": "AdministrativeArea", "name": "Алатауский район" },
            { "@type": "AdministrativeArea", "name": "Алмалинский район" },
            { "@type": "AdministrativeArea", "name": "Ауэзовский район" },
            { "@type": "AdministrativeArea", "name": "Бостандыкский район" },
            { "@type": "AdministrativeArea", "name": "Жетысуский район" },
            { "@type": "AdministrativeArea", "name": "Медеуский район" },
            { "@type": "AdministrativeArea", "name": "Наурызбайский район" },
            { "@type": "AdministrativeArea", "name": "Турксибский район" }
          ],
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Услуги электрика в Алматы",
            "itemListElement": seoData.services.map(s => ({
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": s.title,
                "description": s.description
              },
              "price": s.price.replace(/[^0-9]/g, ''),
              "priceCurrency": "KZT"
            }))
          }
        })}
      </script>

      {/* Hero Section */}
      <section className="relative min-h-[650px] flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/hero_electrician.png')", transform: "scaleX(-1)" }}
          role="img"
          aria-label="Мастер-электрик Манас выполняет электромонтажные работы в Алматы"
        >
          <div className="absolute inset-0 bg-gray-900/40" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 w-full">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6 tracking-tight">
              Электрик Алматы — <br /> вызов электрика на дом 24/7
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-xl leading-relaxed font-medium">
              Профессиональный электрик для квартиры, частного дома и офиса в Алматы. Срочный выезд за 30–40 минут, гарантия и честная смета до начала работ.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a href="tel:+77055535332" className="bg-gradient-to-r from-[#DC2626] to-[#E11D48] text-white px-10 py-5 rounded-[1.5rem] font-bold text-lg shadow-xl shadow-red-500/30 hover:shadow-2xl hover:shadow-red-500/40 hover:-translate-y-1 active:scale-95 transition-all duration-300">
            Вызвать мастера
          </a>
              <div className="bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-semibold px-6 py-4 rounded-xl flex items-center gap-3">
                <span className="flex h-2.5 w-2.5 rounded-full bg-green-400 animate-pulse"></span>
                Выезд входит в стоимость заказа
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 max-w-4xl">
            {[
              { value: "1200+", label: "клиентов" },
              { value: "15 лет", label: "опыта" },
              { value: "24/7", label: "работаем" },
              { value: "30–40 мин", label: "выезд" },
            ].map((stat) => (
              <div key={stat.label} className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-6 text-center text-white">
                <div className="text-3xl font-extrabold mb-1">{stat.value}</div>
                <div className="text-[13px] font-medium opacity-80 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* District Selection Modal */}
      {selectedService && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedService(null)}
        >
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>
          <div
            className="relative bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedService(null)}
              className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors text-gray-600 text-xl font-bold"
            >
              ✕
            </button>
            <div className="text-center mb-6">
              <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <MapPin size={28} className="text-[#DC2626]" />
              </div>
              <h3 className="text-xl font-extrabold text-gray-900 mb-1">Выберите ваш район</h3>
              <p className="text-gray-500 text-sm">Согласуем район и удобное время выезда</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {seoData.districts.map((district) => (
                <button
                  key={district.id}
                  onClick={() => handleDistrictSelect(district.id)}
                  className="flex items-center gap-2 p-3 rounded-xl border-2 border-gray-100 hover:border-[#DC2626] hover:bg-red-50 text-left transition-all group"
                >
                  <MapPin size={16} className="text-gray-400 group-hover:text-[#DC2626] shrink-0 transition-colors" />
                  <span className="font-semibold text-sm text-gray-800 group-hover:text-[#DC2626] transition-colors">{district.name}</span>
                </button>
              ))}
            </div>
            <p className="text-center text-xs text-gray-400 mt-5">
              Выезд входит в стоимость заказа
            </p>
          </div>
        </div>
      )}

      {/* Services Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">Услуги электрика в Алматы</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {seoData.services.slice(0, 8).map((service, index) => (
              <div
                key={service.id}
                onClick={() => setSelectedService(service.id)}
                className="bg-white rounded-[1.5rem] border border-slate-100 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col group cursor-pointer"
              >
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src={service.image} 
                    alt={service.alt} 
                    title={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  {index < 4 && (
                    <div className="absolute top-4 left-4">
                      <span className="bg-[#DC2626] text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                        Популярно
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-[#DC2626] mb-3">
                    <Zap size={18} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2 leading-snug">{service.title}</h3>
                  <p className="text-[13px] text-slate-500 font-medium leading-relaxed mb-4 line-clamp-2">
                    {service.description}
                  </p>
                  <div className="mt-auto pt-4 flex items-center justify-between border-t border-slate-50">
                    <span className="text-[#DC2626] font-extrabold">{service.price}</span>
                    <span className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-[#DC2626] group-hover:text-white transition-colors">
                      <ArrowRight size={16} />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12 flex flex-wrap items-center justify-center gap-4">
            <Link to="/services" className="inline-flex items-center justify-center px-8 py-3.5 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700 transition-colors">
              Все услуги
            </Link>
            <Link to="/calculator" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white text-slate-900 border-2 border-slate-200 font-bold rounded-xl hover:border-[#DC2626] hover:text-[#DC2626] transition-colors">
              <Calculator size={18} />
              Онлайн-калькулятор сметы
            </Link>
          </div>
        </div>
      </section>

      {/* Online Calculator CTA Banner */}
      <section className="py-14 bg-gradient-to-r from-[#DC2626] to-[#B91C1C] text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 bg-white/15 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
                <Calculator size={14} /> Бесплатный расчёт онлайн
              </div>
              <h2 className="text-2xl md:text-3xl font-extrabold mb-3 tracking-tight">
                Рассчитайте стоимость услуг электрика за 1 минуту
              </h2>
              <p className="text-red-100 text-[15px] leading-relaxed">
                Узнайте ориентировочную цену на замену проводки, сборку щита, установку и ремонт люстры, подключение генератора или бытовой техники по актуальным ценам 2026 года.
              </p>
            </div>
            <Link
              to="/calculator"
              className="shrink-0 inline-flex items-center gap-2.5 bg-white text-[#DC2626] hover:bg-red-50 px-8 py-4 rounded-2xl font-extrabold text-base shadow-xl transition-all hover:-translate-y-0.5"
            >
              <Calculator size={20} />
              Открыть калькулятор
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">Почему выбирают нас</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Clock, title: "Выезд по Алматы", desc: "Согласуем адрес, задачу и удобное время приезда мастера." },
              { icon: ShieldCheck, title: "Аккуратная работа", desc: "Проверяем соединения и объясняем, что было сделано." },
              { icon: ThumbsUp, title: "Мастер на дом", desc: "Помощь с проводкой, розетками, освещением и щитами." },
              { icon: CheckCircle2, title: "Честные цены", desc: "Озвучиваем стоимость до начала работ, никаких скрытых доплат." },
            ].map((item, idx) => (
              <div key={idx} className="bg-slate-50 p-8 rounded-[1.5rem] border border-slate-100 flex flex-col items-center text-center">
                <div className="w-14 h-14 bg-white text-[#DC2626] rounded-2xl flex items-center justify-center shadow-sm mb-5">
                  <item.icon size={26} strokeWidth={2} />
                </div>
                <h3 className="text-[17px] font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-[14px] text-slate-500 font-medium leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Professional History / About Short */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 tracking-tight">О мастере Манасе</h2>
              <div className="space-y-4 text-[16px] text-slate-600 font-medium leading-relaxed mb-8">
                <p>Мастер Манас выполняет электромонтажные работы в Алматы: ремонт проводки, установку розеток, светильников и сборку электрощитов.</p>
                <p>Главная цель — аккуратная работа, понятная стоимость и безопасное решение задачи в квартире, доме или офисе.</p>
              </div>
              <ul className="space-y-4 mb-8">
                {[
                  "Подходящие материалы под задачу",
                  "Свой профессиональный инструмент",
                  "Чистота и порядок после работы",
                  "Связь по телефону и WhatsApp"
                ].map((li, i) => (
                  <li key={i} className="flex items-center gap-3 text-[15px] font-bold text-slate-800">
                    <CheckCircle2 size={20} className="text-green-500" />
                    {li}
                  </li>
                ))}
              </ul>
              <Link to="/about" className="inline-flex items-center gap-2 text-[#DC2626] font-bold text-[15px] hover:gap-3 transition-all">
                Подробнее о нас <ArrowRight size={18} />
              </Link>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-[2rem] overflow-hidden shadow-lg">
                <img 
                  src="/images/master-manas-electrician.webp" 
                  alt="Электрик Manasmaster выполняет работы у электрощита" 
                  title="Электрик Manasmaster - выезд по Алматы"
                  className="w-full h-full object-cover" 
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">Отзывы клиентов</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { bg: "bg-[#DC2626]", letter: "А", name: "Айгуль С. · Бостандыкский р-н", date: "12 дек 2026", text: "Зимой начал выбивать автомат при включении обогревателя и бойлера. Манас приехал через 35 минут, заменил подгоревший автомат и вывел отдельную линию. Работает безупречно." },
              { bg: "bg-green-500", letter: "К", name: "Кайрат М. · мкр. Аксай", date: "28 ноя 2026", text: "Собирал электрощит в новой квартире с реле напряжения и УЗО. Всё подписано, кабели уложены аккуратно, стоимость совпала со сметой до тенге. Рекомендую." },
              { bg: "bg-purple-500", letter: "Е", name: "Елена Т. · Медеуский р-н", date: "19 ноя 2026", text: "Вызывали для подключения индукционной плиты и установки люстр после ремонта. Мастер привёз нужный силовой кабель, всё проверил тестером и убрал за собой." },
            ].map((review) => (
              <div key={review.name} className="bg-slate-50 rounded-[1.5rem] p-8 border border-slate-100">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 ${review.bg} rounded-full flex items-center justify-center text-white font-bold shrink-0`}>
                      {review.letter}
                    </div>
                    <div>
                      <div className="font-bold text-slate-900 text-[15px]">{review.name}</div>
                      <div className="text-[12px] text-slate-400 font-medium">{review.date}</div>
                    </div>
                  </div>
                  <div className="text-amber-400 text-sm tracking-tight" aria-label="Оценка 5 из 5">★★★★★</div>
                </div>
                <p className="text-slate-600 text-[14px] leading-relaxed">«{review.text}»</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/reviews" className="inline-flex items-center justify-center border-2 border-slate-200 text-slate-700 font-bold px-8 py-3 rounded-xl hover:bg-slate-50 transition-colors btn-floating-white">
              Все отзывы
            </Link>
          </div>
        </div>
      </section>

      {/* Booking Form (Вызвать мастера Form) */}
      <section className="py-20 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#DC2626] rounded-full blur-[100px]"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#DC2626] rounded-full blur-[100px]"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold mb-6 tracking-tight">Нужен грамотный специалист?</h2>
              <p className="text-lg text-slate-300 font-medium mb-10 leading-relaxed">
                Оставьте заявку или позвоните. Уточним задачу, адрес и удобное время выезда.
              </p>
              <div className="flex flex-col gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                    <Phone size={24} className="text-[#FB7185]" />
                  </div>
                  <div>
                    <div className="text-[13px] text-slate-400 font-medium mb-1">Звонок или WhatsApp</div>
                    <div className="flex flex-col sm:flex-row gap-2 sm:gap-6">
                      <a href="tel:+77055535332" className="text-xl font-extrabold block hover:text-[#FB7185] transition-colors">+7 705 553 53 32</a>
                      <a href="tel:+77074791020" className="text-xl font-extrabold block hover:text-[#FB7185] transition-colors">+7 707 479 10 20</a>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                    <MapPin size={24} className="text-[#FB7185]" />
                  </div>
                  <div>
                    <div className="text-[13px] text-slate-400 font-medium mb-1">Наш адрес</div>
                    <div className="text-[15px] font-bold">г. Алматы, мкр. Аксай 4-11</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 md:p-10 rounded-[2rem] shadow-2xl text-slate-900">
              <h3 className="text-2xl font-extrabold mb-6">Оставить заявку</h3>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-slate-700 mb-1.5">Ваше имя</label>
                  <input type="text" id="name" value={formData.name} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-[#DC2626] font-medium text-sm transition-all" required />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-bold text-slate-700 mb-1.5">Телефон</label>
                  <input type="tel" id="phone" value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-[#DC2626] font-medium text-sm transition-all" required />
                </div>
                <div>
                  <label htmlFor="service" className="block text-sm font-bold text-slate-700 mb-1.5">Услуга</label>
                  <select id="service" value={formData.service} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-[#DC2626] font-medium text-sm transition-all" required>
                    <option value="" disabled>Что нужно сделать?</option>
                    <option value="wiring">Замена проводки</option>
                    <option value="shield">Сборка щита</option>
                    <option value="lighting">Освещение</option>
                    <option value="other">Другое</option>
                  </select>
                </div>
                <button type="submit" className="w-full py-4 bg-[#DC2626] text-white font-bold rounded-xl hover:bg-[#B91C1C] transition-colors mt-2">
                  Отправить заявку
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
      {/* FAQ Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">Часто задаваемые вопросы</h2>
            <p className="text-slate-500 mt-3 text-lg">Ответы на самые популярные вопросы наших клиентов</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {[
              { q: "Сколько стоит вызов электрика в Алматы?", a: "Стоимость вызова электрика начинается от 3 500 ₸. Выезд входит в стоимость заказа. Точная цена озвучивается до начала работ после осмотра." },
              { q: "Как быстро приедет мастер?", a: "Время выезда зависит от района, дорожной ситуации и текущей загрузки. При обращении согласуем удобное время." },
              { q: "Даёте ли гарантию на электромонтажные работы?", a: "Да, на выполненные работы предоставляется гарантия. Условия зависят от вида услуги и используемых материалов." },
              { q: "Какие районы Алматы вы обслуживаете?", a: "Обслуживаем все 8 районов: Алатауский, Алмалинский, Ауэзовский, Бостандыкский, Жетысуский, Медеуский, Наурызбайский и Турксибский." },
              { q: "Можно ли вызвать электрика срочно?", a: "Да, можно оставить срочную заявку. Возможность выезда зависит от района и текущей занятости мастера." },
              { q: "Какие материалы вы используете?", a: "Используем подходящие кабели, автоматы, розетки и комплектующие под конкретную задачу и нагрузку." },
              { q: "Подключаете ли электроплиты и бойлеры?", a: "Да, подключаем все виды мощной бытовой техники: электроплиты, духовые шкафы, бойлеры, кондиционеры. При необходимости прокладываем отдельную силовую линию." },
              { q: "Можно ли заранее узнать цену?", a: "Да, сначала уточняем задачу и называем ориентировочную стоимость. Точная цена согласуется до начала работ." },
              { q: "Нужно ли убирать после работы самому?", a: "Нет. После завершения всех работ мастер самостоятельно убирает строительный мусор и пыль. Мы оставляем квартиру в чистоте." },
              { q: "Можно ли вызвать электрика на дачу или в частный дом?", a: "Да, выезжаем не только по Алматы, но и в пригород: Алатау, Каскелен, Талгар, Есик. Стоимость выезда за город уточняется индивидуально." },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-7">
                <h3 className="font-bold text-slate-900 text-[16px] mb-3 flex items-start gap-3">
                  <span className="flex-shrink-0 w-7 h-7 bg-red-50 text-[#DC2626] rounded-full flex items-center justify-center text-sm font-extrabold">{i + 1}</span>
                  {item.q}
                </h3>
                <p className="text-slate-600 text-[14px] leading-relaxed pl-10">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fresh 2026 Articles & Seasonal Focus */}
      <section className="py-16 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#DC2626] bg-red-50 px-3 py-1 rounded-full mb-3">
                <Calendar size={14} /> Обновлено в декабре 2026
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
                Свежие руководства и советы электрика
              </h2>
              <p className="text-slate-500 mt-2 text-[15px] max-w-2xl">
                Зимой в Алматы резко возрастает нагрузка на электросеть из-за обогревателей, тёплых полов и бойлеров. Собрали актуальные инструкции по безопасности и выбору оборудования.
              </p>
            </div>
            <Link to="/blog" className="inline-flex items-center gap-2 text-[#DC2626] font-bold text-sm hover:gap-3 transition-all whitespace-nowrap">
              Все статьи блога <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Признаки неисправной проводки в 2026 году",
                desc: "Когда нельзя откладывать вызов электрика: нагрев розеток, выбивание автоматов зимой и диагностика старого алюминия.",
                date: "18 дек 2026",
                to: "/blog/wiring",
                tag: "Ремонт"
              },
              {
                title: "Современный электрощит, УЗО и реле напряжения",
                desc: "Как защитить технику в Алматы от скачков напряжения 380 В и распределить нагрузку по группам по нормам ПУЭ.",
                date: "18 дек 2026",
                to: "/blog/shield",
                tag: "Защита"
              },
              {
                title: "Подключение мощной техники: плита, бойлер, обогреватели",
                desc: "Подбор сечения кабеля, розеток 32А и отдельных линий для индукционных плит, духовок и зимних обогревателей.",
                date: "18 дек 2026",
                to: "/blog/appliances",
                tag: "Техника"
              },
              {
                title: "Электрический тёплый пол в Алматы: расход и монтаж",
                desc: "Сравниваем кабель, маты и ИК-плёнку, считаем реальные счета за электричество с Wi-Fi терморегулятором.",
                date: "18 дек 2026",
                to: "/blog/floorheating",
                tag: "Комфорт"
              }
            ].map((post) => (
              <Link
                key={post.to}
                to={post.to}
                className="bg-slate-50 hover:bg-white rounded-2xl p-6 border border-slate-100 hover:border-red-100 hover:shadow-md transition-all flex flex-col group"
              >
                <div className="flex items-center justify-between text-xs mb-3">
                  <span className="font-bold text-[#DC2626] bg-red-50 px-2.5 py-0.5 rounded-full">{post.tag}</span>
                  <span className="text-slate-400 font-medium">{post.date}</span>
                </div>
                <h3 className="font-bold text-slate-900 text-[16px] mb-2 group-hover:text-[#DC2626] transition-colors leading-snug">
                  {post.title}
                </h3>
                <p className="text-slate-500 text-[13px] leading-relaxed mb-4 flex-1">
                  {post.desc}
                </p>
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#DC2626]">
                  Читать статью <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SEO Text Block — expanded */}
      <section className="py-16 bg-slate-50 border-t border-slate-100">
        <div className="max-w-5xl mx-auto px-6">

          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-3 text-center">
            Электрик в Алматы в 2026 году — вызов мастера на дом | Мастер Манас
          </h2>
          <p className="text-center text-slate-500 text-[15px] mb-10 max-w-2xl mx-auto">
            Электромонтажные работы по всем районам Алматы: диагностика и замена проводки, сборка щитов с реле напряжения, розетки, освещение и тёплые полы.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-[14px] text-slate-600 leading-relaxed">

            {/* Left column — services */}
            <div className="space-y-4">
              <h3 className="text-[17px] font-bold text-slate-900">Электромонтажные работы в Алматы</h3>
              <p>
                Если вам нужно срочно <strong>вызвать электрика в Алматы</strong>, мастер Манас выполнит любые бытовые и капитальные задачи.
                Делаем полный спектр <strong>электромонтажных работ</strong>: <strong>установка люстры</strong> и <strong>ремонт люстры</strong> любой сложности, замена розеток, <strong>установка генератора</strong> для частного дома, <strong>установка бытовой техники</strong>, ремонт проводки и сборка электрощита.
              </p>
              <p>
                Особое внимание в 2026 году уделяем защите от перегрузок и скачков напряжения: прокладываем отдельные силовые линии под обогреватели, бойлеры, индукционные плиты, духовые шкафы, тёплые полы и зарядные станции для электромобилей. Все соединения проверяются приборами, а смета согласуется до старта работ.
              </p>
              <p>
                Работаем с квартирами в новостройках и старом фонде, частными домами, офисами и коммерческими объектами. Выезд по городу входит в стоимость заказа.
              </p>
              <h3 className="text-[16px] font-bold text-slate-900 pt-2">Популярные услуги электрика</h3>
              <ul className="space-y-1.5">
                {[
                  { label: "Вызов электрика на дом в Алматы", to: "/vyzov-elektrika-almaty" },
                  { label: "Установка люстры и светильников", to: "/ustanovka-lyustr-almaty" },
                  { label: "Ремонт люстры (патроны, пульты, LED)", to: "/remont-lustry-almaty" },
                  { label: "Установка генератора и АВР в Алматы", to: "/ustanovka-generatora-almaty" },
                  { label: "Установка и подключение бытовой техники", to: "/podkluchenie-tehniki-almaty" },
                  { label: "Замена и ремонт электропроводки", to: "/remont-provodki-almaty" },
                  { label: "Сборка и замена электрощита", to: "/sborka-schitov-almaty" },
                  { label: "Установка розеток и выключателей", to: "/ustanovka-rozetok-almaty" },
                ].map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="text-[#DC2626] hover:underline font-medium">→ {item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right column — districts */}
            <div className="space-y-4">
              <h3 className="text-[17px] font-bold text-slate-900">Электрик Алматы по районам и микрорайонам</h3>
              <p>
                Наш <strong>электрик</strong> оперативно выезжает во все 8 районов города.
                <strong> Электрик в Медеуском</strong>, <strong>Бостандыкском</strong>, <strong>Алмалинском</strong>, <strong>Ауэзовском</strong>, <strong>Жетысуском</strong>, <strong>Алатауском</strong>, <strong>Наурызбайском</strong> и <strong>Турксибском</strong> районах приезжает за 20–45 минут.
              </p>
              <p>
                Учитываем особенности застройки: от старых панельных домов с алюминиевой проводкой до новых ЖК и коттеджей. Вы получаете работу опытного мастера-<strong>электрика</strong> с прозрачным прайсом. Позвоните нам:{" "}
                <a href="tel:+77055535332" className="text-[#DC2626] font-bold">+7 (705) 553-53-32</a>{" или "}
                <a href="tel:+77074791020" className="text-[#DC2626] font-bold">+7 (707) 479-10-20</a>.
              </p>
              <h3 className="text-[16px] font-bold text-slate-900 pt-2">Цены электрика в Алматы (основные работы)</h3>
              <ul className="space-y-1 text-[13px] text-slate-700 bg-white p-4 rounded-xl border border-slate-100">
                <li className="flex justify-between"><span>Вызов электрика и диагностика</span><strong className="text-[#DC2626]">от 3 500 ₸</strong></li>
                <li className="flex justify-between"><span>Установка люстры / светильника</span><strong className="text-[#DC2626]">от 5 000 ₸</strong></li>
                <li className="flex justify-between"><span>Ремонт люстры (патроны, блоки, пульты)</span><strong className="text-[#DC2626]">от 7 000 ₸</strong></li>
                <li className="flex justify-between"><span>Установка бытовой техники (плита, бойлер)</span><strong className="text-[#DC2626]">от 6 000 ₸</strong></li>
                <li className="flex justify-between"><span>Установка генератора и АВР</span><strong className="text-[#DC2626]">от 25 000 ₸</strong></li>
                <li className="flex justify-between"><span>Сборка электрощита (до 12 модулей)</span><strong className="text-[#DC2626]">от 15 000 ₸</strong></li>
                <li className="flex justify-between"><span>Ремонт и замена проводки</span><strong className="text-[#DC2626]">от 10 000 ₸</strong></li>
              </ul>
            </div>

          </div>

          {/* All 8 Districts of Almaty */}
          <div className="mt-12 pt-10 border-t border-slate-200">
            <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 mb-2 text-center">
              Электрик во всех 8 районах Алматы
            </h3>
            <p className="text-center text-slate-500 text-sm mb-6">
              Выберите ваш район, чтобы посмотреть микрорайоны выезда, время прибытия мастера и цены
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {seoData.districts.map((d) => (
                <Link
                  key={d.id}
                  to={`/elektrik-${d.id}-rayon`}
                  className="bg-white rounded-2xl p-4 border border-slate-200 hover:border-[#DC2626] hover:shadow-md transition-all group flex flex-col"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-bold text-slate-900 text-sm group-hover:text-[#DC2626] transition-colors flex items-center gap-1.5">
                      <MapPin size={15} className="text-[#DC2626] shrink-0" />
                      {d.name}
                    </span>
                    <span className="text-[11px] font-bold text-green-700 bg-green-50 px-2 py-0.5 rounded-full shrink-0">
                      {d.arrivalTime}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                    {d.microdistricts.slice(0, 5).join(", ")}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQPage JSON-LD */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "Сколько стоит вызов электрика в Алматы?", "acceptedAnswer": { "@type": "Answer", "text": "Стоимость вызова электрика начинается от 3 500 ₸. Выезд и диагностика — бесплатно при заказе работ. Точная цена озвучивается до начала работ после осмотра." } },
            { "@type": "Question", "name": "Как быстро приедет мастер?", "acceptedAnswer": { "@type": "Answer", "text": "Мастер приедет в любой район Алматы в течение 30–40 минут после звонка. Работаем круглосуточно, 7 дней в неделю, без выходных и праздников." } },
            { "@type": "Question", "name": "Даёте ли гарантию на электромонтажные работы?", "acceptedAnswer": { "@type": "Answer", "text": "Да, предоставляем официальную письменную гарантию на все виды выполненных электромонтажных работ. Срок согласуется индивидуально в зависимости от вида работ." } },
            { "@type": "Question", "name": "Какие районы Алматы вы обслуживаете?", "acceptedAnswer": { "@type": "Answer", "text": "Обслуживаем все 8 районов: Алатауский, Алмалинский, Ауэзовский, Бостандыкский, Жетысуский, Медеуский, Наурызбайский и Турксибский." } },
            { "@type": "Question", "name": "Можно ли вызвать электрика ночью?", "acceptedAnswer": { "@type": "Answer", "text": "Да! Работаем 24/7, включая ночные часы и праздники. Аварийный выезд — в течение 30 минут." } },
            { "@type": "Question", "name": "Нужно ли убирать после работы самому?", "acceptedAnswer": { "@type": "Answer", "text": "Нет. После завершения всех работ мастер самостоятельно убирает строительный мусор и пыль. Мы оставляем квартиру в чистоте." } }
          ]
        })}
      </script>

      {/* Map Section */}
      <section className="h-[400px] w-full relative">
        <iframe 
          src="https://yandex.ru/map-widget/v1/?ll=76.928610%2C43.238949&z=11" 
          width="100%" 
          height="100%" 
          frameBorder="0" 
          allowFullScreen={true}
          className="absolute inset-0 grayscale contrast-125 opacity-90 sepia-[.2]"
          title="Карта обслуживания электрика в Алматы"
          loading="lazy"
        ></iframe>
      </section>
      
    </div>
  );
};

export default Index;
