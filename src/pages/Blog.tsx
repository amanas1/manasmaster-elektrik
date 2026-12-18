import SEO from "../components/SEO";
import { Calendar, User, ArrowRight, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const Blog = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("Все статьи");

  const posts = [
    {
      id: 15,
      title: "Установка генератора в Алматы: АВР, рубильник I–0–II и 5 опасных ошибок",
      excerpt: "Подробное руководство от мастера Манаса: расчёт пусковых токов, подключение резервного питания для котла и дома, схема и цены 2026 года.",
      date: "19 Декабря 2026",
      author: "Мастер Манас",
      image: "/images/blog/generator-ats-panel.jpg",
      category: "Техника",
      link: "/blog/ustanovka-generatora"
    },
    {
      id: 16,
      title: "Ремонт люстры в Алматы: замена LED-драйвера, блока пульта и проводки",
      excerpt: "Почему не стоит выбрасывать сгоревшую светодиодную люстру: диагностика драйвера, схема ремонта за 1 визит и 5 ошибок при ремонте.",
      date: "19 Декабря 2026",
      author: "Мастер Манас",
      image: "/images/blog/chandelier-repair-driver.jpg",
      category: "Освещение",
      link: "/blog/remont-lustry"
    },
    {
      id: 17,
      title: "Вызвать электрика в Алматы 24/7: как проходит срочный выезд и честная смета",
      excerpt: "Что сделать в первые 2 минуты при пропаже света, как отличить мастера с приборами от посредников и базовые цены 2026 года.",
      date: "19 Декабря 2026",
      author: "Мастер Манас",
      image: "/images/blog/electrician-emergency-kit.jpg",
      category: "Безопасность",
      link: "/blog/vyzov-elektrika"
    },
    {
      id: 1,
      title: "Электробезопасность в доме: главные правила",
      excerpt: "Разбираем основные правила безопасности при работе с электричеством. Узнайте, как защитить свой дом от пожара и удара током.",
      date: "16 Марта 2024",
      author: "Мастер Манас",
      image: "/images/blog/safety.png",
      category: "Безопасность",
      link: "/blog/safety"
    },
    {
      id: 2,
      title: "Установка люстры в Алматы: монтаж на натяжной и бетонный потолок",
      excerpt: "Пошаговое руководство от мастера Манаса: выбор крепежа под вес люстры, схема на 2 клавиши, защита натяжного потолка и цены 2026.",
      date: "19 Декабря 2026",
      author: "Мастер Манас",
      image: "/images/blog/chandelier-install-stretch.jpg",
      category: "Освещение",
      link: "/blog/lighting"
    },
    {
      id: 3,
      title: "Признаки неисправной проводки в 2026 году: когда срочно звать электрика",
      excerpt: "7 реальных симптомов аварийной проводки в старом фонде и новостройках Алматы: нагрев розеток, выбивание автоматов зимой и цены на ремонт.",
      date: "18 Декабря 2026",
      author: "Мастер Манас",
      image: "/images/blog/wiring.png",
      category: "Ремонт",
      link: "/blog/wiring"
    },
    {
      id: 4,
      title: "Современный электрощит, УЗО и реле напряжения: стандарт безопасности 2026",
      excerpt: "Как правильно собрать щит в Алматы: защита от скачков напряжения 380 В, распределение линий, выбор автоматов и цены на монтаж.",
      date: "18 Декабря 2026",
      author: "Мастер Манас",
      image: "/images/blog/shield.png",
      category: "Защита",
      link: "/blog/shield"
    },
    {
      id: 5,
      title: "Подключение мощной бытовой техники в Алматы: плита, бойлер, духовка и обогреватели",
      excerpt: "Подбор сечения кабеля, розеток 32 А, УЗО 10 мА для ванной и безопасное подключение зимних обогревателей без перегрузки сети.",
      date: "18 Декабря 2026",
      author: "Мастер Манас",
      image: "/images/blog/appliances.png",
      category: "Техника",
      link: "/blog/appliances"
    },
    {
      id: 6,
      title: "Энергосбережение и умный дом: с чего начать",
      excerpt: "Как сделать свой дом умнее и начать экономить на счетах за электричество. Обзор систем автоматизации и умного освещения.",
      date: "11 Марта 2024",
      author: "Мастер Манас",
      image: "/images/blog/smarthome.png",
      category: "Технологии",
      link: "/blog/smarthome"
    },
    {
      id: 7,
      title: "Электрический тёплый пол в Алматы: реальный расход, выбор и ошибки монтажа",
      excerpt: "Сравниваем кабель, маты под плитку и ИК-плёнку, считаем реальный расход с Wi-Fi терморегулятором и разбираем 4 главные ошибки укладки.",
      date: "18 Декабря 2026",
      author: "Мастер Манас",
      image: "/images/blog/floorheating.png",
      category: "Комфорт",
      link: "/blog/floorheating"
    },
    {
      id: 8,
      title: "Защита техники: зачем нужен ИБП для дома",
      excerpt: "Как защитить компьютер, котел и дорогую электронику от внезапных отключений света и скачков напряжения с помощью ИБП.",
      date: "9 Марта 2024",
      author: "Мастер Манас",
      image: "/images/blog/ups.png",
      category: "Защита",
      link: "/blog/ups"
    },
    {
      id: 9,
      title: "Автоматизация освещения и промышленных процессов",
      excerpt: "Обзор современных систем управления светом и внедрение ПЛК для автоматизации частных домов и малых производств.",
      date: "8 Марта 2024",
      author: "Мастер Манас",
      image: "/images/blog/automation.png",
      category: "Технологии",
      link: "/blog/automation"
    },
    {
      id: 10,
      title: "Ландшафтное освещение: магия света в саду",
      excerpt: "Как правильно спланировать и смонтировать уличное освещение. Типы светильников, защита от влаги и управление сценариями.",
      date: "7 Марта 2024",
      author: "Мастер Манас",
      image: "/images/blog/landscape.png",
      category: "Освещение",
      link: "/blog/landscape"
    },
    {
      id: 11,
      title: "Аварийное освещение: безопасность превыше всего",
      excerpt: "Почему важно устанавливать системы аварийного освещения в офисах и многоквартирных домах. Нормы и современные решения.",
      date: "6 Марта 2024",
      author: "Мастер Манас",
      image: "/images/blog/emergency.png",
      category: "Безопасность",
      link: "/blog/emergency",
      alt: "Аварийное освещение и системы безопасности в Алматы",
      titleTag: "Аварийное освещение: правила и нормы монтажа"
    },
    {
      id: 12,
      title: "Установка зарядной станции для электромобиля",
      excerpt: "Что нужно знать перед покупкой и установкой зарядки для EV дома. Расчет мощности, выбор кабеля и правила монтажа в гараже.",
      date: "5 Марта 2024",
      author: "Мастер Манас",
      image: "/images/blog/ev.png",
      category: "Техника",
      link: "/blog/ev",
      alt: "Монтаж зарядной станции для электромобиля в частном доме",
      titleTag: "Установка зарядки для электромобиля (EV) в Алматы"
    },
    {
      id: 13,
      title: "Как защитить квартиру от потопа: защита от протечек",
      excerpt: "Полное руководство по выбору и монтажу систем Neptun, Аквасторож и Gidrolock. Как датчики протечки и электрокраны спасают ремонт.",
      date: "20 Марта 2024",
      author: "Мастер Манас",
      image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800",
      category: "Сантехника",
      link: "/blog/plumbing-leaks"
    },
    {
      id: 14,
      title: "Жесткая вода в Алматы: как сберечь сантехнику",
      excerpt: "Почему горная вода быстро выводит из строя ТЭНы, смесители и трубы? Способы очистки, выбор магистральных фильтров и умягчителей.",
      date: "21 Марта 2024",
      author: "Мастер Манас",
      image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=800",
      category: "Сантехника",
      link: "/blog/plumbing-water"
    }
  ];

  const categoriesWithCount = [
    { name: "Все статьи", count: posts.length },
    ...Array.from(new Set(posts.map(post => post.category))).map(cat => ({
      name: cat,
      count: posts.filter(post => post.category === cat).length
    }))
  ];

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === "Все статьи" || post.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <SEO 
        title="Блог профессионального электрика Алматы | Полезные статьи и советы"
        description="Полезные статьи об электромонтажных работах, безопасности, выборе светильников и современных технологиях в Алматы. Советы от мастеров Мастер Манас."
        keywords="электрик Алматы статьи, советы электрика, электромонтажные работы Алматы, безопасность электрики, ремонт проводки советы"
        canonical="https://manasmaster.kz/blog"
      />

      {/* Structured Data: Blog */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Blog",
          "name": "Блог Мастер Манас — Электрик Алматы",
          "description": "Полезные статьи об электрике и электромонтаже в Алматы",
          "publisher": {
            "@type": "Organization",
            "name": "Мастер Манас",
            "logo": {
              "@type": "ImageObject",
              "url": "https://manasmaster.kz/favicon.png"
            }
          },
          "blogPost": posts.map(post => ({
            "@type": "BlogPosting",
            "headline": post.title,
            "description": post.excerpt,
            "image": `https://manasmaster.kz${post.image}`,
            "datePublished": post.date,
            "author": {
              "@type": "Person",
              "name": "Манас"
            }
          }))
        })}
      </script>
      
      {/* Hero Section */}
      <section className="bg-[#DC2626] text-white pt-16 pb-12 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Блог об электрике</h1>
          <p className="text-xl text-red-100 max-w-2xl mx-auto mb-10">
            Полезные статьи, советы и инструкции от профессиональных мастеров Алматы. Узнайте больше о безопасности и современных технологиях.
          </p>

          <div className="relative max-w-2xl mx-auto">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Поиск по статьям..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-xl text-gray-900 border-0 focus:ring-4 focus:ring-white/20 outline-none shadow-lg text-lg"
            />
          </div>
        </div>
      </section>

      {/* Categories Horizontal Scroll */}
      <section className="bg-white border-b sticky top-[72px] z-40 py-4 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide justify-center">
            {categoriesWithCount.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setActiveCategory(cat.name)}
                className={`flex items-center gap-2 whitespace-nowrap px-5 py-2.5 rounded-full font-semibold transition-all ${
                  activeCategory === cat.name 
                    ? "bg-[#DC2626] text-white shadow-md shadow-red-500/30" 
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {cat.name}
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                  activeCategory === cat.name ? "bg-white text-[#DC2626]" : "bg-white text-gray-500"
                }`}>
                  {cat.count}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="mb-10 text-center md:text-left">
            <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Рекомендуемые статьи</h2>
            <p className="text-gray-500 text-lg">Самые полезные и популярные материалы от наших экспертов</p>
          </div>

          {filteredPosts.length === 0 ? (
             <div className="text-center py-20">
               <div className="text-4xl mb-4">🔍</div>
               <h3 className="text-2xl font-bold text-gray-900 mb-2">Ничего не найдено</h3>
               <p className="text-gray-500">Попробуйте изменить поисковый запрос или выбрать другую категорию</p>
             </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredPosts.map((post) => (
              <article key={post.id} className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all flex flex-col group">
                <div className="h-64 overflow-hidden relative">
                  <div className="absolute top-4 left-4 bg-[#DC2626] text-white text-xs font-bold px-3 py-1 rounded-full z-20">
                    {post.category}
                  </div>
                  <img 
                    src={post.image} 
                    alt={`${post.title} — полезные советы и инструкции от профессионального мастера в Алматы`} 
                    title={`${post.title}: Узнать больше в блоге Мастера Манаса`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                </div>
                <div className="p-8 flex flex-col flex-1">
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                    <span className="flex items-center gap-1"><Calendar size={16} /> {post.date}</span>
                    <span className="flex items-center gap-1"><User size={16} /> {post.author}</span>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-[#DC2626] transition-colors line-clamp-2">
                    {post.title}
                  </h2>
                  <p className="text-gray-600 mb-6 flex-1 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <Link 
                    to={post.link} 
                    className="inline-flex items-center text-[#DC2626] font-bold hover:text-[#B91C1C] transition-colors group/link w-fit"
                  >
                    Читать статью
                    <ArrowRight size={18} className="ml-2 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </article>
            ))}
            </div>
          )}

          <div className="mt-12 text-center">
             <button className="px-8 py-3 border-2 border-[#DC2626] text-[#DC2626] font-bold rounded-xl hover:bg-red-50 transition-colors">
               Загрузить еще
             </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
