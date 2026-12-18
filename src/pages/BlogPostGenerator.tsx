import SEO from "../components/SEO";
import { Calendar, User, ArrowLeft, Zap, Phone, AlertTriangle, CheckCircle2, MapPin, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import seoData from "../data/seo-data.json";

const BlogPostGenerator = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <SEO
        title="Установка генератора в Алматы: подключение к дому, АВР и рубильник — руководство мастера Манаса (2026)"
        description="Как правильно выполняется установка генератора в частном доме в Алматы: расчёт мощности, выбор АВР или реверсивного рубильника I-0-II, контур заземления, 5 опасных ошибок и цены 2026 года."
        keywords="установка генератора Алматы, подключение генератора к дому, монтаж АВР Алматы, перекидной рубильник генератор, резервное питание дома Алматы, электрик Алматы"
        canonical="https://manasmaster.kz/blog/ustanovka-generatora"
        ogImage="https://manasmaster.kz/images/blog/generator-ats-panel.jpg"
      />

      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": "Установка генератора в Алматы: как я подключаю резервное питание, АВР и рубильник в частном доме",
          "description": "Пошаговое техническое руководство от мастера Манаса: расчёт мощности генератора, схема с АВР и реверсивным рубильником, 5 частых ошибок и цены 2026 года.",
          "datePublished": "2026-12-19",
          "dateModified": "2026-12-19",
          "author": { "@type": "Person", "name": "Мастер Манас" },
          "publisher": { "@type": "Organization", "name": "Электрик Алматы — Мастер Манас" },
          "image": "https://manasmaster.kz/images/blog/generator-ats-panel.jpg",
          "mainEntityOfPage": "https://manasmaster.kz/blog/ustanovka-generatora"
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
                src="/images/blog/generator-ats-panel.jpg"
                alt="Установка генератора и подключение шкафа АВР к частному дому в Алматы"
                title="Установка генератора в Алматы — Мастер Манас"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full">
                <div className="flex flex-wrap gap-3 mb-4">
                  <span className="bg-[#DC2626] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Установка генератора</span>
                  <span className="bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">От лица мастера · 2026</span>
                </div>
                <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
                  Установка генератора в Алматы: как я подключаю дом к резервному питанию без риска встречного тока
                </h1>
                <div className="flex flex-wrap items-center gap-6 text-sm text-gray-300 font-medium">
                  <span className="flex items-center gap-2"><Calendar size={18} /> 19 Декабря 2026</span>
                  <span className="flex items-center gap-2"><User size={18} /> Мастер Манас (опыт 15 лет)</span>
                </div>
              </div>
            </div>

            <div className="p-8 md:p-12 lg:px-16 text-gray-700 font-medium leading-relaxed">
              {/* Вступление от первого лица */}
              <p className="text-xl text-gray-700 italic border-l-4 border-[#DC2626] pl-6 py-2 mb-8 leading-relaxed">
                Здравствуйте! Я — мастер-электрик Манас. В частном секторе Алматы и пригорода (Горный Гигант, Калкаман, Акжар, Шанырак, Баганашыл, Каскелен, Талгар) отключения света зимой способны за несколько часов остановить газовый котёл и разморозить отопление. В этом руководстве я расскажу, как грамотно выполняется установка генератора, чем отличается АВР от рубильника I–0–II и почему самодельный кабель «вилка–вилка» — верный путь к сгоревшему генератору.
              </p>

              {/* Содержание */}
              <nav aria-label="Содержание статьи" className="bg-slate-50 border border-slate-200 rounded-2xl p-6 mb-10">
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#DC2626] mb-3">Содержание руководства</div>
                <ol className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm font-semibold text-gray-800">
                  <li><a href="#gen-1" className="hover:text-[#DC2626]">1. Расчёт мощности и пусковых токов</a></li>
                  <li><a href="#gen-2" className="hover:text-[#DC2626]">2. Схема подключения: АВР vs рубильник I–0–II</a></li>
                  <li><a href="#gen-3" className="hover:text-[#DC2626]">3. Пошаговый монтаж генератора (6 этапов)</a></li>
                  <li><a href="#gen-4" className="hover:text-[#DC2626]">4. 5 опасных ошибок при подключении</a></li>
                  <li><a href="#gen-5" className="hover:text-[#DC2626]">5. Случай из практики в Медеуском районе</a></li>
                  <li><a href="#gen-6" className="hover:text-[#DC2626]">6. Цены 2026 года и выезд по районам Алматы</a></li>
                </ol>
              </nav>

              {/* Раздел 1 */}
              <h2 id="gen-1" className="text-2xl font-bold text-gray-900 mt-10 mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#DC2626] text-white text-sm font-extrabold flex items-center justify-center shrink-0">1</span>
                Техническое обоснование: как рассчитать мощность генератора с учётом пусковых токов
              </h2>
              <p className="mb-4">
                Главная ошибка при покупке генератора — просто сложить паспортную мощность приборов. У любой техники с электродвигателем (скважинный насос, холодильник, циркуляционный насос котла, ворота) в момент запуска возникает <strong>пусковой ток в 2,5–4 раза выше номинального</strong>.
              </p>
              <ul className="space-y-2.5 mb-6">
                {[
                  "Газовый котёл + 2 циркуляционных насоса + освещение + Wi-Fi + холодильник: достаточно генератора 3–5 кВт (однофазный 220 В)",
                  "Коттедж с глубинным насосом, септиком, микроволновкой и ТВ: оптимально 5,5–8 кВт с запасом 25–30%",
                  "Большой дом с 3-фазными потребителями: подбираю 3-фазную станцию 10–15 кВт с обязательным контролем перекоса фаз",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 size={20} className="text-green-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mb-6">
                Ещё один нюанс, о котором знают только практики: многие современные газовые котлы в Алматы (Baxi, Buderus, Navien) — <strong>фазозависимые</strong>. Если у генератора «плавающий ноль» (на обоих контактах по 110 В относительно земли), котёл выдаст ошибку розжига. При монтаже я организую правильное заземление одного полюса генератора по схеме TN-S/TT и проверяю работу котла на резерве.
              </p>

              {/* Визуальная памятка */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-8">
                <div className="bg-emerald-50/80 border border-emerald-200 rounded-2xl p-5">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-700 mb-2">✅ Как делаю я</div>
                  <ul className="space-y-1.5 text-sm text-emerald-950">
                    <li>• Трёхпозиционный рубильник I–0–II или заводской АВР</li>
                    <li>• Полный разрыв фазы И нуля от городской сети</li>
                    <li>• Отдельный контур заземления генератора</li>
                    <li>• Бронированный кабель ВБШв / ВВГнг в гофре</li>
                  </ul>
                </div>
                <div className="bg-red-50/80 border border-red-200 rounded-2xl p-5">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-red-700 mb-2">❌ Категорически нельзя</div>
                  <ul className="space-y-1.5 text-sm text-red-950">
                    <li>• Подключать генератор в розетку шнуром «вилка–вилка»</li>
                    <li>• Забывать отключить вводной автомат (встречный ток!)</li>
                    <li>• Ставить бензогенератор в подвале без отвода выхлопа</li>
                    <li>• Вешать 10 кВт нагрузки на тонкий удлинитель</li>
                  </ul>
                </div>
              </div>

              {/* Раздел 2: Анимированная SVG-схема */}
              <h2 id="gen-2" className="text-2xl font-bold text-gray-900 mt-10 mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#DC2626] text-white text-sm font-extrabold flex items-center justify-center shrink-0">2</span>
                Инфографика: схема подключения генератора через АВР или рубильник I–0–II
              </h2>
              <p className="mb-5">
                Сердце системы резервного питания — <strong>переключатель ввода</strong>. Он механически или автоматически исключает одновременную подачу напряжения от городской сети и от генератора:
              </p>
              <div className="bg-slate-900 rounded-2xl p-5 md:p-7 my-6 overflow-x-auto shadow-lg">
                <style>{`
                  @keyframes genFlow { from { stroke-dashoffset: 24; } to { stroke-dashoffset: 0; } }
                  .gen-wire { stroke-dasharray: 6 6; animation: genFlow 1.2s linear infinite; }
                `}</style>
                <div className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3 text-center">
                  Схема №2 · Безопасный ввод резервного генератора (с разрывом сети)
                </div>
                <svg viewBox="0 0 760 250" className="w-full min-w-[600px] h-auto" role="img" aria-label="Схема подключения генератора к дому через АВР или реверсивный рубильник I-0-II">
                  {/* Городская сеть */}
                  <rect x="20" y="25" width="160" height="65" rx="10" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
                  <text x="100" y="53" fill="#fff" fontSize="12" fontWeight="700" textAnchor="middle">Городская сеть 220/380 В</text>
                  <text x="100" y="72" fill="#bae6fd" fontSize="10" textAnchor="middle">Ввод I (основной)</text>

                  {/* Генератор */}
                  <rect x="20" y="155" width="160" height="65" rx="10" fill="#1e293b" stroke="#4ade80" strokeWidth="2" />
                  <text x="100" y="183" fill="#fff" fontSize="12" fontWeight="700" textAnchor="middle">Генератор (резерв)</text>
                  <text x="100" y="202" fill="#bbf7d0" fontSize="10" textAnchor="middle">Ввод II + Заземление PE</text>

                  {/* Линии к АВР */}
                  <line x1="180" y1="57" x2="275" y2="105" stroke="#38bdf8" strokeWidth="2" strokeDasharray="4 4" />
                  <line x1="180" y1="187" x2="275" y2="140" stroke="#4ade80" strokeWidth="2.5" className="gen-wire" />

                  {/* Блок АВР / Рубильник */}
                  <rect x="275" y="75" width="195" height="95" rx="12" fill="#334155" stroke="#fbbf24" strokeWidth="2.5" />
                  <text x="372" y="106" fill="#fde68a" fontSize="13" fontWeight="800" textAnchor="middle">АВР / Рубильник I–0–II</text>
                  <text x="372" y="127" fill="#fff" fontSize="10" textAnchor="middle">Полная блокировка встречного тока</text>
                  <text x="372" y="146" fill="#cbd5e1" fontSize="10" textAnchor="middle">Реле контроля напряжения</text>

                  {/* Выход на дом */}
                  <line x1="470" y1="122" x2="545" y2="122" stroke="#4ade80" strokeWidth="2.5" className="gen-wire" />
                  <rect x="545" y="70" width="195" height="105" rx="12" fill="#dc2626" />
                  <text x="642" y="102" fill="#fff" fontSize="13" fontWeight="800" textAnchor="middle">Щит дома (резерв)</text>
                  <text x="642" y="124" fill="#fee2e2" fontSize="10" textAnchor="middle">• Газовый котёл и насосы</text>
                  <text x="642" y="141" fill="#fee2e2" fontSize="10" textAnchor="middle">• Холодильник, свет, Wi-Fi</text>
                  <text x="642" y="158" fill="#fee2e2" fontSize="10" textAnchor="middle">• Ворота и видеонаблюдение</text>
                </svg>
              </div>

              {/* Фото 2 — Услуга генератора */}
              <figure className="my-8 group">
                <div className="overflow-hidden rounded-2xl shadow-md border border-gray-100">
                  <img
                    src="/images/services/ustanovka-generatora.png"
                    alt="Монтаж и подключение бензинового и дизельного генератора к частному дому"
                    className="w-full h-72 md:h-80 object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <figcaption className="text-xs text-gray-500 mt-2 text-center">
                  Подготовка площадки, силового ввода и щита переключения резервного питания.
                </figcaption>
              </figure>

              {/* Раздел 3: Пошагово */}
              <h2 id="gen-3" className="text-2xl font-bold text-gray-900 mt-10 mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#DC2626] text-white text-sm font-extrabold flex items-center justify-center shrink-0">3</span>
                Как я выполняю установку генератора пошагово (6 этапов)
              </h2>
              <div className="space-y-4 mb-8">
                {[
                  { step: "Шаг 1. Аудит щитка и выделение резервных групп", text: "Смотрю вводной щит дома, отделяю критические линии (котёл, насосы, холодильники, освещение, охрана) от некритических (электросауна, тёплые полы), чтобы не перегружать генератор." },
                  { step: "Шаг 2. Выбор места, вентиляция и отвод выхлопа", text: "Помогаю выбрать ровное бетонное основание под навесом или в вентилируемом хозблоке с соблюдением пожарных отступов от окон и газовой трубы." },
                  { step: "Шаг 3. Прокладка силового кабеля и контура заземления", text: "Укладываю бронированный кабель (ВБШв или ВВГнг в ПНД-трубе) и обязательно заземляю корпус генератора на контур сопротивлением не выше нормы." },
                  { step: "Шаг 4. Монтаж реверсивного рубильника I–0–II или шкафа АВР", text: "Устанавливаю качественный перекидной рубильник (ABB, Hager, TDM) для ручного запуска либо полноценный блок АВР, который сам заводит генератор через 5–10 секунд после пропадания света." },
                  { step: "Шаг 5. Настройка фазозависимости для газового котла", text: "Проверяю частоту (50 Гц), синусоиду и привязку нуля, чтобы ваш газовый котёл стабильно разжигался и не уходил в ошибку." },
                  { step: "Шаг 6. Боевое испытание отключением вводного автомата", text: "Имитирую реальную аварию: выключаю городской ввод, проверяю переключение на генератор, замеряю нагрузку клещами, затем возвращаю городскую сеть и убеждаюсь в корректной остановке." }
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

              {/* Фото 3 — Щит автоматики */}
              <figure className="my-8 group">
                <div className="overflow-hidden rounded-2xl shadow-md border border-gray-100">
                  <img
                    src="/images/blog/appliance-panel-relay.jpg"
                    alt="Распределительный щит с реле напряжения и защитными автоматами для дома"
                    className="w-full h-72 md:h-80 object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <figcaption className="text-xs text-gray-500 mt-2 text-center">
                  Домовой щит с контролем напряжения 224 В и аккуратной коммутацией резервных групп.
                </figcaption>
              </figure>

              {/* Раздел 4: 5 главных ошибок */}
              <h2 id="gen-4" className="text-2xl font-bold text-gray-900 mt-10 mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#DC2626] text-white text-sm font-extrabold flex items-center justify-center shrink-0">4</span>
                5 опасных ошибок при подключении генератора (чего НЕ нужно делать)
              </h2>
              <div className="space-y-3.5 mb-8">
                {[
                  { bad: "Ошибка №1. Подключение через кабель «вилка–вилка» в домашнюю розетку", why: "Это смертельно опасно: открытые штыри вилки находятся под напряжением 220 В, а если забыть выключить вводной автомат, ток уйдёт на уличную линию (может ударить монтера на столбе), а при возврате света генератор взорвётся от встречного напряжения." },
                  { bad: "Ошибка №2. Неразрывный ноль между городом и генератором", why: "На старых сетях при перекосе фаз по общему нулю может прийти опасный потенциал. Я всегда ставлю 2-полюсный (для 220 В) или 4-полюсный (для 380 В) переключатель с полным разрывом нуля." },
                  { bad: "Ошибка №3. Игнорирование заземления рамы генератора", why: "Без заземления корпус генератора накапливает статику, УЗО в доме не срабатывает, а газовые котлы отказываются работать." },
                  { bad: "Ошибка №4. Покупка 3-фазного генератора в 1-фазный дом", why: "С 3-фазного генератора на 6 кВт с одной фазы можно снять лишь 2 кВт! При перегрузке одной фазы станция быстро сгорает. В 90% частных домов выгоднее 1-фазный генератор с объединением фаз через рубильник." },
                  { bad: "Ошибка №5. Экономия на сечении кабеля при длинной трассе", why: "Если генератор стоит в 25 метрах от дома, тонкий провод даёт падение напряжения до 185–190 В, и насосы не могут запуститься." }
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

              {/* Раздел 5: Практический кейс */}
              <h2 id="gen-5" className="text-2xl font-bold text-gray-900 mt-10 mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#DC2626] text-white text-sm font-extrabold flex items-center justify-center shrink-0">5</span>
                Случай из моей практики в Медеуском районе (Горный Гигант)
              </h2>
              <div className="bg-slate-50 border-l-4 border-slate-800 p-6 rounded-r-2xl mb-8 text-sm text-gray-700 leading-relaxed space-y-3">
                <p>
                  Зимой меня вызвали в коттедж на Горном Гиганте: хозяева купили хороший бензиновый генератор на 7,5 кВт, подключили его сами, но при отключении света газовый котёл Buderus уходил в аварию, а свет в доме начинал мерцать.
                </p>
                <p>
                  При осмотре я увидел две классические ошибки: генератор не был заземлён вообще, а к 3-фазному щиту дома подали питание только на одну фазу без перемычки — в итоге половина комнат и котельная остались без напряжения. За 3 часа я смонтировал реверсивный рубильник 4P на 63 А, перераспределил критические линии (котёл, насосы, ворота, холодильники) на резервную группу и сделал контур заземления. Котёл запустился с первого раза, и теперь вся семья зимует спокойно.
                </p>
              </div>

              {/* Раздел 6: Цены и районы */}
              <h2 id="gen-6" className="text-2xl font-bold text-gray-900 mt-10 mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#DC2626] text-white text-sm font-extrabold flex items-center justify-center shrink-0">6</span>
                Цены на установку генератора в Алматы (2026)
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
                      ["Подключение генератора через перекидной рубильник I–0–II", "от 25 000 ₸"],
                      ["Монтаж и пусконаладка блока АВР (автозапуск)", "от 45 000 ₸"],
                      ["Прокладка силового кабеля до щитка (за 1 м)", "от 800 ₸/м"],
                      ["Монтаж контура заземления для генератора", "от 20 000 ₸"],
                      ["Выделение резервной группы (котёл + насосы + свет)", "от 15 000 ₸"],
                    ].map(([name, price], i) => (
                      <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="p-4 text-gray-700">{name}</td>
                        <td className="p-4 text-right font-bold text-[#DC2626]">{price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Гео-привязка */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 md:p-8 my-10">
                <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <MapPin className="text-[#DC2626]" size={22} />
                  Установка генератора в вашем районе Алматы и пригороде
                </h3>
                <p className="text-sm text-gray-600 mb-5">
                  Выезжаю во все 8 районов Алматы, а также в Каскелен, Талгар, Бесагаш, Туздыбастау и Есик:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {seoData.districts.map((d) => (
                    <Link
                      key={d.id}
                      to={`/uslugi/ustanovka-generatora/${d.id}`}
                      className="flex items-center justify-between bg-white px-4 py-3 rounded-xl border border-slate-200 hover:border-[#DC2626] hover:text-[#DC2626] text-sm font-semibold text-gray-800 transition-all"
                    >
                      <span>Установка генератора — {d.name}</span>
                      <span className="text-xs text-green-700 font-bold">{d.arrivalTime}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="bg-red-50 border-t border-red-100 p-8 md:p-12 text-center">
              <Zap size={40} className="text-[#DC2626] mx-auto mb-4" />
              <h3 className="text-2xl font-extrabold text-red-700 mb-3">
                Нужна безопасная установка генератора в Алматы?
              </h3>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Позвоните мне напрямую — помогу подобрать мощность, схему (АВР или рубильник I–0–II) и подключу ваш дом под ключ с гарантией.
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

export default BlogPostGenerator;
