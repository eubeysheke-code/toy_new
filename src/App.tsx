import { Camera, Search, Truck, Clock, Target, Zap, Phone, MapPin, Instagram } from 'lucide-react';

const WHATSAPP_LINK = "https://wa.me/qr/42OXO5G34RTZL1";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm border-b border-brand-mint/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-brand-yellow rounded-full flex items-center justify-center shadow-sm">
              <Search className="w-6 h-6 text-orange-500" />
            </div>
            <span className="font-heading font-bold text-2xl tracking-tight text-slate-800">
              toy<span className="text-brand-coral">.kg</span>
            </span>
          </div>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center px-6 py-2.5 text-sm font-bold text-white transition-all bg-brand-coral rounded-full hover:bg-brand-coral-dark hover:shadow-lg hover:-translate-y-0.5"
          >
            Найти игрушку
          </a>
        </div>
      </header>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative pt-16 pb-24 lg:pt-24 lg:pb-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-yellow/30 to-brand-mint/20 -z-10" />
          
          {/* Decorative blobs */}
          <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-96 h-96 bg-brand-yellow/40 rounded-full blur-3xl -z-10" />
          <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-80 h-80 bg-brand-mint/40 rounded-full blur-3xl -z-10" />

          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
              Найдем и доставим любую игрушку в Бишкеке <span className="text-brand-coral relative whitespace-nowrap">по фото!<svg className="absolute w-full h-3 -bottom-1 left-0 text-brand-yellow/80 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="transparent" strokeLinecap="round"/></svg></span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              Не тратьте время на поиски. Загрузите фото или опишите, что хочет ребенок, а мы найдем это в магазинах Бишкека и привезем прямо домой.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all bg-brand-coral rounded-full hover:bg-brand-coral-dark hover:shadow-xl hover:-translate-y-1"
              >
                <Camera className="w-6 h-6 mr-2" />
                Загрузить фото / Оставить заявку
              </a>
            </div>
            
            {/* Trust indicators */}
            <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-slate-500">
              <div className="flex items-center gap-1.5 bg-white/60 px-3 py-1.5 rounded-full shadow-sm">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                Работаем по всему Бишкеку
              </div>
              <div className="flex items-center gap-1.5 bg-white/60 px-3 py-1.5 rounded-full shadow-sm">
                <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                Оплата при получении
              </div>
            </div>
          </div>
        </section>

        {/* How it Works */}
        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Как это работает</h2>
              <div className="w-24 h-1.5 bg-brand-mint mx-auto rounded-full"></div>
            </div>

            <div className="grid md:grid-cols-3 gap-10 relative">
              {/* Connecting line for desktop */}
              <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-slate-100 -z-10"></div>

              {/* Step 1 */}
              <div className="flex flex-col items-center text-center relative">
                <div className="w-24 h-24 bg-brand-yellow/30 rounded-full flex items-center justify-center mb-6 shadow-sm border-4 border-white">
                  <Camera className="w-10 h-10 text-orange-500" />
                </div>
                <div className="absolute top-0 right-1/4 md:right-0 -translate-y-2 translate-x-4 w-8 h-8 bg-brand-coral text-white rounded-full flex items-center justify-center font-bold text-sm shadow-md">1</div>
                <h3 className="font-heading text-xl font-bold text-slate-800 mb-3">Отправьте фото</h3>
                <p className="text-slate-600">Скиньте фото игрушки или скриншот из интернета нам в WhatsApp.</p>
              </div>

              {/* Step 2 */}
              <div className="flex flex-col items-center text-center relative">
                <div className="w-24 h-24 bg-brand-mint/30 rounded-full flex items-center justify-center mb-6 shadow-sm border-4 border-white">
                  <Search className="w-10 h-10 text-emerald-600" />
                </div>
                <div className="absolute top-0 right-1/4 md:right-0 -translate-y-2 translate-x-4 w-8 h-8 bg-brand-coral text-white rounded-full flex items-center justify-center font-bold text-sm shadow-md">2</div>
                <h3 className="font-heading text-xl font-bold text-slate-800 mb-3">Мы ищем</h3>
                <p className="text-slate-600">Проверяем наличие по всем базам, магазинам и складам Бишкека.</p>
              </div>

              {/* Step 3 */}
              <div className="flex flex-col items-center text-center relative">
                <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mb-6 shadow-sm border-4 border-white">
                  <Truck className="w-10 h-10 text-blue-500" />
                </div>
                <div className="absolute top-0 right-1/4 md:right-0 -translate-y-2 translate-x-4 w-8 h-8 bg-brand-coral text-white rounded-full flex items-center justify-center font-bold text-sm shadow-md">3</div>
                <h3 className="font-heading text-xl font-bold text-slate-800 mb-3">Курьер у двери</h3>
                <p className="text-slate-600">Согласовываем цену и доставляем игрушку прямо к вам домой.</p>
              </div>
            </div>

            <div className="mt-16 text-center">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all bg-brand-coral rounded-full hover:bg-brand-coral-dark hover:shadow-xl hover:-translate-y-1"
              >
                Найти игрушку прямо сейчас
              </a>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-20 bg-slate-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Почему выбирают нас</h2>
              <div className="w-24 h-1.5 bg-brand-yellow mx-auto rounded-full"></div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center mb-6">
                  <Clock className="w-7 h-7 text-orange-500" />
                </div>
                <h3 className="font-heading text-xl font-bold text-slate-800 mb-3">Экономия времени</h3>
                <p className="text-slate-600 leading-relaxed">Вам больше не нужно ездить по пробкам из одного магазина в другой. Мы сделаем всю работу за вас.</p>
              </div>

              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center mb-6">
                  <Target className="w-7 h-7 text-emerald-600" />
                </div>
                <h3 className="font-heading text-xl font-bold text-slate-800 mb-3">100% попадание</h3>
                <p className="text-slate-600 leading-relaxed">Ребенок просит конкретного героя? Мы найдем именно ту игрушку, которую он хочет, без компромиссов.</p>
              </div>

              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                  <Zap className="w-7 h-7 text-blue-500" />
                </div>
                <h3 className="font-heading text-xl font-bold text-slate-800 mb-3">Быстрая доставка</h3>
                <p className="text-slate-600 leading-relaxed">Оперативно выкупаем и доставляем заказ курьером до вашей двери в удобное для вас время.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-brand-mint/20 -z-10" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/40 rounded-full blur-3xl -z-10" />
          
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
              Готовы порадовать ребенка?
            </h2>
            <p className="text-xl text-slate-700 mb-10 max-w-2xl mx-auto">
              Напишите нам в WhatsApp, скиньте фото, и мы сразу начнем поиск!
            </p>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center px-10 py-5 text-xl font-bold text-white transition-all bg-brand-coral rounded-full hover:bg-brand-coral-dark hover:shadow-2xl hover:-translate-y-1"
            >
              <Phone className="w-6 h-6 mr-3" />
              Написать в WhatsApp
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-brand-yellow rounded-full flex items-center justify-center">
                  <Search className="w-4 h-4 text-orange-600" />
                </div>
                <span className="font-heading font-bold text-xl text-white">
                  toy<span className="text-brand-coral">.kg</span>
                </span>
              </div>
              <p className="text-sm text-slate-400 max-w-xs">
                Первый консьерж-сервис по поиску и доставке детских игрушек в Бишкеке.
              </p>
            </div>
            
            <div className="flex flex-col md:items-end gap-3">
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="w-4 h-4 text-slate-400" />
                <span>Кыргызстан, г. Бишкек</span>
              </div>
              <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm hover:text-brand-coral transition-colors"
              >
                <Phone className="w-4 h-4 text-slate-400" />
                <span>Связаться с нами</span>
              </a>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>&copy; {new Date().getFullYear()} toy.kg. Все права защищены.</p>
            <p>Дизайн и разработка с заботой о родителях.</p>
          </div>
        </div>
      </footer>
      
      {/* Sticky Mobile CTA */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 p-4 bg-white/90 backdrop-blur-md border-t border-slate-200 z-50">
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-full px-6 py-3.5 text-base font-bold text-white bg-brand-coral rounded-full shadow-lg active:scale-95 transition-transform"
        >
          Найти игрушку
        </a>
      </div>
    </div>
  );
}
