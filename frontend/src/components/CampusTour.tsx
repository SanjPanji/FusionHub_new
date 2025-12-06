import { useState } from 'react';
import { universities } from '../data/universities';
import { Building2, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

export function CampusTour() {
  const [selectedUniversity, setSelectedUniversity] = useState(universities[0]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const tourImages = [
    { title: 'Главный корпус', description: 'Административное здание университета' },
    { title: 'Библиотека', description: 'Современная библиотека с читальными залами' },
    { title: 'Студенческое общежитие', description: 'Комфортабельные общежития для студентов' },
    { title: 'Спортивный комплекс', description: 'Спортивные площадки и залы' },
    { title: 'Научные лаборатории', description: 'Оснащенные лаборатории для практических занятий' },
  ];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % tourImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + tourImages.length) % tourImages.length);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl text-gray-900 mb-2">3D тур по кампусу</h1>
        <p className="text-gray-600">Виртуальные экскурсии по университетам Казахстана</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* University List */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-4">
            <h3 className="text-lg mb-4 text-gray-900">Выберите университет</h3>
            <div className="space-y-2 max-h-[600px] overflow-y-auto">
              {universities.map((uni) => (
                <button
                  key={uni.id}
                  onClick={() => {
                    setSelectedUniversity(uni);
                    setCurrentImageIndex(0);
                  }}
                  className={`w-full text-left p-3 rounded-lg transition-colors ${
                    selectedUniversity.id === uni.id
                      ? 'bg-blue-50 border-2 border-blue-500'
                      : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100'
                  }`}
                >
                  <div className="text-sm text-gray-900 mb-1">{uni.name}</div>
                  <div className="text-xs text-gray-500">{uni.city}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Tour Viewer */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            {/* Virtual Tour Display */}
            <div className="relative h-96 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white p-8">
                  <Building2 className="w-24 h-24 mx-auto mb-4 opacity-50" />
                  <h3 className="text-2xl mb-2">{tourImages[currentImageIndex].title}</h3>
                  <p className="text-blue-100">{tourImages[currentImageIndex].description}</p>
                </div>
              </div>

              {/* Navigation Arrows */}
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 p-2 bg-black bg-opacity-50 text-white rounded-full hover:bg-opacity-75 transition-all"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 p-2 bg-black bg-opacity-50 text-white rounded-full hover:bg-opacity-75 transition-all"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Fullscreen Button */}
              <button className="absolute top-4 right-4 p-2 bg-black bg-opacity-50 text-white rounded-lg hover:bg-opacity-75 transition-all">
                <Maximize2 className="w-5 h-5" />
              </button>

              {/* Image Counter */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 px-4 py-2 bg-black bg-opacity-50 text-white rounded-full text-sm">
                {currentImageIndex + 1} / {tourImages.length}
              </div>
            </div>

            {/* University Info */}
            <div className="p-6">
              <h2 className="text-2xl mb-4 text-gray-900">{selectedUniversity.name}</h2>
              <p className="text-gray-600 mb-6">{selectedUniversity.description}</p>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="text-sm text-gray-500 mb-1">Площадь кампуса</div>
                  <div className="text-xl text-gray-900">{selectedUniversity.campusArea} га</div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="text-sm text-gray-500 mb-1">Студентов</div>
                  <div className="text-xl text-gray-900">
                    {selectedUniversity.studentsCount.toLocaleString()}
                  </div>
                </div>
              </div>

              {/* Image Thumbnails */}
              <div className="border-t pt-4">
                <h4 className="text-sm text-gray-700 mb-3">Доступные локации:</h4>
                <div className="grid grid-cols-5 gap-2">
                  {tourImages.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentImageIndex(idx)}
                      className={`aspect-square rounded-lg bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center text-xs text-gray-600 hover:from-blue-100 hover:to-blue-200 transition-all ${
                        currentImageIndex === idx ? 'ring-2 ring-blue-500' : ''
                      }`}
                    >
                      {idx + 1}
                    </button>
                  ))}
                </div>
              </div>

              {/* Facilities */}
              <div className="border-t pt-4 mt-4">
                <h4 className="text-sm text-gray-700 mb-3">Инфраструктура:</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedUniversity.dormitory && (
                    <span className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-sm">
                      Общежитие
                    </span>
                  )}
                  {selectedUniversity.library && (
                    <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm">
                      Библиотека
                    </span>
                  )}
                  {selectedUniversity.sportsFacilities && (
                    <span className="px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-sm">
                      Спортивные объекты
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
