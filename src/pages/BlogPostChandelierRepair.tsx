import SEO from "../components/SEO";
import { Calendar, User, ArrowLeft, Lightbulb, Phone, AlertTriangle, CheckCircle2, MapPin, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import seoData from "../data/seo-data.json";

const BlogPostChandelierRepair = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <SEO
        title="Ремонт люстры в Алматы: замена LED-драйвера, блока пульта и патронов — советы мастера Манаса (2026)"
        description="Не включается светодиодная или хрустальная люстра с пультом? Мастер Манас подробно рассказывает, как проходит ремонт люстры на дому в Алматы: диагностика, схема замены драйвера, 5 ошибок и цены 2026."
        keywords="ремонт люстры Алматы, ремонт светодиодной люстры с пультом, замена драйвера люстры Алматы, ремонт блока управления люстры, электрик ремонт люстр"
        canonical="https://manasmaster.kz/blog/remont-lustry"
        ogImage="https://manasmaster.kz/images/blog/chandelier-repair-driver.jpg"
      />

      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": "Ремонт люстры в Алматы: как я восстанавливаю светодиодные и хрустальные люстры на дому",
          "description": "Пошаговое руководство от лица мастера Манаса: почему перегорают LED-драйверы и контроллеры пультов, как проходит ремонт люстры за 1 визит и сколько это стоит.",
          "datePublished": "2026-12-19",
          "dateModified": "2026-12-19",
          "author": { "@type": "Person", "name": "Мастер Манас" },
          "publisher": { "@type": "Organization", "name": "Электрик Алматы — Мастер Манас" },
          "image": "https://manasmaster.kz/images/blog/chandelier-repair-driver.jpg",
          "mainEntityOfPage": "https://manasmaster.kz/blog/remont-lustry"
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
                src="/images/blog/chandelier-repair-driver.jpg"
                alt="Ремонт светодиодной люстры: замена сгоревшего LED-драйвера и блока пульта в Алматы"
                title="Ремонт люстры в Алматы — Мастер Манас"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full">
                <div className="flex flex-wrap gap-3 mb-4">
                  <span className="bg-[#DC2626] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Ремонт люстры</span>
                  <span className="bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">От лица мастера · 2026</span>
                </div>
                <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
                  Ремонт люстры в Алматы: почему не спешить покупать новую и как я чиню LED-люстры за 1 визит
                </h1>
                <div className="flex flex-wrap items-center gap-6 text-sm text-gray-300 font-medium">
                  <span className="flex items-center gap-2"><Calendar size={18} /> 19 Декабря 2026</span>
                  <span className="flex items-center gap-2"><User size={18} /> Мастер Манас (опыт 15 лет)</span>
                </div>
              </div>
            </div>

            <div className="p-8 md:p-12 lg:px-16 text-gray-700 font-medium leading-relaxed">
              <p className="text-xl text-gray-700 italic border-l-4 border-[#DC2626] pl-6 py-2 mb-8 leading-relaxed">
                Здравствуйте! Я — мастер-электрик Манас. Современные светодиодные и дизайнерские люстры в Алматы стоят от 50 до 300 тысяч тенге, но ломаются часто из-за одной детали ценой в несколько тысяч — LED-драйвера, блока радиопульта или подгоревшего патрона. В 90% случаев люстру не нужно выбрасывать: я ремонтирую её прямо у вас дома за 40–60 минут. Расскажу, как устроена диагностика и чего точно не стоит делать самому.
              </p>

              {/* Содержание */}
              <nav aria-label="Содержание статьи" className="bg-slate-50 border border-slate-200 rounded-2xl p-6 mb-10">
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#DC2626] mb-3">Содержание руководства</div>
                <ol className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm font-semibold text-gray-800">
                  <li><a href="#ch-1" className="hover:text-[#DC2626]">1. 4 типовые поломки современных люстр</a></li>
                  <li><a href="#ch-2" className="hover:text-[#DC2626]">2. Инфографика: устройство и диагностика LED-люстры</a></li>
                  <li><a href="#ch-3" className="hover:text-[#DC2626]">3. Пошаговый ремонт люстры (5 этапов)</a></li>
                  <li><a href="#ch-4" className="hover:text-[#DC2626]">4. 5 ошибок при попытке починить люстру самому</a></li>
                  <li><a href="#ch-5" className="hover:text-[#DC2626]">5. Случай из моей практики в Ауэзовском районе</a></li>
                  <li><a href="#ch-6" className="hover:text-[#DC2626]">6. Цены 2026 года и выезд по районам Алматы</a></li>
                </ol>
              </nav>

              {/* Раздел 1 */}
              <h2 id="ch-1" className="text-2xl font-bold text-gray-900 mt-10 mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#DC2626] text-white text-sm font-extrabold flex items-center justify-center shrink-0">1</span>
                Почему перестала гореть люстра: 4 главные причины по моему опыту
              </h2>
              <ul className="space-y-3 mb-6">
                {[
                  "Сгорел LED-драйвер (блок питания) — самая частая поломка в Алматы из-за перепадов напряжения. Люстра либо полностью гаснет, либо начинает тускло мигать с частотой 1–2 раза в секунду.",
                  "Вышел из строя контроллер пульта дистанционного управления — свет не реагирует на пульт или включается только один режим (например, синяя подсветка без основного света).",
                  "Перегорели отдельные светодиодные ленты или модули — один «рожок» или кольцо не горит, а остальные работают нормально.",
                  "Окислились или подгорели патроны и внутренняя проводка (в классических и хрустальных люстрах) — лампочки мигают, пахнет горелым пластиком или выбивает автомат при включении.",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 size={20} className="text-green-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Раздел 2: Анимированная схема диагностики */}
              <h2 id="ch-2" className="text-2xl font-bold text-gray-900 mt-10 mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#DC2626] text-white text-sm font-extrabold flex items-center justify-center shrink-0">2</span>
                Инфографика: цепочка диагностики LED-люстры с пультом
              </h2>
              <div className="bg-slate-900 rounded-2xl p-5 md:p-7 my-6 overflow-x-auto shadow-lg">
                <style>{`
                  @keyframes ledFlow { from { stroke-dashoffset: 24; } to { stroke-dashoffset: 0; } }
                  .led-wire { stroke-dasharray: 6 6; animation: ledFlow 1.1s linear infinite; }
                `}</style>
                <div className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3 text-center">
                  Схема №3 · Поиск неисправности в светодиодной люстре (от потолка до LED-ленты)
                </div>
                <svg viewBox="0 0 760 190" className="w-full min-w-[600px] h-auto" role="img" aria-label="Схема диагностики и ремонта светодиодной люстры">
                  <rect x="15" y="55" width="145" height="75" rx="10" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
                  <text x="87" y="85" fill="#fff" fontSize="12" fontWeight="700" textAnchor="middle">1. Вывод 220 В</text>
                  <text x="87" y="105" fill="#bae6fd" fontSize="10" textAnchor="middle">Проверка фазы и нуля</text>

                  <line x1="160" y1="92" x2="205" y2="92" stroke="#38bdf8" strokeWidth="2.5" className="led-wire" />

                  <rect x="205" y="55" width="160" height="75" rx="10" fill="#334155" stroke="#fbbf24" strokeWidth="2" />
                  <text x="285" y="85" fill="#fde68a" fontSize="12" fontWeight="700" textAnchor="middle">2. Контроллер пульта</text>
                  <text x="285" y="105" fill="#cbd5e1" fontSize="10" textAnchor="middle">Реле каналов и приёмник</text>

                  <line x1="365" y1="92" x2="410" y2="92" stroke="#fbbf24" strokeWidth="2.5" className="led-wire" />

                  <rect x="410" y="55" width="155" height="75" rx="10" fill="#334155" stroke="#ef4444" strokeWidth="2" />
                  <text x="487" y="85" fill="#fca5a5" fontSize="12" fontWeight="700" textAnchor="middle">3. LED-драйвер</text>
                  <text x="487" y="105" fill="#fff" fontSize="10" textAnchor="middle">Подбор по току (мА) и В</text>

                  <line x1="565" y1="92" x2="605" y2="92" stroke="#4ade80" strokeWidth="2.5" className="led-wire" />

                  <rect x="605" y="55" width="140" height="75" rx="10" fill="#16a34a" />
                  <text x="675" y="85" fill="#fff" fontSize="12" fontWeight="700" textAnchor="middle">4. LED-модули</text>
                  <text x="675" y="105" fill="#dcfce7" fontSize="10" textAnchor="middle">Ровный свет без мерцания</text>
                </svg>
              </div>

              {/* Фото 2 */}
              <figure className="my-8 group">
                <div className="overflow-hidden rounded-2xl shadow-md border border-gray-100">
                  <img
                    src="/images/services/remont-lustry.png"
                    alt="Восстановление внутренней проводки и замена патронов в хрустальной люстре"
                    className="w-full h-72 md:h-80 object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <figcaption className="text-xs text-gray-500 mt-2 text-center">
                  Полная ревизия внутренней проводки, клемм и патронов позволяет вернуть к жизни даже сложную хрустальную люстру.
                </figcaption>
              </figure>

              {/* Раздел 3 */}
              <h2 id="ch-3" className="text-2xl font-bold text-gray-900 mt-10 mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#DC2626] text-white text-sm font-extrabold flex items-center justify-center shrink-0">3</span>
                Как я выполняю ремонт люстры пошагово (5 этапов)
              </h2>
              <div className="space-y-4 mb-8">
                {[
                  { step: "Шаг 1. Проверка линии и выключателя (без лишнего демонтажа)", text: "Сначала убеждаюсь, что проблема точно в люстре, а не в подгоревшем контакте настенного выключателя или клеммнике под потолком." },
                  { step: "Шаг 2. Аккуратный демонтаж на мягкую подложку", text: "Бережно снимаю люстру (включая работу на натяжном потолке), не царапая хрусталь и декоративные плафоны." },
                  { step: "Шаг 3. Замер драйвера и прозвонка каждой светодиодной ветки", text: "Проверяю выходной ток и напряжение драйвера, а специальным LED-тестером нахожу выгоревшие диоды или обрывы в цепи." },
                  { step: "Шаг 4. Замена драйвера, блока пульта или перетяжка проводки", text: "Ставлю новый драйвер строго по рабочему току (например, 260–300 мА) с запасом по мощности, меняю термостойкую проводку РКГМ, ставлю надёжные клеммы WAGO." },
                  { step: "Шаг 5. Обратный монтаж и проверка всех режимов", text: "Вешаю люстру обратно, проверяю переключение тёплого/холодного света, диммирование с пульта и отсутствие мерцания на камеру смартфона." }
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
              <h2 id="ch-4" className="text-2xl font-bold text-gray-900 mt-10 mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#DC2626] text-white text-sm font-extrabold flex items-center justify-center shrink-0">4</span>
                5 частых ошибок при самостоятельном ремонте люстры
              </h2>
              <div className="space-y-3.5 mb-8">
                {[
                  { bad: "Ошибка №1. Покупать LED-драйвер «на глаз» только по ваттам", why: "Светодиоды питаются стабильным ТОКОМ (мА), а не только напряжением! Если вместо драйвера 260 мА поставить 400 мА, люстра засветит ярко, но светодиоды выгорят через 2 недели." },
                  { bad: "Ошибка №2. Сматывать провода внутри горячего корпуса обычной ПВХ-изолентой", why: "От нагрева внутри основания изолента рассыхается и отваливается, провода касаются металлического корпуса — происходит короткое замыкание." },
                  { bad: "Ошибка №3. Ставить галогенные лампы мощнее паспорта в пластиковые патроны", why: "Патроны плавятся и крошатся прямо в руках. Лучше сразу перевести люстру на качественные LED-лампы." },
                  { bad: "Ошибка №4. Оставлять выключатель с подсветкой на LED-люстре без шунта", why: "Из-за микротока подсветки выключателя светодиодная люстра ночью слабо светится или периодически вспыхивает, что ускоряет износ драйвера." },
                  { bad: "Ошибка №5. Пытаться чинить люстру под напряжением со стремянки", why: "Даже при выключенном выключателе на потолке бывает фаза (если электрик-строитель пустил через выключатель ноль). Всегда обесточивайте автомат в щите!" }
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
              <h2 id="ch-5" className="text-2xl font-bold text-gray-900 mt-10 mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#DC2626] text-white text-sm font-extrabold flex items-center justify-center shrink-0">5</span>
                Случай из моей практики в Ауэзовском районе (мкр. Мамыр)
              </h2>
              <div className="bg-slate-50 border-l-4 border-slate-800 p-6 rounded-r-2xl mb-8 text-sm text-gray-700 leading-relaxed space-y-3">
                <p>
                  Обратилась семья из мкр. Мамыр: большая дизайнерская LED-люстра в зале стоимостью около 140 000 ₸ сначала начала мигать, а потом погасла совсем. В магазине им сказали, что «запчастей нет, покупайте новую».
                </p>
                <p>
                  Я снял основание, прозвонил светодиодные кольца — сами диоды оказались полностью целыми! Сгорел только двойной китайский драйвер с радиоуправлением. Я подобрал качественный аналог с точно таким же выходным током, перепаял разъёмы, прописал новый пульт и повесил люстру на место. Всё заняло 50 минут, а семья сэкономила больше 120 тысяч тенге.
                </p>
              </div>

              {/* Раздел 6: Цены и районы */}
              <h2 id="ch-6" className="text-2xl font-bold text-gray-900 mt-10 mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#DC2626] text-white text-sm font-extrabold flex items-center justify-center shrink-0">6</span>
                Цены на ремонт люстры в Алматы (2026)
              </h2>
              <div className="overflow-x-auto mb-8">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="bg-red-50">
                      <th className="text-left p-4 font-bold text-gray-900 rounded-tl-lg">Услуга</th>
                      <th className="text-right p-4 font-bold text-gray-900 rounded-tr-lg">Стоимость</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["Диагностика и ремонт люстры (мелкий ремонт контактов)", "от 7 000 ₸"],
                      ["Замена LED-драйвера / блока питания светодиодной люстры", "от 8 000 ₸"],
                      ["Замена блока дистанционного управления (контроллера с пультом)", "от 9 000 ₸"],
                      ["Замена патронов / перетяжка внутренней проводки люстры", "от 8 000 ₸"],
                      ["Переделка люстры с пульта на обычный двухклавишный выключатель", "от 7 000 ₸"],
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
                  Ремонт люстры в вашем районе Алматы
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {seoData.districts.map((d) => (
                    <Link
                      key={d.id}
                      to={`/uslugi/remont-lustry/${d.id}`}
                      className="flex items-center justify-between bg-white px-4 py-3 rounded-xl border border-slate-200 hover:border-[#DC2626] hover:text-[#DC2626] text-sm font-semibold text-gray-800 transition-all"
                    >
                      <span>Ремонт люстры — {d.name}</span>
                      <span className="text-xs text-green-700 font-bold">{d.arrivalTime}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-red-50 border-t border-red-100 p-8 md:p-12 text-center">
              <Lightbulb size={40} className="text-[#DC2626] mx-auto mb-4" />
              <h3 className="text-2xl font-extrabold text-red-700 mb-3">
                Сломалась люстра? Починю на дому в Алматы за 1 визит!
              </h3>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Отправьте фото люстры в WhatsApp или позвоните — сразу подскажу причину, подберу драйвер и приеду в удобное время.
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

export default BlogPostChandelierRepair;
