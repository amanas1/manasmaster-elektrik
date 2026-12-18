import SEO from "../components/SEO";
import { Calendar, User, ArrowLeft, Phone, AlertTriangle, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

const BlogPostWiring = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <SEO
        title="Признаки неисправной проводки в 2026 году: когда срочно вызывать электрика | Алматы"
        description="7 главных признаков неисправной электропроводки в квартире или доме в Алматы: нагрев розеток, выбивание автоматов, запах гари и мерцание света. Цены 2026 года и советы мастера."
        keywords="неисправная проводка, признаки плохой проводки, ремонт проводки Алматы 2026, замена электропроводки, электрик Алматы"
        canonical="https://manasmaster.kz/blog/wiring"
      />

      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": "Признаки неисправной проводки в 2026 году: когда срочно вызывать электрика в Алматы",
          "description": "Как вовремя распознать аварийную проводку в старом фонде и новостройках Алматы: 7 симптомов, пошаговый чек-лист действий и актуальные цены на ремонт.",
          "datePublished": "2024-03-14",
          "dateModified": "2026-12-18",
          "author": { "@type": "Person", "name": "Манас" },
          "publisher": { "@type": "Organization", "name": "Мастер Манас" },
          "image": "https://manasmaster.kz/images/blog/wiring.png",
          "mainEntityOfPage": "https://manasmaster.kz/blog/wiring"
        })}
      </script>

      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <Link to="/blog" className="inline-flex items-center text-gray-500 hover:text-[#DC2626] transition-colors mb-8 group font-medium">
            <ArrowLeft className="mr-2 group-hover:-translate-x-1 transition-transform" size={20} />
            Назад к списку статей
          </Link>

          <article className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
            <div className="h-80 md:h-[450px] relative overflow-hidden">
              <img
                src="/images/blog/wiring.png"
                alt="Диагностика и ремонт электропроводки в квартире Алматы"
                title="Признаки неисправной проводки — Мастер Манас"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full">
                <div className="flex flex-wrap gap-3 mb-4">
                  <span className="bg-[#DC2626] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Ремонт</span>
                  <span className="bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Обновлено в 2026</span>
                </div>
                <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
                  Признаки неисправной проводки в 2026 году: когда срочно звать электрика
                </h1>
                <div className="flex flex-wrap items-center gap-6 text-sm text-gray-300 font-medium">
                  <span className="flex items-center gap-2"><Calendar size={18} /> Обновлено: 18 Декабря 2026</span>
                  <span className="flex items-center gap-2"><User size={18} /> Мастер Манас</span>
                </div>
              </div>
            </div>

            <div className="p-8 md:p-12 lg:px-16 text-gray-700 font-medium leading-relaxed font-sans">
              <p className="text-xl text-gray-600 italic border-l-4 border-red-500 pl-6 py-2 mb-10 leading-relaxed">
                Скрытая в стенах электропроводка редко выходит из строя мгновенно — почти всегда она подаёт тревожные сигналы заранее. В Алматы пик аварий приходится на зиму, когда одновременно включают обогреватели, бойлеры, тёплые полы и духовые шкафы. Разбираем 7 реальных симптомов, при которых нельзя откладывать диагностику.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">Почему в Алматы проводка чаще всего подводит именно зимой?</h2>
              <p className="mb-4">
                Значительная часть жилого фонда в Ауэзовском, Алмалинском, Бостандыкском и Жетысуском районах — это панельные и кирпичные дома 1970–1995 годов постройки. Их алюминиевая проводка рассчитывалась на 1,5–2 кВт на квартиру (холодильник, телевизор и несколько ламп). Сегодня одна только индукционная плита или конвектор потребляет 2–7 кВт.
              </p>
              <p className="mb-6">
                Но проблемы встречаются и в свежих ЖК: застройщики нередко экономят на клеммах в распределительных коробках или ставят кабель с заниженным сечением. Вовремя сделанная ревизия экономит сотни тысяч тенге на ремонте стен после короткого замыкания.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">7 тревожных признаков, что проводка в аварийном состоянии</h2>

              <div className="space-y-6 mb-8">
                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">1. Тёплая или горячая розетка и вилка прибора</h3>
                  <p className="text-sm text-gray-600">
                    Исправная розетка остаётся прохладной даже при работе обогревателя на 2 кВт. Нагрев означает ослабленный винтовой зажим, окисленную алюминиевую жилу или растянутые контакты внутри механизма.
                  </p>
                </div>

                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">2. Регулярно выбивает автомат в щите</h3>
                  <p className="text-sm text-gray-600">
                    Если автомат срабатывает при включении чайника и стиральной машины одновременно — линия перегружена или повреждена изоляция. Самая опасная ошибка — менять автомат 16 А на 25 А без замены кабеля: защита перестанет отключаться, и провод начнёт плавиться прямо в стене.
                  </p>
                </div>

                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">3. Свет моргает или притухает при запуске мощной техники</h3>
                  <p className="text-sm text-gray-600">
                    Просадка напряжения при старте микроволновки, стиральной машины или котла говорит о подгоревшем контакте на вводе, ослабленном нуле в этажном щите или слишком тонком вводном кабеле.
                  </p>
                </div>

                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">4. Треск, шипение или искрение в выключателе</h3>
                  <p className="text-sm text-gray-600">
                    Электричество работает бесшумно. Любые щелчки, гул и вспышки внутри подрозетника — это микродуга. При длительной нагрузке она быстро приводит к оплавлению пластика и возгоранию.
                  </p>
                </div>

                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">5. Запах горелой пластмассы или «рыбы»</h3>
                  <p className="text-sm text-gray-600">
                    Резкий химический запах — сигнал о том, что изоляция уже тлеет. Нужно немедленно обесточить квартиру вводным автоматом и вызвать мастера для поиска очага.
                  </p>
                </div>

                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">6. Потемнение обоев, нагар вокруг рамок розеток</h3>
                  <p className="text-sm text-gray-600">
                    Жёлтые или чёрные пятна возле электроточек означают, что контакт уже перегревался до критических температур. Пользоваться такой розеткой нельзя до полной замены механизма и проверки кабеля.
                  </p>
                </div>

                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">7. Лёгкое «пощипывание» током от стиральной машины или бойлера</h3>
                  <p className="text-sm text-gray-600">
                    Это утечка тока на корпус при отсутствии рабочего заземления и УЗО. Особенно опасно во влажных помещениях — в ванной комнате и на кухне.
                  </p>
                </div>
              </div>

              <div className="bg-red-50 border-l-4 border-[#DC2626] p-6 rounded-r-2xl my-8">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="text-[#DC2626] shrink-0 mt-1" size={22} />
                  <p className="m-0 font-medium text-red-950 text-sm">
                    Совет мастера: если в доме проложен старый алюминий, а вы планируете поставить обогреватель, бойлер или индукционную плиту — не вешайте их на общую линию. Проще и безопаснее протянуть одну выделенную медную линию ВВГнг-LS от щита, чем потом менять всю проводку после аварии.
                  </p>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">Что входит в профессиональную диагностику?</h2>
              <ul className="space-y-3 mb-8">
                {[
                  "Тепловизионный и визуальный осмотр щитка, клемм и нагруженных розеток",
                  "Проверка сопротивления изоляции и поиск скрытого обрыва трассоискателем без лишнего штробления",
                  "Замер реального напряжения и токовой нагрузки клещами по каждой линии",
                  "Тестирование УЗО, дифавтоматов и реле напряжения на корректное срабатывание",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 size={20} className="text-green-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">Актуальные цены на ремонт проводки в Алматы (2026)</h2>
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
                      ["Выезд и диагностика электропроводки", "Бесплатно при заказе работ"],
                      ["Поиск и устранение обрыва / КЗ в стене", "от 8 000 ₸"],
                      ["Замена подгоревшей розетки или выключателя", "от 1 500 ₸"],
                      ["Прокладка отдельной медной линии под мощную технику", "от 10 000 ₸"],
                      ["Частичная замена проводки (кухня / санузел)", "от 25 000 ₸"],
                      ["Полная замена проводки под ключ (1-комн. квартира)", "от 45 000 ₸"],
                    ].map(([name, price], i) => (
                      <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="p-4 text-gray-700">{name}</td>
                        <td className="p-4 text-right font-bold text-[#DC2626]">{price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-6">Частые вопросы клиентов</h2>
              <div className="space-y-5 mb-8">
                {[
                  {
                    q: "Можно ли соединить старый алюминий с новым медным кабелем?",
                    a: "Напрямую скруткой — категорически нет: медь и алюминий образуют гальваническую пару, быстро окисляются и греются. Соединение допускается только через специальные клеммы WAGO с токопроводящей пастой, орехи или винтовые клеммники со стальной пластиной."
                  },
                  {
                    q: "Нужно ли штробить всю квартиру, если пропал свет в одной комнате?",
                    a: "В 80% случаев обрыв находится в распределительной коробке или первой розетке шлейфа. Специальным детектором находим точную точку повреждения и восстанавливаем линию локально, сохраняя ремонт."
                  },
                  {
                    q: "Какой кабель лучше использовать при замене проводки в 2026 году?",
                    a: "Рекомендуем ГОСТовский медный кабель ВВГнг(А)-LS: 3×1,5 мм² на освещение, 3×2,5 мм² на розетки и 3×4 или 3×6 мм² на электроплиту и варочную панель. Срок службы такого кабеля — от 30 лет."
                  },
                ].map((faq, i) => (
                  <div key={i} className="bg-gray-50 rounded-2xl p-6">
                    <h3 className="font-bold text-gray-900 mb-2">{faq.q}</h3>
                    <p className="text-gray-600 text-sm">{faq.a}</p>
                  </div>
                ))}
              </div>

              <div className="bg-slate-900 rounded-2xl p-8 text-white mt-10">
                <h3 className="font-bold text-xl mb-3">
                  Нужен срочный <Link to="/remont-provodki-almaty" className="text-red-400 hover:underline">ремонт или замена проводки в Алматы</Link>?
                </h3>
                <p className="text-slate-300 text-sm">
                  Выезжаю во все районы города за 30–40 минут, работаю 24/7. Точно найду неисправность, озвучу смету до начала работ и дам гарантию на результат.
                </p>
              </div>
            </div>

            <div className="bg-red-50 border-t border-red-100 p-8 md:p-12 text-center">
              <h3 className="text-2xl font-extrabold text-red-700 mb-4">Проверьте электросеть до аварии — позвоните мастеру!</h3>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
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

export default BlogPostWiring;
