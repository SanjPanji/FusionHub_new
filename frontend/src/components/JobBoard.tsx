import { useState } from 'react';
import { Briefcase, MapPin, DollarSign, Clock, Building2, BookmarkPlus, ExternalLink } from 'lucide-react';

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'Стажировка' | 'Частичная занятость' | 'Полная занятость' | 'Практика';
  salary: string;
  description: string;
  requirements: string[];
  postedDate: string;
  isRemote: boolean;
}

const jobs: Job[] = [
  {
    id: '1',
    title: 'Frontend Developer (стажировка)',
    company: 'Tech Solutions KZ',
    location: 'Алматы',
    type: 'Стажировка',
    salary: '150,000 - 200,000 ₸',
    description: 'Разработка пользовательских интерфейсов на React. Работа в команде опытных разработчиков.',
    requirements: ['React, JavaScript', 'HTML/CSS', 'Git', 'Английский B1+'],
    postedDate: '2 дня назад',
    isRemote: false,
  },
  {
    id: '2',
    title: 'Ассистент маркетолога',
    company: 'Digital Marketing Agency',
    location: 'Астана',
    type: 'Частичная занятость',
    salary: '100,000 - 150,000 ₸',
    description: 'Помощь в ведении социальных сетей, создание контента, аналитика кампаний.',
    requirements: ['Знание SMM', 'Креативность', 'Коммуникабельность'],
    postedDate: '1 неделю назад',
    isRemote: true,
  },
  {
    id: '3',
    title: 'Data Analyst Junior',
    company: 'FinTech Company',
    location: 'Алматы',
    type: 'Полная занятость',
    salary: '250,000 - 350,000 ₸',
    description: 'Анализ данных, построение отчетов, работа с базами данных.',
    requirements: ['SQL', 'Python/R', 'Excel', 'Аналитическое мышление'],
    postedDate: '3 дня назад',
    isRemote: false,
  },
  {
    id: '4',
    title: 'Летняя практика в HR отделе',
    company: 'Kaspi Bank',
    location: 'Алматы',
    type: 'Практика',
    salary: 'Оплачиваемая',
    description: 'Помощь в рекрутинге, организация мероприятий для сотрудников, работа с документами.',
    requirements: ['Коммуникабельность', 'MS Office', 'Ответственность'],
    postedDate: '5 дней назад',
    isRemote: false,
  },
  {
    id: '5',
    title: 'Графический дизайнер',
    company: 'Creative Studio',
    location: 'Караганда',
    type: 'Частичная занятость',
    salary: '120,000 - 180,000 ₸',
    description: 'Создание графики для социальных сетей, дизайн рекламных материалов.',
    requirements: ['Adobe Photoshop', 'Illustrator', 'Портфолио'],
    postedDate: '1 день назад',
    isRemote: true,
  },
  {
    id: '6',
    title: 'Backend Developer (стажер)',
    company: 'Software Development Corp',
    location: 'Астана',
    type: 'Стажировка',
    salary: '180,000 - 250,000 ₸',
    description: 'Разработка серверной части веб-приложений. Менторство от опытных разработчиков.',
    requirements: ['Java/Python', 'REST API', 'SQL', 'Git'],
    postedDate: '4 дня назад',
    isRemote: false,
  },
  {
    id: '7',
    title: 'Контент-менеджер',
    company: 'E-commerce Platform',
    location: 'Алматы',
    type: 'Частичная занятость',
    salary: '100,000 - 140,000 ₸',
    description: 'Наполнение сайта контентом, редактирование текстов, работа с CMS.',
    requirements: ['Грамотность', 'Внимательность', 'Базовые знания HTML'],
    postedDate: '6 дней назад',
    isRemote: true,
  },
  {
    id: '8',
    title: 'Ассистент юриста',
    company: 'Law Firm "Adilet"',
    location: 'Астана',
    type: 'Практика',
    salary: '80,000 - 120,000 ₸',
    description: 'Помощь в подготовке документов, исследование судебной практики.',
    requirements: ['Студент юридического факультета', 'Знание законодательства РК'],
    postedDate: '1 неделю назад',
    isRemote: false,
  },
];

export function JobBoard() {
  const [selectedType, setSelectedType] = useState<string>('all');
  const [savedJobs, setSavedJobs] = useState<Set<string>>(new Set());

  const jobTypes = ['all', 'Стажировка', 'Практика', 'Частичная занятость', 'Полная занятость'];

  const filteredJobs =
    selectedType === 'all' ? jobs : jobs.filter((job) => job.type === selectedType);

  const toggleSaved = (jobId: string) => {
    const newSaved = new Set(savedJobs);
    if (newSaved.has(jobId)) {
      newSaved.delete(jobId);
    } else {
      newSaved.add(jobId);
    }
    setSavedJobs(newSaved);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl text-gray-900 mb-2">Работа и практика для студентов</h1>
        <p className="text-gray-600">Найдите стажировку или работу по своей специальности</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
        <div className="flex items-center gap-2 overflow-x-auto">
          {jobTypes.map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                selectedType === type
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {type === 'all' ? 'Все вакансии' : type}
            </button>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="text-2xl text-blue-600 mb-1">{jobs.length}</div>
          <div className="text-sm text-gray-600">Всего вакансий</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="text-2xl text-green-600 mb-1">
            {jobs.filter((j) => j.isRemote).length}
          </div>
          <div className="text-sm text-gray-600">Удаленная работа</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="text-2xl text-purple-600 mb-1">{savedJobs.size}</div>
          <div className="text-sm text-gray-600">Сохраненные</div>
        </div>
      </div>

      {/* Job Listings */}
      <div className="space-y-4">
        {filteredJobs.map((job) => (
          <div
            key={job.id}
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-xl text-gray-900">{job.title}</h3>
                  <span
                    className={`px-2 py-1 rounded text-xs ${
                      job.type === 'Стажировка'
                        ? 'bg-blue-50 text-blue-700'
                        : job.type === 'Практика'
                        ? 'bg-green-50 text-green-700'
                        : job.type === 'Частичная занятость'
                        ? 'bg-yellow-50 text-yellow-700'
                        : 'bg-purple-50 text-purple-700'
                    }`}
                  >
                    {job.type}
                  </span>
                  {job.isRemote && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                      Удаленно
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 text-gray-600 mb-2">
                  <Building2 className="w-4 h-4" />
                  <span>{job.company}</span>
                </div>
              </div>
              <button
                onClick={() => toggleSaved(job.id)}
                className={`p-2 rounded-lg transition-colors ${
                  savedJobs.has(job.id)
                    ? 'bg-blue-100 text-blue-600'
                    : 'hover:bg-gray-100 text-gray-600'
                }`}
              >
                <BookmarkPlus className="w-5 h-5" />
              </button>
            </div>

            <p className="text-gray-600 mb-4">{job.description}</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <MapPin className="w-4 h-4 text-gray-400" />
                {job.location}
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <DollarSign className="w-4 h-4 text-gray-400" />
                {job.salary}
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Clock className="w-4 h-4 text-gray-400" />
                {job.postedDate}
              </div>
            </div>

            <div className="mb-4">
              <div className="text-sm text-gray-700 mb-2">Требования:</div>
              <div className="flex flex-wrap gap-2">
                {job.requirements.map((req, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                  >
                    {req}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Откликнуться
              </button>
              <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2">
                Подробнее
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredJobs.length === 0 && (
        <div className="text-center py-12">
          <Briefcase className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">Вакансий не найдено</p>
          <p className="text-gray-400">Попробуйте выбрать другой тип занятости</p>
        </div>
      )}
    </div>
  );
}
