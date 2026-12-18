import SEO from "../components/SEO";
import { Calendar, User, ArrowLeft, Thermometer, Phone, CheckCircle2, AlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";

const BlogPostFloorHeating = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <SEO
        title="Электрический тёплый пол в Алматы 2026: реальный расход, выбор и монтаж | Мастер Манас"
        description="Как выбрать и смонтировать электрический тёплый пол в квартире или доме в Алматы в 2026 году: кабель, маты, ИК-плёнка, реальный расход кВт с Wi-Fi терморегулятором и цены."
        keywords="тёплый пол Алматы 2026, монтаж тёплого пола Алматы, электрический тёплый пол расход, ремонт тёплого пола, терморегулятор Wi-Fi"
        canonical="https://manasmaster.kz/blog/floorheating"
      />

      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": "Электрический тёплый пол в Алматы: реальный расход, выбор системы и ошибки монтажа",
          "description": "Сравнение кабельного пола, матов под плитку и ИК-плёнки для квартир Алматы в 2026 году. Расчёт счетов за свет и частые ошибки при укладке.",
          "datePublished": "2024-03-10",
          "dateModified": "2026-12-18",
          "author": { "@type": "Person", "name": "Манас" },
          "publisher": { "@type": "Organization", "name": "Мастер Манас" },
          "image": "https://manasmaster.kz/images/blog/floorheating.png",
          "mainEntityOfPage": "https://manasmaster.kz/blog/floorheating"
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
                src="/images/blog/floorheating.png"
                alt="Монтаж электрического тёплого пола в квартире Алматы"
                title="Электрический тёплый пол — монтаж и ремонт в Алматы"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full">
                <div className="flex flex-wrap gap-3 mb-4">
                  <span className="bg-[#DC2626] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Комфорт</span>
                  <span className="bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Зима 2026</span>
                </div>
                <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
                  Электрический тёплый пол в Алматы: реальный расход, выбор и ошибки монтажа
                </h1>
                <div className="flex flex-wrap items-center gap-6 text-sm text-gray-300 font-medium">
                  <span className="flex items-center gap-2"><Calendar size={18} /> Обновлено: 18 Декабря 2026</span>
                  <span className="flex items-center gap-2"><User size={18} /> Мастер Манас</span>
                </div>
              </div>
            </div>

            <div className="p-8 md:p-12 lg:px-16 text-gray-700 font-medium leading-relaxed font-sans">
              <p className="text-xl text-gray-600 italic border-l-4 border-red-500 pl-6 py-2 mb-10 leading-relaxed">
                В алматинских квартирах с керамогранитом на кухне, в прихожей и ванной электрический тёплый пол давно стал стандартом комфорта — особенно в холодные месяцы и в межсезонье. Разбираем, какую систему выбрать в 2026 году, сколько она реально потребляет и какие ошибки чаще всего выводят пол из строя.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">Какой тёплый пол выбрать под ваше покрытие?</h2>
              <div className="space-y-4 mb-8">
                {[
                  {
                    title: "Нагревательный мат под плитку и керамогранит",
                    desc: "Самый популярный вариант в квартирах Алматы. Тонкий двухжильный кабель на сетке укладывается прямо в плиточный клей, не «съедает» высоту потолка и прогревает пол за 20–30 минут.",
                    price: "от 3 500 ₸/м²"
                  },
                  {
                    title: "Резистивный кабель в цементную стяжку (3–5 см)",
                    desc: "Идеален для балконов, лоджий, частных домов и чернового ремонта. Дольше прогревается, но работает как аккумулятор тепла и позволяет гибко задавать шаг укладки.",
                    price: "от 2 500 ₸/м²"
                  },
                  {
                    title: "Инфракрасная плёнка под ламинат или кварцвинил",
                    desc: "Сухой монтаж без клея и стяжки. Важно: используйте только под покрытия с маркировкой совместимости с тёплым полом и ограничивайте температуру датчиком до 27 °C.",
                    price: "от 3 000 ₸/м²"
                  },
                ].map((item, i) => (
                  <div key={i} className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <h3 className="font-bold text-gray-900">{item.title}</h3>
                      <span className="shrink-0 font-bold text-[#DC2626] text-sm">{item.price}</span>
                    </div>
                    <p className="text-gray-600 text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>

              <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">Сколько реально тратит тёплый пол в месяц?</h2>
              <p className="mb-4">
                Возьмём типовой санузел с площадью обогрева 3 м² (мощность мата 150 Вт/м² = 450 Вт). С программируемым или Wi-Fi терморегулятором пол активно греет только 4–6 часов в сутки — утром и вечером, а остальное время поддерживает температуру или спит.
              </p>
              <p className="mb-6">
                В результате расход составляет всего около <strong>50–75 кВт·ч в месяц</strong> на один санузел. При тарифах Алматы это вполне комфортная сумма за сухую и тёплую плитку каждый день.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">4 главные ошибки при монтаже, из-за которых пол перегорает</h2>
              <ul className="space-y-3 mb-6">
                {[
                  "Укладка кабеля под глухую мебель без ножек, стиральную машину или тумбу — возникает локальный перегрев («запирание тепла») и обрыв жилы",
                  "Отсутствие замера сопротивления до и после укладки плитки — повреждение кабеля шпателем обнаруживается слишком поздно",
                  "Укладка датчика температуры без гофротрубы — при выходе датчика из строя его невозможно заменить без демонтажа плитки",
                  "Включение тёплого пола раньше полного высыхания клея (14 дней) или стяжки (28 дней) — появляются воздушные пустоты и перегрев",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 size={20} className="text-green-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="bg-amber-50 border-l-4 border-amber-400 p-6 rounded-r-2xl my-8">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="text-amber-500 shrink-0 mt-1" size={22} />
                  <p className="m-0 font-medium text-amber-950 text-sm">
                    Если тёплый пол перестал греть — не спешите вскрывать всю плитку! Сначала проверяем терморегулятор и датчик (в 60% случаев причина именно в них). А если повреждён сам кабель — находим точку обрыва с точностью до одной плитки и ставим герметичную ремонтную муфту.
                  </p>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">Цены на монтаж и ремонт тёплого пола в Алматы (2026)</h2>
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
                      ["Монтаж нагревательного мата под плитку (за 1 м²)", "от 3 500 ₸"],
                      ["Укладка греющего кабеля в стяжку (за 1 м²)", "от 2 500 ₸"],
                      ["Монтаж ИК-плёнки под ламинат (за 1 м²)", "от 3 000 ₸"],
                      ["Установка и подключение механического терморегулятора", "от 4 000 ₸"],
                      ["Установка и настройка Wi-Fi / сенсорного терморегулятора", "от 6 000 ₸"],
                      ["Диагностика, поиск обрыва кабеля и ремонт муфтой", "от 25 000 ₸"],
                    ].map(([name, price], i) => (
                      <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="p-4 text-gray-700">{name}</td>
                        <td className="p-4 text-right font-bold text-[#DC2626]">{price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-6">Частые вопросы (FAQ)</h2>
              <div className="space-y-5 mb-8">
                {[
                  {
                    q: "Стоит ли переплачивать за Wi-Fi терморегулятор?",
                    a: "Да: вы сможете управлять нагревом со смартфона, настроить расписание на будни и выходные и снизить расход электроэнергии на 30–50%. Разница в цене окупается за 1–2 отопительных сезона."
                  },
                  {
                    q: "Нужно ли подключать тёплый пол через УЗО?",
                    a: "Обязательно! Особенно в ванной, прихожей и на балконе. Для влажных помещений ставится УЗО или дифавтомат на 10–30 мА, а защитный экран кабеля подключается к заземлению."
                  },
                  {
                    q: "Можно ли укоротить нагревательный кабель, если он оказался длиннее?",
                    a: "Категорически нет — резистивный кабель и маты резать нельзя, иначе резко возрастёт мощность на метр и кабель перегорит. Подбирать комплект нужно точно по «чистой» площади пола без мебели."
                  },
                ].map((faq, i) => (
                  <div key={i} className="bg-gray-50 rounded-2xl p-6">
                    <h3 className="font-bold text-gray-900 mb-2">{faq.q}</h3>
                    <p className="text-gray-600 text-sm">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-red-50 border-t border-red-100 p-8 md:p-12 text-center">
              <Thermometer size={40} className="text-orange-500 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-red-700 mb-4">Нужен монтаж или ремонт тёплого пола в Алматы?</h3>
              <p className="text-gray-600 mb-6">Рассчитаем мощность, уложим кабель или мат, подключим Wi-Fi терморегулятор и проверим сопротивление приборами. Гарантия на монтаж.</p>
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

export default BlogPostFloorHeating;
