import SEO from "../components/SEO";
import { Calendar, User, ArrowLeft, ShieldCheck, Phone, AlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";

const BlogPostShield = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <SEO
        title="Современный электрощит, УЗО и реле напряжения в 2026 году | Мастер Манас Алматы"
        description="Как правильно собрать электрощит в квартире или доме в Алматы: выбор автоматов, УЗО 10/30 мА и реле контроля напряжения от скачков 380 В. Актуальные цены 2026 года."
        keywords="электрощит Алматы, сборка щита 2026, УЗО установка, реле напряжения Алматы, замена щитка, электрик Алматы"
        canonical="https://manasmaster.kz/blog/shield"
      />

      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": "Современный электрощит, УЗО и реле напряжения: стандарт безопасности 2026 года",
          "description": "Полное руководство по сборке квартирного и домового электрощита в Алматы: схема групп, выбор брендов автоматики и защита от скачков напряжения.",
          "datePublished": "2024-03-13",
          "dateModified": "2026-12-18",
          "author": { "@type": "Person", "name": "Манас" },
          "publisher": { "@type": "Organization", "name": "Мастер Манас" },
          "image": "https://manasmaster.kz/images/blog/shield.png",
          "mainEntityOfPage": "https://manasmaster.kz/blog/shield"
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
                src="/images/blog/shield.png"
                alt="Сборка современного электрощита с УЗО и реле напряжения в Алматы"
                title="Современный электрощит и УЗО — Мастер Манас"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full">
                <div className="flex flex-wrap gap-3 mb-4">
                  <span className="bg-[#DC2626] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Защита</span>
                  <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Стандарт 2026</span>
                </div>
                <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
                  Современный электрощит, УЗО и реле напряжения: стандарт безопасности 2026
                </h1>
                <div className="flex flex-wrap items-center gap-6 text-sm text-gray-300 font-medium">
                  <span className="flex items-center gap-2"><Calendar size={18} /> Обновлено: 18 Декабря 2026</span>
                  <span className="flex items-center gap-2"><User size={18} /> Мастер Манас</span>
                </div>
              </div>
            </div>

            <div className="p-8 md:p-12 lg:px-16 text-gray-700 font-medium leading-relaxed font-sans">
              <p className="text-xl text-gray-600 italic border-l-4 border-red-500 pl-6 py-2 mb-10 leading-relaxed">
                Грамотно собранный электрощит — это страховка для всей вашей техники и безопасность семьи. В 2026 году в квартирах и коттеджах Алматы уже недостаточно поставить пару обычных автоматов: перепады напряжения, индукционные плиты и влажные зоны требуют продуманной трёхуровневой защиты.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">Из чего состоит надёжный щит в 2026 году?</h2>
              <p className="mb-4">
                Независимо от того, делаете ли вы ремонт в новостройке или обновляете электрику в доме старой постройки, в современном щите должны присутствовать 5 базовых узлов:
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  { title: "Вводной двухполюсный автомат (или рубильник)", desc: "Позволяет одним движением полностью обесточить квартиру при отъезде или аварии и защищает вводной кабель от короткого замыкания." },
                  { title: "Реле контроля напряжения (РКН)", desc: "Критически важно для Алматы и пригорода: при обрыве нуля в подъезде или на подстанции в розетки может прийти 300–380 В. Реле отключает питание за 0,02–0,04 секунды и спасает холодильник, котёл, телевизоры и кондиционеры." },
                  { title: "УЗО (устройство защитного отключения)", desc: "Защищает именно человека. При утечке тока на корпус стиральной машины, бойлера или повреждённый провод УЗО мгновенно размыкает цепь." },
                  { title: "Групповые автоматы с правильной характеристикой", desc: "Делят квартиру на независимые линии: свет, розетки комнат, кухня, ванная, тёплый пол, плита. Если сработает одна линия — остальная квартира останется со светом." },
                  { title: "Дифавтоматы (АВДТ) для особо ответственных линий", desc: "Объединяют автомат и УЗО в компактном корпусе — удобно для влажных зон и при ограниченном месте в щите." },
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 bg-gray-50 p-4 rounded-xl">
                    <ShieldCheck size={20} className="text-[#DC2626] shrink-0 mt-1" />
                    <div>
                      <span className="font-bold text-gray-900">{item.title}: </span>
                      <span className="text-gray-600 text-sm">{item.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">Почему реле напряжения окупается с первого скачка?</h2>
              <p className="mb-4">
                Стоимость хорошего реле напряжения (например, Zubr, Новатек-Электро или RBUZ) с установкой — в пределах 20–30 тысяч тенге. При этом ремонт одной только платы газового котла или инверторного холодильника после скачка 380 В обходится в 80–150 тысяч тенге.
              </p>
              <p className="mb-6">
                Мы настраиваем пороги отключения под стандарты сети (обычно нижний порог 190–195 В, верхний 250–255 В) и выставляем задержку повторного включения 3–5 минут, чтобы компрессор холодильника не вышел из строя от частых пусков.
              </p>

              <div className="bg-amber-50 border-l-4 border-amber-400 p-6 rounded-r-2xl my-8">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="text-amber-500 shrink-0 mt-1" size={22} />
                  <p className="m-0 font-medium text-amber-950 text-sm">
                    Важно для ванной и санузла: для бойлера, стиральной машины и тёплого пола в ванной обязательно устанавливайте УЗО или дифавтомат с током утечки 10 мА (тип А). Он реагирует даже на пульсирующие токи утечки современной инверторной техники.
                  </p>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">Рекомендуемое распределение групп в квартире</h2>
              <div className="overflow-x-auto mb-8">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="bg-red-50">
                      <th className="text-left p-4 font-bold text-gray-900 rounded-tl-lg">Линия / потребитель</th>
                      <th className="text-center p-4 font-bold text-gray-900">Кабель</th>
                      <th className="text-center p-4 font-bold text-gray-900">Автомат</th>
                      <th className="text-right p-4 font-bold text-gray-900 rounded-tr-lg">Дифзащита</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["Освещение комнат и коридора", "3×1,5 мм²", "10 А", "Опционально 30 мА"],
                      ["Розетки спален и гостиной", "3×2,5 мм²", "16 А", "УЗО 30 мА"],
                      ["Кухонные розетки (чайник, СВЧ, посудомойка)", "3×2,5 мм²", "16 А", "УЗО 30 мА (тип А)"],
                      ["Индукционная плита / варочная панель", "3×6 мм²", "32 А", "УЗО 30 мА / АВДТ"],
                      ["Стиральная машина и бойлер", "3×2,5 мм²", "16 А", "АВДТ 10 мА (тип А)"],
                      ["Тёплый пол и сплит-системы", "3×2,5 мм²", "16 А", "УЗО 30 мА"],
                    ].map(([group, cable, amp, uzo], i) => (
                      <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="p-4 text-gray-700">{group}</td>
                        <td className="p-4 text-center text-gray-600">{cable}</td>
                        <td className="p-4 text-center font-semibold text-blue-600">{amp}</td>
                        <td className="p-4 text-right text-gray-600">{uzo}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">Цены на сборку и модернизацию электрощита в Алматы (2026)</h2>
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
                      ["Сборка квартирного щита (до 12 модулей) с маркировкой", "от 15 000 ₸"],
                      ["Сборка щита на 24–36 модулей (дом / большая квартира)", "от 30 000 ₸"],
                      ["Перенос щитка с лестничной площадки в квартиру", "от 12 000 ₸"],
                      ["Установка и настройка реле контроля напряжения", "от 5 000 ₸"],
                      ["Замена автомата / установка УЗО или дифавтомата", "от 1 500 ₸"],
                    ].map(([name, price], i) => (
                      <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="p-4 text-gray-700">{name}</td>
                        <td className="p-4 text-right font-bold text-[#DC2626]">{price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-6">Ответы на частые вопросы</h2>
              <div className="space-y-5 mb-8">
                {[
                  {
                    q: "Какую марку автоматов выбрать в Алматы, чтобы не нарваться на подделку?",
                    a: "В 2026 году стабильно хорошо показывают себя Schneider Electric (Acti9 / Easy9), Hager, ABB и Chint (для бюджетных проектов). Покупать модульку лучше у официальных дистрибьюторов — я помогаю с подбором и проверкой оригинальности."
                  },
                  {
                    q: "Нужно ли подписывать автоматы в щите?",
                    a: "Обязательно. На каждый собранный щит я делаю понятную наклейку-схему, чтобы любой член семьи за 2 секунды понимал, какой автомат отвечает за кухню, санузел или розетки."
                  },
                  {
                    q: "Зачем ежемесячно нажимать кнопку TEST на УЗО?",
                    a: "Это проверяет механику расцепителя. Если кнопка сработала и рычажок опустился — защита исправна. Если нет — УЗО нужно срочно заменить."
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
              <ShieldCheck size={40} className="text-[#DC2626] mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-red-700 mb-4">
                Нужна <Link to="/sborka-schitov-almaty" className="underline">сборка или замена электрощита в Алматы</Link>?
              </h3>
              <p className="text-gray-600 mb-6">Собираем аккуратные, безопасные щиты с маркировкой линий, УЗО и реле напряжения. Гарантия на монтаж.</p>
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

export default BlogPostShield;
