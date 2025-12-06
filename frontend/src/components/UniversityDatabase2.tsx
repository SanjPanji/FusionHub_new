import { useState, useMemo } from 'react';
import { universities } from '../data/universities';
import { Search, MapPin, Star, DollarSign, Users, Filter, X } from 'lucide-react';
import { Link } from 'react-router-dom';

export function UniversityDatabase() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCity, setSelectedCity] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [showFilters, setShowFilters] = useState(false);

  const cities = useMemo(() => {
    const citySet = new Set(universities.map((u) => u.city));
    return Array.from(citySet);
  }, []);

  const filteredUniversities = useMemo(() => {
    return universities.filter((uni) => {
      const matchesSearch =
        uni.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        uni.specialties.some((s) => s.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesCity = selectedCity === 'all' || uni.city === selectedCity;
      const matchesType = selectedType === 'all' || uni.type === selectedType;
      return matchesSearch && matchesCity && matchesType;
    });
  }, [searchTerm, selectedCity, selectedType]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl text-gray-900 mb-2">База данных университетов</h1>
        <p className="text-gray-600">
          Найдено {filteredUniversities.length} из {universities.length} университетов
        </p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Поиск по названию или специальности..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
          >
            {showFilters ? <X className="w-5 h-5" /> : <Filter className="w-5 h-5" />}
            Фильтры
          </button>
        </div>

        {showFilters && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 pt-4 border-t">
            <div>
              <label className="block text-sm mb-2 text-gray-700">Город</label>
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">Все города</option>
                {cities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm mb-2 text-gray-700">Тип</label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">Все типы</option>
                <option value="государственный">Государственный</option>
                <option value="частный">Частный</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Universities Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredUniversities.map((university) => (
          <div
            key={university.id}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow flex flex-col"
          >
            <div className="h-48 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white">
              <div className="text-center">
                <div className="text-6xl mb-2">{university.name.charAt(0)}</div>
                <div className="text-sm opacity-80">Основан в {university.foundedYear}</div>
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <h3 className="text-xl mb-2 text-gray-900">{university.name}</h3>
              <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {university.city}
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  {university.rating}
                </div>
              </div>
              <p className="text-gray-600 mb-4 line-clamp-2">{university.description}</p>
              <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                <div>
                  <div className="text-gray-500">Мин. балл ЕНТ</div>
                  <div className="text-gray-900">{university.minScore}</div>
                </div>
                <div>
                  <div className="text-gray-500">Стоимость в год</div>
                  <div className="text-gray-900">{university.tuitionFee.toLocaleString()} ₸</div>
                </div>
                <div>
                  <div className="text-gray-500">Студентов</div>
                  <div className="flex items-center gap-1 text-gray-900">
                    <Users className="w-4 h-4" />
                    {university.studentsCount.toLocaleString()}
                  </div>
                </div>
                <div>
                  <div className="text-gray-500">Тип</div>
                  <div className="text-gray-900 capitalize">{university.type}</div>
                </div>
              </div>
              <div className="mb-4">
                <div className="text-sm text-gray-500 mb-2">Специальности:</div>
                <div className="flex flex-wrap gap-2">
                  {university.specialties.slice(0, 3).map((specialty, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs"
                    >
                      {specialty}
                    </span>
                  ))}
                  {university.specialties.length > 3 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                      +{university.specialties.length - 3}
                    </span>
                  )}
                </div>
              </div>
              <Link
                to={`/compare?ids=${university.id}`}
                className="block w-full text-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors mt-auto"
              >
                Добавить к сравнению
              </Link>
            </div>
          </div>
        ))}
      </div>

      {filteredUniversities.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">Университеты не найдены</p>
          <p className="text-gray-400">Попробуйте изменить параметры поиска</p>
        </div>
      )}
    </div>
  );
}