import SEO from "../components/SEO";
import { Calendar, User, ArrowLeft, Zap, Phone, AlertTriangle, CheckCircle2, MapPin, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import seoData from "../data/seo-data.json";

const BlogPostCallElectrician = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <SEO
        title="Вызвать электрика в Алматы 24/7: как проходит срочный выезд и как не переплатить — Мастер Манас (2026)"
        description="Нужно срочно вызвать электрика в Алматы? Мастер Манас объясняет, что делать до приезда электрика при пропаже света или КЗ, как проходит диагностика пошагово и как отличить профи от дилетанта."
        keywords="вызвать электрика Алматы, электрик Алматы, аварийный электрик Алматы 24/7, электрик на дом Алматы, услуги электрика цены 2026"
        canonical="https://manasmaster.kz/blog/vyzov-elektrika"
        ogImage="https://manasmaster.kz/images/blog/electrician-emergency-kit.jpg"
      />

      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": "Вызвать электрика в Алматы 24/7: честное руководство от мастера Манаса",
          "description": "Пошаговый алгоритм действий при аварии с электричеством в квартире или доме Алматы, честная смета и 5 ошибок при выборе мастера.",
          "datePublished": "2026-12-19",
          "dateModified": "2026-12-19",
          "author": { "@type": "Person", "name": "Мастер Манас" },
          "publisher": { "@type": "Organization", "name": "Электрик Алматы — Мастер Манас" },
          "image": "https://manasmaster.kz/images/blog/electrician-emergency-kit.jpg",
          "mainEntityOfPage": "https://manasmaster.kz/blog/vyzov-elektrika"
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
                src="/images/blog/electrician-emergency-kit.jpg"
                alt="Электрик Алматы проводит диагностику щитка токовыми клещами при срочном вызове"
                title="Вызвать электрика в Алматы — Мастер Манас"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full">
                <div className="flex flex-wrap gap-3 mb-4">
                  <span className="bg-[#DC2626] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Вызов электрика</span>
                  <span className="bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">От лица мастера · 2026</span>
                </div>
                <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
                  Вызвать электрика в Алматы: как я работаю на срочных вызовах 24/7 и как избежать переплат
                </h1>
                <div className="flex flex-wrap items-center gap-6 text-sm text-gray-300 font-medium">
                  <span className="flex items-center gap-2"><Calendar size={18} /> 19 Декабря 2026</span>
                  <span className="flex items-center gap-2"><User size={18} /> Мастер Манас (опыт 15 лет)</span>
                </div>
              </div>
            </div>

            <div className="p-8 md:p-12 lg:px-16 text-gray-700 font-medium leading-relaxed">
              <p className="text-xl text-gray-700 italic border-l-4 border-[#DC2626] pl-6 py-2 mb-8 leading-relaxed">
                Здравствуйте! Я — частный электрик в Алматы Манас. Когда дома внезапно пропадает свет, начинает искрить розетка или пахнет палёной проводкой, у людей часто начинается паника, чем нередко пользуются недобросовестные «фирмы-посредники», накручивая чек в 3–4 раза. В этой статье я объясню, что сделать в первые 2 минуты до моего приезда, как проходит честная диагностика и на что смотреть при вызове электрика.
              </p>

              {/* Содержание */}
              <nav aria-label="Содержание статьи" className="bg-slate-50 border border-slate-200 rounded-2xl p-6 mb-10">
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#DC2626] mb-3">Содержание руководства</div>
                <ol className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm font-semibold text-gray-800">
                  <li><a href="#el-1" className="hover:text-[#DC2626]">1. Что сделать до приезда электрика (инструкция)</a></li>
                  <li><a href="#el-2" className="hover:text-[#DC2626]">2. Инфографика: как проходит срочный выезд за 30 мин</a></li>
                  <li><a href="#el-3" className="hover:text-[#DC2626]">3. Мой стандарт работы на объекте (5 шагов)</a></li>
                  <li><a href="#el-4" className="hover:text-[#DC2626]">4. 5 ошибок при вызове электрика в Алматы</a></li>
                  <li><a href="#el-5" className="hover:text-[#DC2626]">5. Честный прайс 2026 и выезд по всем 8 районам</a></li>
                </ol>
              </nav>

              {/* Раздел 1 */}
              <h2 id="el-1" className="text-2xl font-bold text-gray-900 mt-10 mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#DC2626] text-white text-sm font-extrabold flex items-center justify-center shrink-0">1</span>
                Что нужно сделать до приезда мастера, если пропал свет или искрит розетка
              </h2>
              <ul className="space-y-3 mb-6">
                {[
                  "Проверьте, есть ли свет на лестничной площадке и у соседей — если погас весь подъезд, это авария на линии АЖК.",
                  "Если пахнет гарью или слышен треск из розетки — немедленно опустите вводной автомат в щите и вытащите вилки мощных приборов (обогреватель, чайник, бойлер).",
                  "Сфотографируйте свой электрощит и отправьте мне в WhatsApp — часто я уже по фото понимаю, какой автомат, УЗО или кабель захватить с собой, чтобы починить всё за один приезд.",
                  "Не пытайтесь многократно «дожимать» выбивший автомат вверх: если внутри короткое замыкание, контакты могут свариться или вспыхнуть дугой.",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 size={20} className="text-green-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Раздел 2: Схема выезда */}
              <h2 id="el-2" className="text-2xl font-bold text-gray-900 mt-10 mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#DC2626] text-white text-sm font-extrabold flex items-center justify-center shrink-0">2</span>
                Инфографика: как организован срочный выезд электрика в Алматы
              </h2>
              <div className="bg-slate-900 rounded-2xl p-5 md:p-7 my-6 overflow-x-auto shadow-lg">
                <style>{`
                  @keyframes callFlow { from { stroke-dashoffset: 24; } to { stroke-dashoffset: 0; } }
                  .call-wire { stroke-dasharray: 6 6; animation: callFlow 1.2s linear infinite; }
                `}</style>
                <div className="text-xs font-bold uppercase tracking-wider text-green-400 mb-3 text-center">
                  Схема №5 · От вашего звонка до восстановленного электричества — без посредников
                </div>
                <svg viewBox="0 0 760 175" className="w-full min-w-[600px] h-auto" role="img" aria-label="Схема работы при вызове электрика в Алматы">
                  <rect x="15" y="45" width="150" height="80" rx="10" fill="#1e293b" stroke="#4ade80" strokeWidth="2" />
                  <text x="90" y="75" fill="#fff" fontSize="12" fontWeight="700" textAnchor="middle">1. Звонок / WhatsApp</text>
                  <text x="90" y="96" fill="#bbf7d0" fontSize="10" textAnchor="middle">Прямой номер мастера</text>
                  <text x="90" y="112" fill="#cbd5e1" fontSize="10" textAnchor="middle">Ориентир по цене</text>

                  <line x1="165" y1="85" x2="205" y2="85" stroke="#4ade80" strokeWidth="2.5" className="call-wire" />

                  <rect x="205" y="45" width="155" height="80" rx="10" fill="#334155" stroke="#fbbf24" strokeWidth="2" />
                  <text x="282" y="75" fill="#fde68a" fontSize="12" fontWeight="700" textAnchor="middle">2. Выезд 20–40 мин</text>
                  <text x="282" y="96" fill="#fff" fontSize="10" textAnchor="middle">Свой проф. инструмент</text>
                  <text x="282" y="112" fill="#cbd5e1" fontSize="10" textAnchor="middle">и расходники в авто</text>

                  <line x1="360" y1="85" x2="400" y2="85" stroke="#fbbf24" strokeWidth="2.5" className="call-wire" />

                  <rect x="400" y="45" width="155" height="80" rx="10" fill="#334155" stroke="#38bdf8" strokeWidth="2" />
                  <text x="477" y="75" fill="#bae6fd" fontSize="12" fontWeight="700" textAnchor="middle">3. Точная смета</text>
                  <text x="477" y="96" fill="#fff" fontSize="10" textAnchor="middle">Диагностика приборами</text>
                  <text x="477" y="112" fill="#cbd5e1" fontSize="10" textAnchor="middle">Цена ДО начала работ</text>

                  <line x1="555" y1="85" x2="595" y2="85" stroke="#38bdf8" strokeWidth="2.5" className="call-wire" />

                  <rect x="595" y="45" width="150" height="80" rx="10" fill="#dc2626" />
                  <text x="670" y="75" fill="#fff" fontSize="12" fontWeight="700" textAnchor="middle">4. Ремонт + Гарантия</text>
                  <text x="670" y="96" fill="#fee2e2" fontSize="10" textAnchor="middle">Проверка под нагрузкой</text>
                  <text x="670" y="112" fill="#fee2e2" fontSize="10" textAnchor="middle">Чистота после работы</text>
                </svg>
              </div>

              {/* Раздел 3 */}
              <h2 id="el-3" className="text-2xl font-bold text-gray-900 mt-10 mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#DC2626] text-white text-sm font-extrabold flex items-center justify-center shrink-0">3</span>
                Мой рабочий стандарт на каждом вызове (5 шагов)
              </h2>
              <div className="space-y-4 mb-8">
                {[
                  { step: "Шаг 1. Приборная диагностика вместо гадания", text: "Я работаю с цифровым мультиметром, токовыми клещами, детектором скрытой проводки и тестером УЗО. Нахожу точную точку обрыва без лишнего долбления стен." },
                  { step: "Шаг 2. Фиксация стоимости до старта", text: "После осмотра я сразу называю полную цену за работу и материалы. Никаких скрытых «доплат за сложность» в конце." },
                  { step: "Шаг 3. Ремонт с запасом надёжности", text: "Меняю подгоревшие автоматы на оригинальные (Schneider Electric, Hager, ABB), использую клеммы WAGO и наконечники НШВИ." },
                  { step: "Шаг 4. Контрольный тест под нагрузкой", text: "Проверяю напряжение в розетках, отсутствие нагрева на клеммах и корректное срабатывание дифзащиты." },
                  { step: "Шаг 5. Порядок и гарантия", text: "Убираю строительную пыль и обрезки провода за собой и даю гарантию на выполненные работы." }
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
              <h2 id="el-4" className="text-2xl font-bold text-gray-900 mt-10 mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#DC2626] text-white text-sm font-extrabold flex items-center justify-center shrink-0">4</span>
                5 ошибок при вызове электрика в Алматы (как не попасть на халтуру)
              </h2>
              <div className="space-y-3.5 mb-8">
                {[
                  { bad: "Ошибка №1. Соглашаться на работу, не узнав итоговую цену заранее", why: "Многие диспетчерские службы обещают «вызов за 1 000 ₸», а на месте выставляют счёт на 40–60 тысяч за простую замену автомата. Я всегда согласую смету ДО начала работы." },
                  { bad: "Ошибка №2. Вызывать «мастера на час» без измерительных приборов", why: "Если человек приходит с одной индикаторной отвёрткой и изолентой — он не сможет найти скрытый обрыв или проверить сопротивление изоляции." },
                  { bad: "Ошибка №3. Терпеть запах гари или мигающий свет «до выходных»", why: "Оплавленная распредкоробка может загореться ночью. Аварийный выезд всегда обходится дешевле ремонта после пожара." },
                  { bad: "Ошибка №4. Покупать самые дешёвые автоматы на рынке", why: "Поддельные автоматы часто не срабатывают при перегрузке — жилы кабеля раскаляются, а автомат остаётся включённым." },
                  { bad: "Ошибка №5. Не проверять работу после ухода мастера", why: "Всегда просите проверить нагрузку при вас и показать, за что отвечает каждый автомат в щитке." }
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

              {/* Раздел 5: Прайс и районы */}
              <h2 id="el-5" className="text-2xl font-bold text-gray-900 mt-10 mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#DC2626] text-white text-sm font-extrabold flex items-center justify-center shrink-0">5</span>
                Базовый прайс на вызов электрика в Алматы (2026) и время приезда по районам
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
                      ["Вызов электрика и диагностика (при заказе работ — выезд включён)", "от 3 500 ₸"],
                      ["Замена розетки или выключателя", "от 1 500 ₸"],
                      ["Замена автомата в щите / установка реле напряжения", "от 2 000 ₸ / от 5 000 ₸"],
                      ["Поиск обрыва или короткого замыкания", "от 8 000 ₸"],
                      ["Установка люстры / ремонт люстры", "от 5 000 ₸ / от 7 000 ₸"],
                      ["Подключение бытовой техники / установка генератора", "от 6 000 ₸ / от 25 000 ₸"],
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
                  Вызвать электрика в вашем районе Алматы
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {seoData.districts.map((d) => (
                    <Link
                      key={d.id}
                      to={`/elektrik-${d.id}-rayon`}
                      className="flex items-center justify-between bg-white px-4 py-3 rounded-xl border border-slate-200 hover:border-[#DC2626] hover:text-[#DC2626] text-sm font-semibold text-gray-800 transition-all"
                    >
                      <span>Электрик — {d.name}</span>
                      <span className="text-xs text-green-700 font-bold">{d.arrivalTime}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-red-50 border-t border-red-100 p-8 md:p-12 text-center">
              <Zap size={40} className="text-[#DC2626] mx-auto mb-4" />
              <h3 className="text-2xl font-extrabold text-red-700 mb-3">
                Нужен электрик в Алматы прямо сейчас?
              </h3>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Работаю круглосуточно 24/7 без выходных и посредников. Звоните или пишите в WhatsApp — приеду за 20–40 минут!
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

export default BlogPostCallElectrician;
