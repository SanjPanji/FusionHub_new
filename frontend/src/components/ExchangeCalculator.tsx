import { useState } from 'react';
import { Plane, Calendar, DollarSign, BookOpen, CheckCircle } from 'lucide-react';

interface ExchangeProgram {
  id: string;
  country: string;
  university: string;
  duration: string;
  cost: number;
  scholarshipAvailable: boolean;
  requirements: string[];
  subjects: string[];
}

const exchangePrograms: ExchangeProgram[] = [
  {
    id: '1',
    country: 'Германия',
    university: 'Технический университет Мюнхена',
    duration: '1 семестр',
    cost: 150000,
    scholarshipAvailable: true,
    requirements: ['IELTS 6.5+', 'GPA 3.5+', 'Рекомендательное письмо'],
    subjects: ['Инженерия', 'IT', 'Математика'],
  },
  {
    id: '2',
    country: 'США',
    university: 'Калифорнийский университет',
    duration: '1 год',
    cost: 500000,
    scholarshipAvailable: true,
    requirements: ['TOEFL 90+', 'GPA 3.7+', 'Мотивационное письмо'],
    subjects: ['Бизнес', 'IT', 'Экономика'],
  },
  {
    id: '3',
    country: 'Южная Корея',
    university: 'Сеульский национальный университет',
    duration: '1 семестр',
    cost: 200000,
    scholarshipAvailable: true,
    requirements: ['TOPIK 4+', 'GPA 3.3+'],
    subjects: ['IT', 'Инженерия', 'Медиа'],
  },
  {
    id: '4',
    country: 'Польша',
    university: 'Варшавский университет',
    duration: '1 год',
    cost: 300000,
    scholarshipAvailable: false,
    requirements: ['Английский B2', 'GPA 3.0+'],
    subjects: ['История', 'Право', 'Экономика'],
  },
  {
    id: '5',
    country: 'Турция',
    university: 'Университет Богазичи',
    duration: '1 семестр',
    cost: 120000,
    scholarshipAvailable: true,
    requirements: ['IELTS 6.0+', 'GPA 3.2+'],
    subjects: ['Бизнес', 'Туризм', 'Международные отношения'],
  },
];

export function ExchangeCalculator() {
  const [selectedProgram, setSelectedProgram] = useState<string | null>(null);
  const [hasScholarship, setHasScholarship] = useState(false);

  const program = exchangePrograms.find((p) => p.id === selectedProgram);

  const calculateTotalCost = () => {
    if (!program) return 0;
    const baseCost = program.cost;
    const livingExpenses = program.duration === '1 семестр' ? 200000 : 400000;
    const scholarship = hasScholarship && program.scholarshipAvailable ? baseCost * 0.5 : 0;
    return baseCost + livingExpenses - scholarship;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl text-gray-900 mb-2">Калькулятор академического обмена</h1>
        <p className="text-gray-600">Рассчитайте стоимость обучения за рубежом</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Programs List */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl mb-4 text-gray-900">Программы обмена</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {exchangePrograms.map((prog) => (
                <button
                  key={prog.id}
                  onClick={() => setSelectedProgram(prog.id)}
                  className={`text-left p-4 rounded-lg border-2 transition-all ${
                    selectedProgram === prog.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-gray-900 mb-1">{prog.country}</h3>
                      <p className="text-sm text-gray-600">{prog.university}</p>
                    </div>
                    <Plane className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-600 mt-3">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {prog.duration}
                    </div>
                    <div className="flex items-center gap-1">
                      <DollarSign className="w-4 h-4" />
                      {prog.cost.toLocaleString()} ₸
                    </div>
                  </div>
                  {prog.scholarshipAvailable && (
                    <div className="mt-2">
                      <span className="px-2 py-1 bg-green-50 text-green-700 text-xs rounded">
                        Есть стипендия
                      </span>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Selected Program Details */}
          {program && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl mb-4 text-gray-900">Детали программы</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm text-gray-500 mb-2">Требования</h3>
                  <div className="space-y-2">
                    {program.requirements.map((req, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span className="text-gray-700">{req}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm text-gray-500 mb-2">Доступные специальности</h3>
                  <div className="flex flex-wrap gap-2">
                    {program.subjects.map((subject, idx) => (
                      <span key={idx} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm">
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Calculator */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
            <h2 className="text-xl mb-4 text-gray-900">Расчет стоимости</h2>

            {!program ? (
              <div className="text-center py-8 text-gray-500">
                <BookOpen className="w-12 h-12 mx-auto mb-2 text-gray-400" />
                <p>Выберите программу обмена</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm text-gray-600 mb-2">{program.university}</h3>
                  <p className="text-2xl text-gray-900">{program.country}</p>
                </div>

                <div className="border-t pt-4 space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Стоимость обучения</span>
                    <span className="text-gray-900">{program.cost.toLocaleString()} ₸</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Проживание и расходы</span>
                    <span className="text-gray-900">
                      {(program.duration === '1 семестр' ? 200000 : 400000).toLocaleString()} ₸
                    </span>
                  </div>

                  {program.scholarshipAvailable && (
                    <div className="bg-green-50 p-3 rounded-lg">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={hasScholarship}
                          onChange={(e) => setHasScholarship(e.target.checked)}
                          className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-gray-700">Получу стипендию (-50%)</span>
                      </label>
                    </div>
                  )}

                  {hasScholarship && program.scholarshipAvailable && (
                    <div className="flex justify-between text-sm text-green-600">
                      <span>Стипендия</span>
                      <span>-{(program.cost * 0.5).toLocaleString()} ₸</span>
                    </div>
                  )}
                </div>

                <div className="border-t pt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-900">Итого:</span>
                    <span className="text-2xl text-blue-600">
                      {calculateTotalCost().toLocaleString()} ₸
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    *Приблизительная стоимость за {program.duration}
                  </p>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="text-sm text-gray-900 mb-2">Длительность программы</h4>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-blue-600" />
                    <span className="text-blue-900">{program.duration}</span>
                  </div>
                </div>

                <button className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  Подать заявку
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
