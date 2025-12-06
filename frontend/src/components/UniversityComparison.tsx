import { useState } from 'react';
import { universities } from '../data/universities';
import { GitCompare, X, Plus, Check } from 'lucide-react';

export function UniversityComparison() {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [showSelector, setShowSelector] = useState(false);

  const selectedUniversities = universities.filter((u) => selectedIds.includes(u.id));
  const availableUniversities = universities.filter((u) => !selectedIds.includes(u.id));

  const toggleUniversity = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((sid) => sid !== id));
    } else if (selectedIds.length < 4) {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const comparisonRows = [
    { label: 'Город', key: 'city' },
    { label: 'Тип', key: 'type' },
    { label: 'Рейтинг', key: 'rating', suffix: '/10' },
    { label: 'Мин. балл ЕНТ', key: 'minScore' },
    { label: 'Стоимость в год', key: 'tuitionFee', format: 'currency' },
    { label: 'Студентов', key: 'studentsCount', format: 'number' },
    { label: 'Год основания', key: 'foundedYear' },
    { label: 'Площадь кампуса', key: 'campusArea', suffix: ' га' },
    { label: 'Общежитие', key: 'dormitory', format: 'boolean' },
    { label: 'Библиотека', key: 'library', format: 'boolean' },
    { label: 'Спортивные объекты', key: 'sportsFacilities', format: 'boolean' },
  ];

  const formatValue = (value: any, format?: string, suffix?: string) => {
    if (format === 'currency') {
      return `${value.toLocaleString()} ₸`;
    }
    if (format === 'number') {
      return value.toLocaleString();
    }
    if (format === 'boolean') {
      return value ? <Check className="w-5 h-5 text-green-600 mx-auto" /> : '—';
    }
    return `${value}${suffix || ''}`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl text-gray-900 mb-2">Сравнение университетов</h1>
        <p className="text-gray-600">Выберите до 4 университетов для сравнения</p>
      </div>

      {/* Add University Button */}
      <div className="mb-6">
        <button
          onClick={() => setShowSelector(!showSelector)}
          disabled={selectedIds.length >= 4}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
        >
          <Plus className="w-5 h-5" />
          Добавить университет ({selectedIds.length}/4)
        </button>
      </div>

      {/* University Selector */}
      {showSelector && (
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg text-gray-900">Выберите университет</h3>
            <button
              onClick={() => setShowSelector(false)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-96 overflow-y-auto">
            {availableUniversities.map((uni) => (
              <button
                key={uni.id}
                onClick={() => {
                  toggleUniversity(uni.id);
                  if (selectedIds.length >= 3) setShowSelector(false);
                }}
                className="text-left p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors"
              >
                <div className="text-gray-900 mb-1">{uni.name}</div>
                <div className="text-sm text-gray-500">{uni.city}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Comparison Table */}
      {selectedUniversities.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <GitCompare className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl text-gray-900 mb-2">Выберите университеты для сравнения</h3>
          <p className="text-gray-600">Добавьте от 2 до 4 университетов чтобы сравнить их параметры</p>
        </div>
      ) : selectedUniversities.length === 1 ? (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <GitCompare className="w-16 h-16 text-blue-600 mx-auto mb-4" />
          <h3 className="text-xl text-gray-900 mb-2">Добавьте еще университеты</h3>
          <p className="text-gray-600">Для сравнения необходимо выбрать минимум 2 университета</p>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-lg overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm text-gray-700 w-48">Параметр</th>
                {selectedUniversities.map((uni) => (
                  <th key={uni.id} className="px-4 py-3 text-left min-w-[200px]">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-sm text-gray-900">{uni.name}</span>
                      <button
                        onClick={() => toggleUniversity(uni.id)}
                        className="p-1 hover:bg-gray-200 rounded transition-colors flex-shrink-0"
                      >
                        <X className="w-4 h-4 text-gray-500" />
                      </button>
                    </div>
                    <div className="text-xs text-gray-500 mt-1">{uni.city}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {comparisonRows.map((row, idx) => (
                <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="px-4 py-3 text-sm text-gray-700">{row.label}</td>
                  {selectedUniversities.map((uni) => (
                    <td key={uni.id} className="px-4 py-3 text-sm text-gray-900">
                      {formatValue(uni[row.key as keyof typeof uni], row.format, row.suffix)}
                    </td>
                  ))}
                </tr>
              ))}
              <tr className="bg-white">
                <td className="px-4 py-3 text-sm text-gray-700">Специальности</td>
                {selectedUniversities.map((uni) => (
                  <td key={uni.id} className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {uni.specialties.map((spec, idx) => (
                        <span key={idx} className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs">
                          {spec}
                        </span>
                      ))}
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
