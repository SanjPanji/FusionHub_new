import { useState } from 'react';
import { universities } from '../data/universities';
import { Calculator, CheckCircle, XCircle, AlertCircle } from 'lucide-react';

export function ENTCalculator() {
  const [score, setScore] = useState<number>(100);
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>('all');

  const allSpecialties = Array.from(
    new Set(universities.flatMap((u) => u.specialties))
  ).sort();

  const matchedUniversities = universities
    .filter((uni) => {
      const matchesScore = score >= uni.minScore;
      const matchesSpecialty =
        selectedSpecialty === 'all' || uni.specialties.includes(selectedSpecialty);
      return matchesScore && matchesSpecialty;
    })
    .sort((a, b) => b.rating - a.rating);

  const almostMatchedUniversities = universities
    .filter((uni) => {
      const almostMatches = score < uni.minScore && score >= uni.minScore - 10;
      const matchesSpecialty =
        selectedSpecialty === 'all' || uni.specialties.includes(selectedSpecialty);
      return almostMatches && matchesSpecialty;
    })
    .sort((a, b) => a.minScore - b.minScore);

  const getScoreLevel = (score: number) => {
    if (score >= 120) return { text: 'Отлично', color: 'text-green-600' };
    if (score >= 105) return { text: 'Хорошо', color: 'text-blue-600' };
    if (score >= 90) return { text: 'Удовлетворительно', color: 'text-yellow-600' };
    return { text: 'Требуется улучшение', color: 'text-red-600' };
  };

  const scoreLevel = getScoreLevel(score);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl text-gray-900 mb-2">Калькулятор подбора вузов по ЕНТ</h1>
        <p className="text-gray-600">Узнайте, в какие университеты вы можете поступить</p>
      </div>

      {/* Calculator Card */}
      <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
        <div className="flex items-center gap-3 mb-6">
          <Calculator className="w-8 h-8 text-blue-600" />
          <h2 className="text-2xl text-gray-900">Ваши данные</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-sm mb-2 text-gray-700">
              Ваш балл ЕНТ: <span className={scoreLevel.color}>{score}</span>
            </label>
            <input
              type="range"
              min="0"
              max="140"
              value={score}
              onChange={(e) => setScore(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>0</span>
              <span>70</span>
              <span>140</span>
            </div>
          </div>

          <div>
            <label className="block text-sm mb-2 text-gray-700">
              Интересующая специальность
            </label>
            <select
              value={selectedSpecialty}
              onChange={(e) => setSelectedSpecialty(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">Все специальности</option>
              {allSpecialties.map((specialty) => (
                <option key={specialty} value={specialty}>
                  {specialty}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="bg-blue-50 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-gray-700">Оценка вашего балла:</span>
            <span className={`${scoreLevel.color}`}>{scoreLevel.text}</span>
          </div>
          <div className="text-sm text-gray-600">
            Вы можете поступить в {matchedUniversities.length} университет(ов)
          </div>
        </div>
      </div>

      {/* Matched Universities */}
      {matchedUniversities.length > 0 && (
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle className="w-6 h-6 text-green-600" />
            <h2 className="text-2xl text-gray-900">
              Вы проходите ({matchedUniversities.length})
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {matchedUniversities.map((uni) => (
              <div key={uni.id} className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
                <h3 className="text-lg mb-2 text-gray-900">{uni.name}</h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span>Минимальный балл:</span>
                    <span className="text-green-600">{uni.minScore}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Ваш запас:</span>
                    <span className="text-green-600">+{score - uni.minScore} баллов</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Стоимость:</span>
                    <span className="text-gray-900">{uni.tuitionFee.toLocaleString()} ₸</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Рейтинг:</span>
                    <span className="text-yellow-600">{uni.rating}/10</span>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t">
                  <div className="text-xs text-gray-500 mb-1">Специальности:</div>
                  <div className="flex flex-wrap gap-1">
                    {uni.specialties.slice(0, 3).map((spec, idx) => (
                      <span key={idx} className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs">
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Almost Matched */}
      {almostMatchedUniversities.length > 0 && (
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <AlertCircle className="w-6 h-6 text-yellow-600" />
            <h2 className="text-2xl text-gray-900">
              Близко к проходному баллу ({almostMatchedUniversities.length})
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {almostMatchedUniversities.map((uni) => (
              <div key={uni.id} className="bg-white rounded-lg shadow-md p-6 border-l-4 border-yellow-500">
                <h3 className="text-lg mb-2 text-gray-900">{uni.name}</h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span>Минимальный балл:</span>
                    <span className="text-yellow-600">{uni.minScore}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Вам не хватает:</span>
                    <span className="text-yellow-600">{uni.minScore - score} баллов</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Стоимость:</span>
                    <span className="text-gray-900">{uni.tuitionFee.toLocaleString()} ₸</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* No matches */}
      {matchedUniversities.length === 0 && almostMatchedUniversities.length === 0 && (
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <XCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h3 className="text-xl text-gray-900 mb-2">Не найдено подходящих университетов</h3>
          <p className="text-gray-600">
            Попробуйте изменить параметры поиска или повысить свой балл ЕНТ
          </p>
        </div>
      )}
    </div>
  );
}
