import SEO from "../components/SEO";
import { Calendar, User, ArrowLeft, Lightbulb, Phone, AlertTriangle, CheckCircle2, MapPin, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import seoData from "../data/seo-data.json";

const BlogPostLighting = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <SEO
        title="Установка люстры в Алматы: монтаж на натяжной и бетонный потолок — руководство мастера Манаса (2026)"
        description="Как правильно выполняется установка люстры на натяжной потолок, гипсокартон и бетон в Алматы. Схема подключения на 1 и 2 клавиши, выбор крепежа, 5 частых ошибок и цены 2026 года."
        keywords="установка люстры Алматы, повесить люстру на натяжной потолок Алматы, монтаж люстры цена, подключение люстры на двухклавишный выключатель, электрик Алматы"
        canonical="https://manasmaster.kz/blog/lighting"
        ogImage="https://manasmaster.kz/images/blog/chandelier-install-stretch.jpg"
      />

      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": "Установка люстры в Алматы: монтаж на натяжной и бетонный потолок от лица мастера Манаса",
          "description": "Пошаговое техническое руководство по установке люстр в Алматы: крепление тяжёлых люстр, работа с натяжным потолком, схема подключения и цены 2026.",
          "datePublished": "2024-03-15",
          "dateModified": "2026-12-19",
          "author": { "@type": "Person", "name": "Мастер Манас" },
          "publisher": { "@type": "Organization", "name": "Электрик Алматы — Мастер Манас" },
          "image": "https://manasmaster.kz/images/blog/chandelier-install-stretch.jpg",
          "mainEntityOfPage": "https://manasmaster.kz/blog/lighting"
        })}
      </script>

      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <Link to="/blog" className="inline-flex items-center text-gray-500 hover:text-[#DC2626] transition-colors mb-8 group font-medium">
            <ArrowLeft className="mr-2 group-hover:-translate-x-1 transition-transform" size={20} />
            Назад к списку статей
          </Link>

          <article className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
            {/* Фото 1 — Обложка */}
            <div className="h-80 md:h-[450px] relative overflow-hidden">
              <img
                src="/images/blog/chandelier-install-stretch.jpg"
                alt="Установка дизайнерской люстры на натяжной потолок в квартире Алматы"
                title="Установка люстры в Алматы — Мастер Манас"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full">
                <div className="flex flex-wrap gap-3 mb-4">
                  <span className="bg-[#DC2626] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Установка люстры</span>
                  <span className="bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">От лица мастера · 2026</span>
                </div>
                <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
                  Установка люстры в Алматы: как повесить люстру на натяжной, гипсокартонный и бетонный потолок
                </h1>
                <div className="flex flex-wrap items-center gap-6 text-sm text-gray-300 font-medium">
                  <span className="flex items-center gap-2"><Calendar size={18} /> Обновлено: 19 Декабря 2026</span>
                  <span className="flex items-center gap-2"><User size={18} /> Мастер Манас (опыт 15 лет)</span>
                </div>
              </div>
            </div>

            <div className="p-8 md:p-12 lg:px-16 text-gray-700 font-medium leading-relaxed">
              <p className="text-xl text-gray-700 italic border-l-4 border-[#DC2626] pl-6 py-2 mb-8 leading-relaxed">
                Здравствуйте! Меня зовут Манас. Кажется, что повесить люстру — дело на 15 минут. Но на практике я регулярно переделываю работу за «универсалами»: порванные натяжные потолки, падающие дюбели из пустотелой плиты, перепутанные фазы на двухклавишном выключателе и искрящие скрутки меди с алюминием. Ниже — мой честный пошаговый разбор, как должна выполняться безопасная установка люстры.
              </p>

              {/* Содержание */}
              <nav aria-label="Содержание статьи" className="bg-slate-50 border border-slate-200 rounded-2xl p-6 mb-10">
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#DC2626] mb-3">Содержание руководства</div>
                <ol className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm font-semibold text-gray-800">
                  <li><a href="#lt-1" className="hover:text-[#DC2626]">1. Выбор крепежа под тип потолка и вес люстры</a></li>
                  <li><a href="#lt-2" className="hover:text-[#DC2626]">2. Схема подключения (1 и 2 клавиши + заземление)</a></li>
                  <li><a href="#lt-3" className="hover:text-[#DC2626]">3. Пошаговый монтаж люстры (5 этапов)</a></li>
                  <li><a href="#lt-4" className="hover:text-[#DC2626]">4. 5 частых ошибок при установке люстры</a></li>
                  <li><a href="#lt-5" className="hover:text-[#DC2626]">5. Случай из практики в Бостандыкском районе</a></li>
                  <li><a href="#lt-6" className="hover:text-[#DC2626]">6. Цены 2026 года и выезд по районам Алматы</a></li>
                </ol>
              </nav>

              {/* Раздел 1 */}
              <h2 id="lt-1" className="text-2xl font-bold text-gray-900 mt-10 mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#DC2626] text-white text-sm font-extrabold flex items-center justify-center shrink-0">1</span>
                Техническое обоснование: как надёжно закрепить люстру на разном потолке
              </h2>
              <p className="mb-4">
                Главное правило — крепёж подбирается под материал перекрытия и вес светильника. Обычные пластиковые дюбели из комплекта люстры я почти никогда не использую: они не держат вес в рыхлом бетоне и пустотах:
              </p>
              <ul className="space-y-3 mb-6">
                {[
                  "Натяжной потолок: люстра НИКОГДА не крепится к самому полотну. Монтаж идёт строго к закладной платформе через защитное термокольцо. Если закладной нет или люстра весит больше 7 кг — устанавливаю анкерный крюк или шпильки в основную бетонную плиту.",
                  "Бетонная плита с пустотами (панельные дома Алматы): использую металлические анкерные клинья, дюбель-бабочки по бетону или стальной крюк с распорным анкером (выдерживает до 40 кг).",
                  "Гипсокартон (ГКЛ): для лёгких люстр до 3–4 кг подходят металлические дюбели «Молли», а для тяжёлых хрустальных люстр — только крепление на шпильках сквозь ГКЛ в базовое перекрытие.",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 size={20} className="text-green-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Раздел 2: Схема */}
              <h2 id="lt-2" className="text-2xl font-bold text-gray-900 mt-10 mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#DC2626] text-white text-sm font-extrabold flex items-center justify-center shrink-0">2</span>
                Инфографика: правильное подключение люстры на 2 клавиши
              </h2>
              <div className="bg-slate-900 rounded-2xl p-5 md:p-7 my-6 overflow-x-auto shadow-lg">
                <style>{`
                  @keyframes ltFlow { from { stroke-dashoffset: 24; } to { stroke-dashoffset: 0; } }
                  .lt-wire { stroke-dasharray: 6 6; animation: ltFlow 1.2s linear infinite; }
                `}</style>
                <div className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3 text-center">
                  Схема №4 · Подключение люстры к двухклавишному выключателю через клеммы WAGO
                </div>
                <svg viewBox="0 0 760 220" className="w-full min-w-[600px] h-auto" role="img" aria-label="Схема подключения люстры к двухклавишному выключателю">
                  <rect x="20" y="65" width="155" height="90" rx="10" fill="#1e293b" stroke="#fbbf24" strokeWidth="2" />
                  <text x="97" y="95" fill="#fff" fontSize="12" fontWeight="700" textAnchor="middle">Выключатель 2 кл.</text>
                  <text x="97" y="115" fill="#fde68a" fontSize="10" textAnchor="middle">Разрывает ФАЗУ (L)</text>
                  <text x="97" y="133" fill="#cbd5e1" fontSize="10" textAnchor="middle">L1 (группа 1) + L2 (группа 2)</text>

                  <line x1="175" y1="88" x2="290" y2="60" stroke="#ef4444" strokeWidth="2.5" className="lt-wire" />
                  <line x1="175" y1="125" x2="290" y2="125" stroke="#f97316" strokeWidth="2.5" className="lt-wire" />
                  <line x1="175" y1="175" x2="290" y2="175" stroke="#38bdf8" strokeWidth="2" />

                  <rect x="290" y="30" width="175" height="165" rx="12" fill="#334155" stroke="#94a3b8" strokeWidth="1.5" />
                  <text x="377" y="58" fill="#fca5a5" fontSize="11" fontWeight="700" textAnchor="middle">Клемма WAGO · L1</text>
                  <text x="377" y="128" fill="#fdba74" fontSize="11" fontWeight="700" textAnchor="middle">Клемма WAGO · L2</text>
                  <text x="377" y="178" fill="#bae6fd" fontSize="11" fontWeight="700" textAnchor="middle">Общий ноль N + PE</text>

                  <line x1="465" y1="60" x2="545" y2="60" stroke="#ef4444" strokeWidth="2.5" className="lt-wire" />
                  <line x1="465" y1="125" x2="545" y2="125" stroke="#f97316" strokeWidth="2.5" className="lt-wire" />
                  <line x1="465" y1="175" x2="545" y2="175" stroke="#38bdf8" strokeWidth="2" />

                  <rect x="545" y="30" width="195" height="165" rx="12" fill="#dc2626" />
                  <text x="642" y="75" fill="#fff" fontSize="13" fontWeight="800" textAnchor="middle">Люстра (2 режима)</text>
                  <text x="642" y="103" fill="#fee2e2" fontSize="10" textAnchor="middle">• Клавиша 1: мягкий свет</text>
                  <text x="642" y="123" fill="#fee2e2" fontSize="10" textAnchor="middle">• Клавиша 2: яркий свет</text>
                  <text x="642" y="143" fill="#fee2e2" fontSize="10" textAnchor="middle">• Заземление корпуса PE</text>
                </svg>
              </div>

              {/* Фото 2 */}
              <figure className="my-8 group">
                <div className="overflow-hidden rounded-2xl shadow-md border border-gray-100">
                  <img
                    src="/images/services/ustanovka-lyustr.png"
                    alt="Сборка и монтаж дизайнерской люстры в гостиной в Алматы"
                    className="w-full h-72 md:h-80 object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <figcaption className="text-xs text-gray-500 mt-2 text-center">
                  Аккуратная сборка, балансировка подвесов и надёжное подключение к потолочному выводу.
                </figcaption>
              </figure>

              {/* Раздел 3 */}
              <h2 id="lt-3" className="text-2xl font-bold text-gray-900 mt-10 mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#DC2626] text-white text-sm font-extrabold flex items-center justify-center shrink-0">3</span>
                Как я выполняю установку люстры пошагово (5 этапов)
              </h2>
              <div className="space-y-4 mb-8">
                {[
                  { step: "Шаг 1. Сборка люстры и проверка внутренней проводки на полу", text: "Перед подъёмом на потолок проверяю все заводские скрутки и патроны — у недорогих люстр провода внутри нередко бывают недокручены." },
                  { step: "Шаг 2. Обесточивание линии и прозвонка проводов на потолке", text: "Индикатором и мультиметром нахожу, где фаза (L1, L2), где ноль (N) и где земля (PE), чтобы не полагаться на случайные цвета проводов." },
                  { step: "Шаг 3. Монтаж монтажной планки или усиленного крюка", text: "Креплю планку строго по уровню. На натяжном потолке обязательно контролирую целостность термокольца, чтобы полотно не пошло стрелкой." },
                  { step: "Шаг 4. Соединение через клеммы WAGO (включая переход алюминий–медь)", text: "Если в старой квартире с потолка торчит алюминий, соединяю его с медными проводами люстры только через оригинальные клеммы WAGO с пастой — никакого окисления и нагрева." },
                  { step: "Шаг 5. Фиксация декоративной чаши и тест всех режимов", text: "Закрываю корпус, навешиваю хрусталь или плафоны в перчатках (чтобы не оставлять отпечатков) и проверяю все клавиши и пульт." }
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

              {/* Раздел 4: 5 ошибок */}
              <h2 id="lt-4" className="text-2xl font-bold text-gray-900 mt-10 mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#DC2626] text-white text-sm font-extrabold flex items-center justify-center shrink-0">4</span>
                5 частых ошибок при установке люстры (чего НЕ нужно делать)
              </h2>
              <div className="space-y-3.5 mb-8">
                {[
                  { bad: "Ошибка №1. Вешать тяжёлую люстру на стандартные пластиковые дюбели из коробки", why: "Китайские дюбели из комплекта часто вырываются из бетона или штукатурки. Я всегда привожу качественный крепёж с запасом прочности в 5–10 раз." },
                  { bad: "Ошибка №2. Скручивать медный провод люстры со старым алюминием на потолке", why: "Через 6–12 месяцев в месте скрутки появляется нагар, свет начинает мигать, а потом провод отгорает прямо под потолком." },
                  { bad: "Ошибка №3. Резать натяжной потолок без проклейки термокольца", why: "Полотно ПВХ находится в сильном натяжении — малейший надрез без термокольца мгновенно расползается по всей комнате." },
                  { bad: "Ошибка №4. Забыть про заземление металлического корпуса люстры", why: "Если перетрётся внутренний провод в рожке, корпус окажется под фазой. При наличии жилы PE её нужно обязательно подключить к клемме заземления." },
                  { bad: "Ошибка №5. Ставить лампы накаливания вплотную к натяжному потолку", why: "ПВХ-потолок желтеет и провисает при нагреве выше 60 °C. Для натяжных потолков подходят только светодиодные лампы с направленными вниз или вбок плафонами." }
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

              {/* Раздел 5 */}
              <h2 id="lt-5" className="text-2xl font-bold text-gray-900 mt-10 mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#DC2626] text-white text-sm font-extrabold flex items-center justify-center shrink-0">5</span>
                Случай из моей практики в Бостандыкском районе (мкр. Орбита)
              </h2>
              <div className="bg-slate-50 border-l-4 border-slate-800 p-6 rounded-r-2xl mb-8 text-sm text-gray-700 leading-relaxed space-y-3">
                <p>
                  В новой квартире в районе Орбиты заказчики купили большую каскадную хрустальную люстру весом 14 кг, но монтажники натяжных потолков поставили стандартную пластиковую закладную под лёгкий светильник. Если бы люстру прикрутили к ней — вся конструкция рухнула бы вместе с потолком.
                </p>
                <p>
                  Через аккуратное технологическое отверстие под декоративной чашей я установил 2 стальные шпильки М8 на химический анкер прямо в бетонную плиту перекрытия и повесил люстру на независимую несущую платформу. Полотно осталось идеальным, а люстра держится намертво.
                </p>
              </div>

              {/* Раздел 6: Цены и районы */}
              <h2 id="lt-6" className="text-2xl font-bold text-gray-900 mt-10 mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#DC2626] text-white text-sm font-extrabold flex items-center justify-center shrink-0">6</span>
                Цены на установку люстры в Алматы (2026)
              </h2>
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
                      ["Установка стандартной люстры на крюк или планку", "от 5 000 ₸"],
                      ["Установка люстры на натяжной потолок", "от 6 000 ₸"],
                      ["Сборка и монтаж тяжёлой хрустальной / дизайнерской люстры", "от 10 000 ₸"],
                      ["Установка бра / настенного светильника", "от 3 000 ₸"],
                      ["Монтаж трекового светильника или светодиодной ленты", "от 5 000 ₸"],
                    ].map(([name, price], i) => (
                      <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="p-4 text-gray-700">{name}</td>
                        <td className="p-4 text-right font-bold text-[#DC2626]">{price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 md:p-8 my-10">
                <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <MapPin className="text-[#DC2626]" size={22} />
                  Установка люстры в вашем районе Алматы
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {seoData.districts.map((d) => (
                    <Link
                      key={d.id}
                      to={`/uslugi/ustanovka-lyustr/${d.id}`}
                      className="flex items-center justify-between bg-white px-4 py-3 rounded-xl border border-slate-200 hover:border-[#DC2626] hover:text-[#DC2626] text-sm font-semibold text-gray-800 transition-all"
                    >
                      <span>Установка люстры — {d.name}</span>
                      <span className="text-xs text-green-700 font-bold">{d.arrivalTime}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-red-50 border-t border-red-100 p-8 md:p-12 text-center">
              <Lightbulb size={40} className="text-[#DC2626] mx-auto mb-4" />
              <h3 className="text-2xl font-extrabold text-red-700 mb-3">
                Нужна аккуратная установка люстры в Алматы?
              </h3>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Привезу стремянку, перфоратор с пылеуловителем, надёжный крепёж и клеммы WAGO. Повешу ровно, чисто и с гарантией!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-2xl mx-auto">
                <a href="tel:+77055535332" className="inline-flex items-center justify-center px-8 py-4 bg-[#DC2626] text-white font-bold rounded-2xl shadow-xl hover:bg-[#B91C1C] transition-all text-lg flex-1">
                  <Phone size={20} className="mr-2" /> +7 (705) 553-53-32
                </a>
                <a href="tel:+77074791020" className="inline-flex items-center justify-center px-8 py-4 bg-[#DC2626] text-white font-bold rounded-2xl shadow-xl hover:bg-[#B91C1C] transition-all text-lg flex-1">
                  <Phone size={20} className="mr-2" /> +7 (707) 479-10-20
                </a>
              </div>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
};

export default BlogPostLighting;
