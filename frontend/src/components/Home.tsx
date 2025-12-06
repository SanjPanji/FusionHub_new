import { Link } from 'react-router-dom';
import {
  Database,
  Bot,
  Calculator,
  GitCompare,
  Building2,
  Users,
  Briefcase,
  BookOpen,
  ArrowRight,
  Repeat,
} from 'lucide-react';

export function Home() {
  const features = [
    {
      icon: Database,
      title: 'База данных вузов',
      description: 'Полная информация о всех университетах Казахстана',
      path: '/universities',
      color: 'bg-blue-500',
    },
    {
      icon: Bot,
      title: 'ИИ-чат бот',
      description: 'Помощник для абитуриентов с ответами на вопросы',
      path: '/chatbot',
      color: 'bg-purple-500',
    },
    {
      icon: Calculator,
      title: 'Калькулятор ЕНТ',
      description: 'Подбор университетов по вашим баллам',
      path: '/ent-calculator',
      color: 'bg-green-500',
    },
    {
      icon: GitCompare,
      title: 'Сравнение вузов',
      description: 'Сравните университеты по различным параметрам',
      path: '/compare',
      color: 'bg-orange-500',
    },
    {
      icon: Building2,
      title: '3D тур по кампусу',
      description: 'Виртуальные экскурсии по университетам',
      path: '/campus-tour',
      color: 'bg-pink-500',
    },
    {
      icon: Repeat,
      title: 'Калькулятор обмена',
      description: 'Программы академического обмена',
      path: '/exchange',
      color: 'bg-teal-500',
    },
    {
      icon: Users,
      title: 'Студенческие события',
      description: 'Мероприятия и активности для студентов',
      path: '/events',
      color: 'bg-indigo-500',
    },
    {
      icon: Briefcase,
      title: 'Работа и практика',
      description: 'Вакансии и стажировки для студентов',
      path: '/jobs',
      color: 'bg-red-500',
    },
    {
      icon: BookOpen,
      title: 'Журнал успеваемости',
      description: 'Онлайн-отслеживание академических результатов',
      path: '/grades',
      color: 'bg-yellow-500',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-purple-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl mb-6">
              Платформа для образования
            </h1>
            <p className="text-xl sm:text-2xl mb-8 text-blue-100">
              Всё необходимое для абитуриентов и студентов в одном месте
            </p>
            <Link
              to="/universities"
              className="inline-flex items-center gap-2 bg-white text-blue-700 px-8 py-4 rounded-lg hover:bg-blue-50 transition-colors"
            >
              Начать
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl text-center mb-12 text-gray-900">
            Наши возможности
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Link
                  key={feature.path}
                  to={feature.path}
                  className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-shadow border border-gray-100"
                >
                  <div className={`${feature.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl mb-2 text-gray-900">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gray-100 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl text-blue-600 mb-2">120+</div>
              <div className="text-gray-700">Университетов в базе</div>
            </div>
            <div>
              <div className="text-4xl text-purple-600 mb-2">500+</div>
              <div className="text-gray-700">Специальностей</div>
            </div>
            <div>
              <div className="text-4xl text-green-600 mb-2">1000+</div>
              <div className="text-gray-700">Активных студентов</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
