import SEO from "../components/SEO";
import { Calendar, User, ArrowLeft, Plug, Phone, AlertTriangle, CheckCircle2, MapPin, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import seoData from "../data/seo-data.json";

const BlogPostAppliances = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <SEO
        title="Установка бытовой техники в Алматы: пошаговое руководство мастера Манаса (2026)"
        description="Как правильно выполняется установка и подключение бытовой техники в Алматы: индукционная плита, духовка, бойлер, стиральная и посудомоечная машины. Техническое обоснование, пошаговая схема от мастера Манаса и выезд по всем районам."
        keywords="установка бытовой техники Алматы, подключение электроплиты Алматы, подключение индукционной плиты, подключение бойлера Алматы, отдельная линия под технику, электрик Алматы"
        canonical="https://manasmaster.kz/blog/appliances"
        ogImage="https://manasmaster.kz/images/blog/appliances.png"
      />

      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": "Установка и подключение бытовой техники в Алматы: пошаговое руководство от мастера Манаса",
          "description": "Подробное техническое руководство от первого лица: как правильно подключить индукционную плиту, духовой шкаф, бойлер и стиральную машину в квартире или доме Алматы.",
          "datePublished": "2024-03-12",
          "dateModified": "2026-12-19",
          "author": { "@type": "Person", "name": "Мастер Манас" },
          "publisher": { "@type": "Organization", "name": "Электрик Алматы — Мастер Манас" },
          "image": "https://manasmaster.kz/images/blog/appliances.png",
          "mainEntityOfPage": "https://manasmaster.kz/blog/appliances"
        })}
      </script>

      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <Link to="/blog" className="inline-flex items-center text-gray-500 hover:text-[#DC2626] transition-colors mb-8 group font-medium">
            <ArrowLeft className="mr-2 group-hover:-translate-x-1 transition-transform" size={20} />
            Назад к списку статей
          </Link>

          <article className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
            {/* Фото 1 — Обложка статьи */}
            <div className="h-80 md:h-[450px] relative overflow-hidden">
              <img
                src="/images/blog/appliances.png"
                alt="Установка и подключение бытовой техники в Алматы — работа мастера Манаса"
                title="Установка бытовой техники в Алматы"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full">
                <div className="flex flex-wrap gap-3 mb-4">
                  <span className="bg-[#DC2626] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Установка бытовой техники</span>
                  <span className="bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">От лица мастера · 2026</span>
                </div>
                <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
                  Установка бытовой техники в Алматы: как я подключаю плиты, духовки и бойлеры по правилам ПУЭ
                </h1>
                <div className="flex flex-wrap items-center gap-6 text-sm text-gray-300 font-medium">
                  <span className="flex items-center gap-2"><Calendar size={18} /> Обновлено: 19 Декабря 2026</span>
                  <span className="flex items-center gap-2"><User size={18} /> Мастер Манас (опыт 15 лет)</span>
                </div>
              </div>
            </div>

            <div className="p-8 md:p-12 lg:px-16 text-gray-700 font-medium leading-relaxed">
              {/* Вступление от первого лица */}
              <p className="text-xl text-gray-700 italic border-l-4 border-[#DC2626] pl-6 py-2 mb-8 leading-relaxed">
                Здравствуйте! Меня зовут Манас, я частный электрик в Алматы с 15-летним стажем. Почти каждую неделю я приезжаю на вызовы, где новая индукционная панель за 300 тысяч тенге сгорела при первом запуске или расплавилась розетка под бойлером. В этой статье я подробно и без воды расскажу, как именно я выполняю установку бытовой техники, почему нельзя экономить на сечении кабеля и какие этапы проверки гарантируют вам безопасность и сохранение заводской гарантии.
              </p>

              {/* Содержание статьи (нумерованная навигация) */}
              <nav aria-label="Содержание статьи" className="bg-slate-50 border border-slate-200 rounded-2xl p-6 mb-10">
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#DC2626] mb-3">
                  Содержание руководства
                </div>
                <ol className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm font-semibold text-gray-800">
                  <li><a href="#sec-1" className="hover:text-[#DC2626] transition-colors">1. Техническое обоснование и расчёт тока</a></li>
                  <li><a href="#sec-2" className="hover:text-[#DC2626] transition-colors">2. Инфографика: схема подключения от щитка</a></li>
                  <li><a href="#sec-3" className="hover:text-[#DC2626] transition-colors">3. Таблица подбора кабеля, автоматов и УЗО</a></li>
                  <li><a href="#sec-4" className="hover:text-[#DC2626] transition-colors">4. Пошаговый алгоритм моей работы (6 шагов)</a></li>
                  <li><a href="#sec-5" className="hover:text-[#DC2626] transition-colors">5. 5 главных ошибок: чего НЕ нужно делать</a></li>
                  <li><a href="#sec-6" className="hover:text-[#DC2626] transition-colors">6. Случай из практики и цены 2026 года</a></li>
                </ol>
              </nav>

              {/* Раздел 1: Техническое обоснование */}
              <h2 id="sec-1" className="text-2xl font-bold text-gray-900 mt-10 mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#DC2626] text-white text-sm font-extrabold flex items-center justify-center shrink-0">1</span>
                Техническое обоснование: почему обычная розетка не выдерживает мощную технику
              </h2>
              <p className="mb-4">
                Давайте начнём с простой физики, которую обязан знать каждый мастер. Обычная бытовая розетка в квартире рассчитана на номинальный ток <strong>16 ампер</strong>. По формуле мощности <strong>P = U × I</strong> (220 В × 16 А) максимальная нагрузка на всю розеточную линию составляет <strong>3,5 кВт</strong>. И это — предельный кратковременный максимум, а при длительной работе (2–3 часа подряд) контакты начинают греться уже при 2,5–3 кВт.
              </p>
              <p className="mb-4">
                Теперь посмотрим на реальную мощность современной техники, которую я подключаю в квартирах и домах Алматы:
              </p>
              <ul className="space-y-2.5 mb-6">
                {[
                  "Индукционная или электрическая варочная панель — 6,5–7,4 кВт (рабочий ток до 32–34 А при 220 В)",
                  "Электрический духовой шкаф — 2,8–3,6 кВт (ток до 16 А)",
                  "Накопительный бойлер (водонагреватель) — 1,5–2,5 кВт, проточный — от 5 до 8 кВт",
                  "Стиральная и посудомоечная машины в режиме нагрева воды — 2,0–2,4 кВт каждая",
                  "Зимние масляные обогреватели и конвекторы — 1,5–2,5 кВт при непрерывной работе часами",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 size={20} className="text-green-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mb-6">
                Если посадить духовку и посудомойку на один старый кабель или воткнуть мощный прибор через тройник, ток в жилах превысит допустимый. В лучшем случае выбьет автомат. В худшем — особенно в панельных домах Ауэзовского, Алмалинского и Бостандыкского районов со старой алюминиевой проводкой — оплавится изоляция в распределительной коробке или загорится розетка за кухонным гарнитуром.
              </p>

              {/* Фото 2 — Уникальное фото подключения индукционной плиты */}
              <figure className="my-8 group">
                <div className="overflow-hidden rounded-2xl shadow-md border border-gray-100">
                  <img
                    src="/images/blog/appliance-induction-wiring.jpg"
                    alt="Подключение медного кабеля с наконечниками НШВИ к 5-контактному клеммнику индукционной плиты"
                    className="w-full h-72 md:h-96 object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <figcaption className="text-xs text-gray-500 mt-2.5 text-center">
                  Фото 1. Подключение медного кабеля с обжатыми наконечниками НШВИ к клеммнику индукционной варочной панели с проверкой перемычек и замером мультиметром.
                </figcaption>
              </figure>

              {/* Быстрая визуальная памятка (для тех, кто просматривает страницу глазами) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-8">
                <div className="bg-emerald-50/80 border border-emerald-200 rounded-2xl p-5 hover:shadow-md transition-shadow">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-700 mb-2">✅ Как делаю я (правильно)</div>
                  <ul className="space-y-1.5 text-sm text-emerald-950">
                    <li>• Отдельная медная линия ВВГнг-LS от щита</li>
                    <li>• Обжим многожильных проводов гильзами НШВИ</li>
                    <li>• Реле напряжения + УЗО 10 мА для ванной</li>
                    <li>• Проверка напряжения и токов под нагрузкой</li>
                  </ul>
                </div>
                <div className="bg-red-50/80 border border-red-200 rounded-2xl p-5 hover:shadow-md transition-shadow">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-red-700 mb-2">❌ Как нельзя делать (опасно)</div>
                  <ul className="space-y-1.5 text-sm text-red-950">
                    <li>• Включать духовку и бойлер через тройник/удлинитель</li>
                    <li>• Ставить автомат 25 А на тонкий кабель 2,5 мм²</li>
                    <li>• Делать «зануление» в розетке старого дома</li>
                    <li>• Подключать индукцию «по цветам» без замера фаз</li>
                  </ul>
                </div>
              </div>

              {/* Раздел 2: Визуальная инфографика и анимированная схема подключения */}
              <h2 id="sec-2" className="text-2xl font-bold text-gray-900 mt-10 mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#DC2626] text-white text-sm font-extrabold flex items-center justify-center shrink-0">2</span>
                Инфографика: правильная схема подключения мощной техники от электрощита
              </h2>
              <p className="mb-5">
                Чтобы было наглядно понятно, как я строю защиту в квартире или частном доме, посмотрите на анимированную схему ниже. Обратите внимание: каждый энергоёмкий прибор идёт <strong>отдельной линией</strong> через свой автомат и защищён реле напряжения от скачков 380 В.
              </p>
              <div className="bg-slate-900 rounded-2xl p-5 md:p-7 my-6 overflow-x-auto shadow-lg">
                <style>{`
                  @keyframes flowCurrent {
                    from { stroke-dashoffset: 24; }
                    to { stroke-dashoffset: 0; }
                  }
                  .wire-flow {
                    stroke-dasharray: 6 6;
                    animation: flowCurrent 1.2s linear infinite;
                  }
                  @keyframes relayPulse {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0.45; }
                  }
                  .relay-led {
                    animation: relayPulse 1.8s ease-in-out infinite;
                  }
                `}</style>
                <div className="text-xs font-bold uppercase tracking-wider text-red-400 mb-3 text-center flex items-center justify-center gap-2">
                  <span className="inline-block w-2 h-2 rounded-full bg-green-400 relay-led"></span>
                  Схема №1 · Живая схема распределения силовых линий в квартире (Мастер Манас, Алматы)
                </div>
                <svg viewBox="0 0 760 285" className="w-full min-w-[600px] h-auto" role="img" aria-label="Анимированная схема подключения бытовой техники от электрощита: вводной автомат, реле напряжения, УЗО и отдельные линии на плиту, духовку и бойлер">
                  {/* Вводной блок */}
                  <rect x="15" y="100" width="125" height="70" rx="10" fill="#1e293b" stroke="#f87171" strokeWidth="2" />
                  <text x="77" y="128" fill="#ffffff" fontSize="12" fontWeight="700" textAnchor="middle">Ввод 220/380 В</text>
                  <text x="77" y="148" fill="#cbd5e1" fontSize="10" textAnchor="middle">Вводной автомат</text>
                  <text x="77" y="162" fill="#f87171" fontSize="10" fontWeight="700" textAnchor="middle">40 А / 50 А</text>

                  {/* Анимированная линия 1 */}
                  <line x1="140" y1="135" x2="180" y2="135" stroke="#fbbf24" strokeWidth="2.5" className="wire-flow" />

                  {/* Реле напряжения */}
                  <rect x="185" y="100" width="135" height="70" rx="10" fill="#1e293b" stroke="#fbbf24" strokeWidth="2" />
                  <circle cx="305" cy="114" r="4" fill="#4ade80" className="relay-led" />
                  <text x="252" y="127" fill="#ffffff" fontSize="12" fontWeight="700" textAnchor="middle">Реле напряжения</text>
                  <text x="252" y="145" fill="#fde68a" fontSize="10" fontWeight="700" textAnchor="middle">224 В · Норма</text>
                  <text x="252" y="160" fill="#cbd5e1" fontSize="10" textAnchor="middle">Отсечка &gt;250 В</text>

                  {/* Разветвление на 3 ветки */}
                  <line x1="320" y1="135" x2="365" y2="135" stroke="#94a3b8" strokeWidth="2" />
                  <line x1="365" y1="45" x2="365" y2="225" stroke="#94a3b8" strokeWidth="2" />

                  {/* Ветка 1: Индукционная плита */}
                  <line x1="365" y1="45" x2="400" y2="45" stroke="#ef4444" strokeWidth="2.5" className="wire-flow" />
                  <rect x="400" y="15" width="155" height="60" rx="8" fill="#334155" stroke="#ef4444" strokeWidth="1.5" />
                  <text x="477" y="38" fill="#ffffff" fontSize="11" fontWeight="700" textAnchor="middle">Автомат 32 А + УЗО 30 мА</text>
                  <text x="477" y="56" fill="#fca5a5" fontSize="10" textAnchor="middle">Кабель ВВГнг-LS 3×6 мм²</text>
                  <line x1="555" y1="45" x2="585" y2="45" stroke="#ef4444" strokeWidth="2.5" className="wire-flow" />
                  <rect x="585" y="15" width="160" height="60" rx="8" fill="#dc2626" />
                  <text x="665" y="40" fill="#ffffff" fontSize="12" fontWeight="700" textAnchor="middle">Индукционная плита</text>
                  <text x="665" y="57" fill="#fee2e2" fontSize="10" textAnchor="middle">Розетка 32 А / КЛК-5С</text>

                  {/* Ветка 2: Духовой шкаф */}
                  <line x1="365" y1="135" x2="400" y2="135" stroke="#38bdf8" strokeWidth="2.5" className="wire-flow" />
                  <rect x="400" y="105" width="155" height="60" rx="8" fill="#334155" stroke="#38bdf8" strokeWidth="1.5" />
                  <text x="477" y="128" fill="#ffffff" fontSize="11" fontWeight="700" textAnchor="middle">Автомат 16 А + УЗО 30 мА</text>
                  <text x="477" y="146" fill="#bae6fd" fontSize="10" textAnchor="middle">Кабель ВВГнг-LS 3×2,5 мм²</text>
                  <line x1="555" y1="135" x2="585" y2="135" stroke="#38bdf8" strokeWidth="2.5" className="wire-flow" />
                  <rect x="585" y="105" width="160" height="60" rx="8" fill="#0284c7" />
                  <text x="665" y="130" fill="#ffffff" fontSize="12" fontWeight="700" textAnchor="middle">Духовка / Посудомойка</text>
                  <text x="665" y="147" fill="#e0f2fe" fontSize="10" textAnchor="middle">Розетка 16 А с PE</text>

                  {/* Ветка 3: Бойлер / Стиральная машина */}
                  <line x1="365" y1="225" x2="400" y2="225" stroke="#4ade80" strokeWidth="2.5" className="wire-flow" />
                  <rect x="400" y="195" width="155" height="60" rx="8" fill="#334155" stroke="#4ade80" strokeWidth="1.5" />
                  <text x="477" y="218" fill="#ffffff" fontSize="11" fontWeight="700" textAnchor="middle">Дифавтомат 16 А / 10 мА</text>
                  <text x="477" y="236" fill="#bbf7d0" fontSize="10" textAnchor="middle">Тип А · ВВГнг-LS 3×2,5 мм²</text>
                  <line x1="555" y1="225" x2="585" y2="225" stroke="#4ade80" strokeWidth="2.5" className="wire-flow" />
                  <rect x="585" y="195" width="160" height="60" rx="8" fill="#16a34a" />
                  <text x="665" y="220" fill="#ffffff" fontSize="12" fontWeight="700" textAnchor="middle">Бойлер / Стиралка</text>
                  <text x="665" y="237" fill="#dcfce7" fontSize="10" textAnchor="middle">Влагозащита IP44</text>
                </svg>
              </div>

              {/* Раздел 3: Подбор кабеля и автоматики */}
              <h2 id="sec-3" className="text-2xl font-bold text-gray-900 mt-10 mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#DC2626] text-white text-sm font-extrabold flex items-center justify-center shrink-0">3</span>
                Какой кабель, автомат и УЗО я ставлю для каждого прибора
              </h2>
              <p className="mb-4">
                По нормам ПУЭ (Правила устройства электроустановок) для любой стационарной техники мощностью от 2 кВт прокладывается <strong>отдельная выделенная медная линия кабелем ВВГнг(А)-LS</strong> (негорючий, с пониженным дымовыделением) напрямую от электрощита. Вот моя рабочая таблица подбора:
              </p>
              <div className="overflow-x-auto mb-8">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="bg-red-50">
                      <th className="text-left p-4 font-bold text-gray-900 rounded-tl-lg">Бытовая техника</th>
                      <th className="text-center p-4 font-bold text-gray-900">Кабель (медь)</th>
                      <th className="text-center p-4 font-bold text-gray-900">Автомат</th>
                      <th className="text-right p-4 font-bold text-gray-900 rounded-tr-lg">Дифзащита и розетка</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["Индукционная плита (220 В)", "ВВГнг-LS 3×6 мм²", "32 А (хар-ка C)", "УЗО 40 А / 30 мА + силовая 32 А или КЛК-5С"],
                      ["Индукционная плита (380 В)", "ВВГнг-LS 5×2,5–4 мм²", "3P 16–25 А", "УЗО 3P+N 30 мА + клеммник КЛК-5С"],
                      ["Духовой шкаф", "ВВГнг-LS 3×2,5 мм²", "16 А", "УЗО 30 мА + розетка с заземлением"],
                      ["Бойлер и стиральная машина", "ВВГнг-LS 3×2,5 мм²", "16 А", "Дифавтомат 10 мА (тип А) + розетка IP44"],
                      ["Посудомоечная машина", "ВВГнг-LS 3×2,5 мм²", "16 А", "УЗО 30 мА (тип А) + розетка вне зоны слива"],
                      ["Кондиционер (сплит-система)", "ВВГнг-LS 3×2,5 мм²", "16–20 А (хар-ка C)", "Отдельная линия на щиток"],
                    ].map(([device, cable, amp, protection], i) => (
                      <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="p-4 text-gray-800 font-semibold">{device}</td>
                        <td className="p-4 text-center text-gray-600">{cable}</td>
                        <td className="p-4 text-center font-bold text-blue-600">{amp}</td>
                        <td className="p-4 text-right text-gray-600">{protection}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="bg-amber-50 border-l-4 border-amber-500 p-6 rounded-r-2xl my-8">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="text-amber-600 shrink-0 mt-1" size={22} />
                  <p className="m-0 font-medium text-amber-950 text-sm">
                    <strong>Важная тонкость по индукционным панелям:</strong> на обратной стороне корпуса почти всегда есть 5 клемм и медные перемычки. Если квартира подключена на 220 В, а перемычки стоят под 380 В — будет работать только половина конфорок. А если наоборот — при 380 В оставить перемычку от 220 В, силовой модуль сгорит с хлопком в первую же секунду. Такой ремонт по гарантии не принимают!
                  </p>
                </div>
              </div>

              {/* Фото 3 — Уникальное фото электрощита с реле напряжения 224 В */}
              <figure className="my-8 group">
                <div className="overflow-hidden rounded-2xl shadow-md border border-gray-100">
                  <img
                    src="/images/blog/appliance-panel-relay.jpg"
                    alt="Современный электрощит с автоматами, УЗО и цифровым реле напряжения 224 В"
                    className="w-full h-72 md:h-96 object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <figcaption className="text-xs text-gray-500 mt-2.5 text-center">
                  Фото 2. Сборка щитка для мощной техники: отдельные автоматы, УЗО и реле контроля напряжения (224 В), защищающее электронику от скачков.
                </figcaption>
              </figure>

              {/* Раздел 4: Пошаговая технология работы */}
              <h2 id="sec-4" className="text-2xl font-bold text-gray-900 mt-10 mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#DC2626] text-white text-sm font-extrabold flex items-center justify-center shrink-0">4</span>
                Как проходит установка бытовой техники: мой пошаговый алгоритм
              </h2>
              <p className="mb-6">
                Когда вы вызываете меня на дом, я никогда не подключаю прибор «на глазок». Работа всегда идёт по строгому регламенту из 6 шагов:
              </p>
              <div className="space-y-4 mb-8">
                {[
                  {
                    step: "Шаг 1. Диагностика щитка и замера напряжения",
                    text: "Мультиметром измеряю реальное напряжение в сети (норма 220–230 В), проверяю наличие рабочего контура заземления (PE) и оцениваю состояние вводного автомата. В новостройках Алматы часто приходится подтягивать ослабленные клеммы от застройщика."
                  },
                  {
                    step: "Шаг 2. Проверка существующей линии или прокладка новой",
                    text: "Определяю реальное сечение провода штангенциркулем. Если кабель тонкий или алюминиевый — прокладываю отдельную медную линию ВВГнг-LS от щитка аккуратно в кабель-канале, за плинтусом или в штробе (по согласованию с вами)."
                  },
                  {
                    step: "Шаг 3. Монтаж защиты в электрощите",
                    text: "Устанавливаю на DIN-рейку индивидуальный автомат нужного номинала (Schneider Electric, Hager или ABB) и УЗО/дифавтомат. Для влажных зон (бойлер, стиральная машина) обязательно ставлю УЗО 10 мА типа А."
                  },
                  {
                    step: "Шаг 4. Правильное подключение клеммника и обжим жил",
                    text: "Если кабель многожильный (ПВС или КГ), я обязательно обжимаю концы наконечниками НШВИ пресс-клещами — никогда не зажимаю «лохматую» медь под винт, иначе контакт со временем ослабнет и начнёт греться. Выставляю схему перемычек строго по паспорту прибора."
                  },
                  {
                    step: "Шаг 5. Установка силовой розетки или клеммной коробки",
                    text: "Для встраиваемых панелей и духовок, где за мебелью мало глубины, рекомендую стационарную коробку КЛК-5С: она компактная и исключает нагрев вилки. Для бойлеров в ванной — только влагозащищённые розетки IP44 на безопасном удалении от воды."
                  },
                  {
                    step: "Шаг 6. Тестовый запуск под нагрузкой и инструктаж",
                    text: "Включаю технику на максимальный режим (все конфорки плиты или нагрев бойлера), замеряю токовыми клещами реальный ток потребления и проверяю кнопку «TEST» на УЗО. После работы убираю пыль и показываю вам, какой автомат в щите отвечает за новый прибор."
                  }
                ].map((item, i) => (
                  <div key={i} className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                    <h3 className="font-bold text-gray-900 text-base mb-2 flex items-center gap-2">
                      <ShieldCheck size={18} className="text-[#DC2626] shrink-0" />
                      {item.step}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>

              {/* Фото 4 и 5 — Галерея: Бойлер с IP44 + Замер мультиметром 230.4 В у духовки */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
                <figure className="group">
                  <div className="overflow-hidden rounded-2xl shadow-md border border-gray-100">
                    <img
                      src="/images/blog/appliance-boiler-ip44.jpg"
                      alt="Правильное подключение электрического бойлера в ванной через влагозащищённую розетку IP44"
                      className="w-full h-64 object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <figcaption className="text-xs text-gray-500 mt-2 text-center">
                    Фото 3. Бойлер в ванной: влагозащищённая розетка IP44 с крышкой и аккуратный ввод кабеля.
                  </figcaption>
                </figure>
                <figure className="group">
                  <div className="overflow-hidden rounded-2xl shadow-md border border-gray-100">
                    <img
                      src="/images/blog/appliance-oven-test.jpg"
                      alt="Проверка силовой розетки для встроенного духового шкафа цифровым мультиметром 230,4 В"
                      className="w-full h-64 object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <figcaption className="text-xs text-gray-500 mt-2 text-center">
                    Фото 4. Контрольный замер напряжения (230,4 В) и заземления перед запуском духового шкафа.
                  </figcaption>
                </figure>
              </div>

              {/* Раздел 5: Ошибки — чего НЕ нужно делать */}
              <h2 id="sec-5" className="text-2xl font-bold text-gray-900 mt-10 mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#DC2626] text-white text-sm font-extrabold flex items-center justify-center shrink-0">5</span>
                5 главных ошибок: чего точно НЕ нужно делать (из моего 15-летнего опыта)
              </h2>
              <p className="mb-5">
                Честно говоря, больше всего мне жаль, когда люди тратят немалые деньги на ремонт и технику, а потом всё портят мелкой ошибкой при подключении. Вот антирейтинг из 5 вещей, которые я вижу на объектах в Алматы чаще всего:
              </p>
              <div className="space-y-3.5 mb-8">
                {[
                  {
                    bad: "Ошибка №1. Включать духовку, бойлер или обогреватель через тройник или дешёвый удлинитель",
                    why: "Внутри дешёвых «пилотов» часто стоит провод сечением 0,75 мм² и тонкие латунные пластины. При нагрузке 2–3 кВт они нагреваются до плавления за 20–30 минут. Мощная техника должна идти только напрямую в розетку или клеммник."
                  },
                  {
                    bad: "Ошибка №2. Ставить «автомат помощнее» (25 А вместо 16 А), если старый выбивает",
                    why: "Автомат защищает кабель, а не прибор. Если на кабель 2,5 мм² поставить 25 А, он перестанет выбивать — но провод начнёт плавиться прямо внутри стены."
                  },
                  {
                    bad: "Ошибка №3. Делать «зануление» в розетке старого дома без земли",
                    why: "Некоторые горе-мастера ставят перемычку между нулём и заземляющим контактом розетки. При отгорании нуля в подъездном щите на корпусе вашей стиральной машины или бойлера мгновенно окажется смертельно опасное напряжение 220 В."
                  },
                  {
                    bad: "Ошибка №4. Ставить розетку прямо за корпусом посудомойки или под сифоном раковины",
                    why: "При малейшей протечке шланга вода попадает прямо в розетку, а чтобы выдернуть вилку, придётся вытаскивать всю встроенную технику. Розетку я всегда выношу в соседний шкафчик на высоте 30–50 см от пола."
                  },
                  {
                    bad: "Ошибка №5. Скручивать многожильный провод без наконечников или соединять медь с алюминием напрямую",
                    why: "Такой контакт через полгода окисляется, начинает трещать и греться. Я использую только обжим гильзами НШВИ и правильные клеммники."
                  }
                ].map((err, i) => (
                  <div key={i} className="bg-red-50/70 border border-red-100 rounded-2xl p-5">
                    <div className="font-bold text-[#B91C1C] text-sm mb-1.5 flex items-start gap-2">
                      <AlertTriangle size={18} className="shrink-0 mt-0.5" />
                      <span>{err.bad}</span>
                    </div>
                    <p className="text-sm text-gray-700 leading-relaxed pl-6">{err.why}</p>
                  </div>
                ))}
              </div>

              {/* Раздел 6: Личный случай из практики и цены */}
              <h2 id="sec-6" className="text-2xl font-bold text-gray-900 mt-10 mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#DC2626] text-white text-sm font-extrabold flex items-center justify-center shrink-0">6</span>
                Случай из моей практики в Алматы и актуальные цены 2026 года
              </h2>
              <div className="bg-slate-50 border-l-4 border-slate-800 p-6 rounded-r-2xl mb-8 text-sm text-gray-700 leading-relaxed space-y-3">
                <p>
                  Недавно меня вызвали в новостройку в Бостандыкском районе (район Розыбакиева): хозяева купили новую индукционную панель Bosch, и мебельщики предложили «заодно подключить её за 5 тысяч». Хорошо, что заказчик решил перестраховаться и вызвал электрика.
                </p>
                <p>
                  Когда я открыл клеммную коробку и прозвонил кабель от щитка, выяснилось, что застройщик завёл <strong>трёхфазный кабель (380 В)</strong>, но цвета жил были перепутаны — на синем проводе вместо нуля сидела вторая фаза! Если бы подключили по цветам без замера мультиметром, на плату пришло бы 380 вольт, и панель сгорела бы в первую же секунду.
                </p>
                <p>
                  Я перемаркировал жилы, правильно выставил перемычки, поставил в щите реле контроля напряжения и дифавтомат, и запустил панель на полную мощность. Хозяин остался спокоен за технику и сохранил заводскую гарантию.
                </p>
              </div>

              <h3 className="text-xl font-bold text-gray-900 mt-8 mb-4">
                Стоимость установки бытовой техники в Алматы (2026)
              </h3>
              <p className="mb-4">
                Итоговую стоимость я всегда называю до начала работ после осмотра — никаких «сюрпризов» в конце. Выезд по городу входит в стоимость заказа:
              </p>
              <div className="overflow-x-auto mb-8">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="bg-red-50">
                      <th className="text-left p-4 font-bold text-gray-900 rounded-tl-lg">Вид работы</th>
                      <th className="text-right p-4 font-bold text-gray-900 rounded-tr-lg">Стоимость</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["Подключение индукционной или электрической плиты (на готовую линию)", "от 8 000 ₸"],
                      ["Подключение духового шкафа", "от 6 000 ₸"],
                      ["Прокладка отдельной силовой линии от щита для плиты/духовки", "от 12 000 ₸"],
                      ["Установка и подключение бойлера (автомат + УЗО + розетка)", "от 10 000 ₸"],
                      ["Подключение стиральной, сушильной или посудомоечной машины", "от 5 000 ₸"],
                      ["Подключение кондиционера / сплит-системы к щитку", "от 8 000 ₸"],
                    ].map(([name, price], i) => (
                      <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="p-4 text-gray-700">{name}</td>
                        <td className="p-4 text-right font-bold text-[#DC2626]">{price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Раздел 5: Гео-привязка по всем 8 районам Алматы */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 md:p-8 my-10">
                <h2 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <MapPin className="text-[#DC2626]" size={22} />
                  Установка бытовой техники в вашем районе Алматы
                </h2>
                <p className="text-sm text-gray-600 mb-5">
                  Я выезжаю во все 8 районов города за 20–45 минут со своим инструментом, кабелем и клеммами. Выберите свой район, чтобы посмотреть время выезда и условия:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {seoData.districts.map((d) => (
                    <Link
                      key={d.id}
                      to={`/uslugi/podkluchenie-tehniki/${d.id}`}
                      className="flex items-center justify-between bg-white px-4 py-3 rounded-xl border border-slate-200 hover:border-[#DC2626] hover:text-[#DC2626] text-sm font-semibold text-gray-800 transition-all"
                    >
                      <span>Установка бытовой техники — {d.name}</span>
                      <span className="text-xs text-green-700 font-bold">{d.arrivalTime}</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* FAQ */}
              <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-6">Частые вопросы, которые мне задают клиенты</h2>
              <div className="space-y-4 mb-8">
                {[
                  {
                    q: "Можно ли подключить варочную панель и духовку на один кабель 3×6 мм²?",
                    a: "Да, если линия проложена медным кабелем 3×6 мм² и защищена автоматом 32 А, я могу разделить её на кухне через силовой мини-бокс с отдельным автоматом 16 А на духовку и клеммником на панель. Но просто скручивать два прибора под одну розетку нельзя."
                  },
                  {
                    q: "В моём доме нет заземления (старый фонд). Что делать с бойлером и стиралкой?",
                    a: "Ни в коем случае не делайте «зануление» в розетке — при обрыве нуля на корпусе сразу появится 220 В! В старом фонде я обязательно ставлю чувствительное УЗО 10 мА или 30 мА: оно мгновенно обесточит прибор при малейшей утечке тока на корпус, даже без контура заземления."
                  },
                  {
                    q: "Нужно ли мне самому покупать кабель, вилку и автоматы?",
                    a: "Не обязательно. По телефону мы уточним модель техники и расстояние до щитка — я приеду со всем необходимым сертифицированным материалом (кабель ГОСТ, автоматы, клеммники, наконечники) и предоставлю чеки."
                  }
                ].map((faq, i) => (
                  <div key={i} className="bg-gray-50 rounded-2xl p-6">
                    <h3 className="font-bold text-gray-900 mb-2">{faq.q}</h3>
                    <p className="text-gray-600 text-sm">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA — Телефоны мастера Манаса */}
            <div className="bg-red-50 border-t border-red-100 p-8 md:p-12 text-center">
              <Plug size={40} className="text-[#DC2626] mx-auto mb-4" />
              <h3 className="text-2xl font-extrabold text-red-700 mb-3">
                Нужна грамотная установка бытовой техники в Алматы?
              </h3>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Позвоните мне напрямую или напишите в WhatsApp — проконсультирую по вашей технике, назову точную стоимость и приеду в удобное время 24/7.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-2xl mx-auto">
                <a href="tel:+77055535332" className="inline-flex items-center justify-center px-8 py-4 bg-[#DC2626] text-white font-bold rounded-2xl shadow-xl hover:bg-[#B91C1C] transition-all text-lg flex-1">
                  <Phone size={20} className="mr-2" /> +7 (705) 553-53-32
                </a>
                <a href="tel:+77074791020" className="inline-flex items-center justify-center px-8 py-4 bg-[#DC2626] text-white font-bold rounded-2xl shadow-xl hover:bg-[#B91C1C] transition-all text-lg flex-1">
                  <Phone size={20} className="mr-2" /> +7 (707) 479-10-20
                </a>
              </div>
              <div className="mt-4">
                <a
                  href="https://wa.me/77055535332"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 py-3 bg-[#25D366] hover:bg-[#1fb858] text-white font-bold rounded-xl transition-all text-sm"
                >
                  💬 Написать мастеру Манасу в WhatsApp
                </a>
              </div>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
};

export default BlogPostAppliances;
