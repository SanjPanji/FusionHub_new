import { useState } from 'react';
import { Calendar, MapPin, Users, Clock, Tag, Heart, Share2 } from 'lucide-react';

interface Event {
  id: string;
  title: string;
  university: string;
  date: string;
  time: string;
  location: string;
  category: string;
  attendees: number;
  description: string;
  organizer: string;
  isFree: boolean;
}

const events: Event[] = [
  {
    id: '1',
    title: 'Хакатон "IT Solutions 2025"',
    university: 'Назарбаев Университет',
    date: '15 декабря 2025',
    time: '10:00 - 18:00',
    location: 'Главный корпус, ауд. 305',
    category: 'Технологии',
    attendees: 120,
    description: '24-часовой хакатон для студентов IT специальностей. Призовой фонд 500,000₸',
    organizer: 'IT Club NU',
    isFree: true,
  },
  {
    id: '2',
    title: 'Ярмарка карьеры',
    university: 'КазНУ им. аль-Фараби',
    date: '18 декабря 2025',
    time: '09:00 - 16:00',
    location: 'Спортивный комплекс',
    category: 'Карьера',
    attendees: 500,
    description: 'Встреча с представителями 50+ компаний. Возможность найти работу и стажировку',
    organizer: 'Центр карьеры КазНУ',
    isFree: true,
  },
  {
    id: '3',
    title: 'Студенческий концерт',
    university: 'Евразийский НУ',
    date: '20 декабря 2025',
    time: '18:00 - 21:00',
    location: 'Актовый зал',
    category: 'Культура',
    attendees: 300,
    description: 'Праздничный концерт с участием студенческих коллективов',
    organizer: 'Студенческий совет',
    isFree: true,
  },
  {
    id: '4',
    title: 'Мастер-класс по предпринимательству',
    university: 'Университет Международного Бизнеса',
    date: '22 декабря 2025',
    time: '14:00 - 17:00',
    location: 'Бизнес-инкубатор',
    category: 'Бизнес',
    attendees: 80,
    description: 'Успешные предприниматели поделятся опытом создания стартапов',
    organizer: 'Бизнес-школа UIB',
    isFree: false,
  },
  {
    id: '5',
    title: 'Спортивная олимпиада',
    university: 'КБТУ',
    date: '25 декабря 2025',
    time: '10:00 - 18:00',
    location: 'Стадион университета',
    category: 'Спорт',
    attendees: 200,
    description: 'Межвузовские соревнования по футболу, баскетболу и волейболу',
    organizer: 'Спортивный клуб КБТУ',
    isFree: true,
  },
  {
    id: '6',
    title: 'Научная конференция',
    university: 'КазНУ им. аль-Фараби',
    date: '28 декабря 2025',
    time: '09:00 - 15:00',
    location: 'Научная библиотека',
    category: 'Наука',
    attendees: 150,
    description: 'Презентация научных работ студентов и магистрантов',
    organizer: 'Научный отдел',
    isFree: true,
  },
];

export function StudentEvents() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [savedEvents, setSavedEvents] = useState<Set<string>>(new Set());

  const categories = ['all', ...Array.from(new Set(events.map((e) => e.category)))];

  const filteredEvents =
    selectedCategory === 'all'
      ? events
      : events.filter((e) => e.category === selectedCategory);

  const toggleSaved = (eventId: string) => {
    const newSaved = new Set(savedEvents);
    if (newSaved.has(eventId)) {
      newSaved.delete(eventId);
    } else {
      newSaved.add(eventId);
    }
    setSavedEvents(newSaved);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl text-gray-900 mb-2">Студенческие мероприятия</h1>
        <p className="text-gray-600">События и активности для студентов</p>
      </div>

      {/* Category Filter */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
        <div className="flex items-center gap-2 overflow-x-auto">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                selectedCategory === category
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category === 'all' ? 'Все события' : category}
            </button>
          ))}
        </div>
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEvents.map((event) => (
          <div key={event.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow flex flex-col">
            {/* Event Header */}
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-4 text-white relative">
              {/* Semi-transparent overlay for better text readability */}
              <div className="absolute inset-0 bg-black opacity-20"></div>
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-2">
                  <span className="px-3 py-1 bg-white bg-opacity-90 backdrop-blur-sm rounded-full text-sm text-gray-600 ml-2">
                    {event.category}
                  </span>
                  <button
                    onClick={() => toggleSaved(event.id)}
                    className="p-1 hover:bg-white hover:bg-opacity-20 rounded transition-colors"
                  >
                    <Heart
                      className={`w-5 h-5 ${
                        savedEvents.has(event.id) ? 'fill-current' : ''
                      }`}
                    />
                  </button>
                </div>
                <h3 className="text-lg mb-1 drop-shadow-lg">{event.title}</h3>
                <p className="text-sm text-white drop-shadow">{event.university}</p>
              </div>
            </div>

            {/* Event Body */}
            <div className="p-4 flex-1 flex flex-col">
              <p className="text-gray-600 mb-4 text-sm">{event.description}</p>

              <div className="space-y-2 text-sm text-gray-600 mb-4">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  {event.date}
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-400" />
                  {event.time}
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  {event.location}
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-gray-400" />
                  {event.attendees} участников
                </div>
              </div>

              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-gray-600">Организатор: {event.organizer}</span>
              </div>

              <div className="flex items-center gap-2 mb-4">
                {event.isFree && (
                  <span className="px-2 py-1 bg-green-50 text-green-700 text-xs rounded">
                    Бесплатно
                  </span>
                )}
                <span className="flex-1"></span>
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <Share2 className="w-4 h-4 text-gray-600" />
                </button>
              </div>

              {/* Event Footer */}
              <div className="mt-auto">
                <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  Зарегистрироваться
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredEvents.length === 0 && (
        <div className="text-center py-12">
          <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">Событий не найдено</p>
          <p className="text-gray-400">Попробуйте выбрать другую категорию</p>
        </div>
      )}
    </div>
  );
}