import { useState } from 'react';
import { BookOpen, TrendingUp, Award, Calendar, ChevronDown, ChevronUp } from 'lucide-react';

interface Course {
  id: string;
  name: string;
  instructor: string;
  credits: number;
  grades: Grade[];
  attendance: number;
}

interface Grade {
  type: string;
  score: number;
  maxScore: number;
  date: string;
  weight: number;
}

const courses: Course[] = [
  {
    id: '1',
    name: 'Программирование на Python',
    instructor: 'Иванов И.И.',
    credits: 5,
    attendance: 92,
    grades: [
      { type: 'Рубежный контроль 1', score: 85, maxScore: 100, date: '15.10.2025', weight: 30 },
      { type: 'Домашнее задание 1', score: 90, maxScore: 100, date: '20.10.2025', weight: 10 },
      { type: 'Лабораторная работа 1', score: 95, maxScore: 100, date: '25.10.2025', weight: 15 },
      { type: 'Рубежный контроль 2', score: 88, maxScore: 100, date: '15.11.2025', weight: 30 },
    ],
  },
  {
    id: '2',
    name: 'Базы данных',
    instructor: 'Петрова А.С.',
    credits: 4,
    attendance: 88,
    grades: [
      { type: 'Рубежный контроль 1', score: 78, maxScore: 100, date: '18.10.2025', weight: 30 },
      { type: 'Домашнее задание 1', score: 85, maxScore: 100, date: '22.10.2025', weight: 10 },
      { type: 'Проект 1', score: 92, maxScore: 100, date: '01.11.2025', weight: 20 },
      { type: 'Рубежный контроль 2', score: 82, maxScore: 100, date: '18.11.2025', weight: 30 },
    ],
  },
  {
    id: '3',
    name: 'Веб-разработка',
    instructor: 'Смирнов К.Л.',
    credits: 5,
    attendance: 95,
    grades: [
      { type: 'Рубежный контроль 1', score: 92, maxScore: 100, date: '12.10.2025', weight: 30 },
      { type: 'Практическая работа 1', score: 88, maxScore: 100, date: '19.10.2025', weight: 15 },
      { type: 'Проект 1', score: 95, maxScore: 100, date: '05.11.2025', weight: 20 },
      { type: 'Рубежный контроль 2', score: 90, maxScore: 100, date: '20.11.2025', weight: 30 },
    ],
  },
  {
    id: '4',
    name: 'Алгоритмы и структуры данных',
    instructor: 'Жанаев Б.М.',
    credits: 6,
    attendance: 85,
    grades: [
      { type: 'Рубежный контроль 1', score: 75, maxScore: 100, date: '16.10.2025', weight: 30 },
      { type: 'Домашнее задание 1', score: 80, maxScore: 100, date: '23.10.2025', weight: 10 },
      { type: 'Лабораторная работа 1', score: 85, maxScore: 100, date: '30.10.2025', weight: 15 },
    ],
  },
];

export function GradeJournal() {
  const [expandedCourse, setExpandedCourse] = useState<string | null>(null);

  const calculateCourseGrade = (course: Course): number => {
    const totalWeight = course.grades.reduce((sum, g) => sum + g.weight, 0);
    const weightedSum = course.grades.reduce(
      (sum, g) => sum + (g.score / g.maxScore) * 100 * g.weight,
      0
    );
    return totalWeight > 0 ? weightedSum / totalWeight : 0;
  };

  const calculateGPA = (): number => {
    const totalCredits = courses.reduce((sum, c) => sum + c.credits, 0);
    const weightedSum = courses.reduce(
      (sum, c) => sum + (calculateCourseGrade(c) / 100) * 4 * c.credits,
      0
    );
    return totalCredits > 0 ? weightedSum / totalCredits : 0;
  };

  const getGradeColor = (score: number): string => {
    if (score >= 90) return 'text-green-600';
    if (score >= 75) return 'text-blue-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getLetterGrade = (score: number): string => {
    if (score >= 95) return 'A';
    if (score >= 90) return 'A-';
    if (score >= 85) return 'B+';
    if (score >= 80) return 'B';
    if (score >= 75) return 'B-';
    if (score >= 70) return 'C+';
    if (score >= 65) return 'C';
    if (score >= 60) return 'C-';
    if (score >= 55) return 'D+';
    if (score >= 50) return 'D';
    return 'F';
  };

  const gpa = calculateGPA();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl text-gray-900 mb-2">Журнал успеваемости</h1>
        <p className="text-gray-600">Отслеживайте свои академические результаты</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-lg p-6 text-white">
          <div className="flex items-center gap-3 mb-2">
            <Award className="w-8 h-8" />
            <span className="text-sm opacity-90">Средний GPA</span>
          </div>
          <div className="text-4xl">{gpa.toFixed(2)}</div>
          <div className="text-sm opacity-90 mt-1">из 4.0</div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow-lg p-6 text-white">
          <div className="flex items-center gap-3 mb-2">
            <BookOpen className="w-8 h-8" />
            <span className="text-sm opacity-90">Всего курсов</span>
          </div>
          <div className="text-4xl">{courses.length}</div>
          <div className="text-sm opacity-90 mt-1">
            {courses.reduce((sum, c) => sum + c.credits, 0)} кредитов
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg shadow-lg p-6 text-white">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="w-8 h-8" />
            <span className="text-sm opacity-90">Посещаемость</span>
          </div>
          <div className="text-4xl">
            {Math.round(courses.reduce((sum, c) => sum + c.attendance, 0) / courses.length)}%
          </div>
          <div className="text-sm opacity-90 mt-1">В среднем</div>
        </div>
      </div>

      {/* Courses List */}
      <div className="space-y-4">
        {courses.map((course) => {
          const courseGrade = calculateCourseGrade(course);
          const isExpanded = expandedCourse === course.id;

          return (
            <div key={course.id} className="bg-white rounded-lg shadow-md overflow-hidden">
              <button
                onClick={() => setExpandedCourse(isExpanded ? null : course.id)}
                className="w-full p-6 text-left hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="text-xl text-gray-900 mb-1">{course.name}</h3>
                    <p className="text-sm text-gray-600">
                      Преподаватель: {course.instructor} • {course.credits} кредитов
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className={`text-2xl ${getGradeColor(courseGrade)}`}>
                        {getLetterGrade(courseGrade)}
                      </div>
                      <div className="text-sm text-gray-500">{courseGrade.toFixed(1)}%</div>
                    </div>
                    {isExpanded ? (
                      <ChevronUp className="w-6 h-6 text-gray-400" />
                    ) : (
                      <ChevronDown className="w-6 h-6 text-gray-400" />
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-6 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Посещаемость: {course.attendance}%
                  </div>
                  <div>Оценок: {course.grades.length}</div>
                </div>
              </button>

              {isExpanded && (
                <div className="border-t bg-gray-50 p-6">
                  <h4 className="text-sm text-gray-700 mb-4">Детализация оценок:</h4>
                  <div className="space-y-3">
                    {course.grades.map((grade, idx) => (
                      <div
                        key={idx}
                        className="bg-white rounded-lg p-4 flex items-center justify-between"
                      >
                        <div className="flex-1">
                          <div className="text-gray-900 mb-1">{grade.type}</div>
                          <div className="text-sm text-gray-500">{grade.date}</div>
                        </div>
                        <div className="text-right">
                          <div className={`text-xl ${getGradeColor((grade.score / grade.maxScore) * 100)}`}>
                            {grade.score}/{grade.maxScore}
                          </div>
                          <div className="text-sm text-gray-500">Вес: {grade.weight}%</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Progress Bar */}
                  <div className="mt-6">
                    <div className="flex items-center justify-between mb-2 text-sm">
                      <span className="text-gray-700">Прогресс по курсу</span>
                      <span className="text-gray-900">{courseGrade.toFixed(1)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${
                          courseGrade >= 90
                            ? 'bg-green-500'
                            : courseGrade >= 75
                            ? 'bg-blue-500'
                            : courseGrade >= 60
                            ? 'bg-yellow-500'
                            : 'bg-red-500'
                        }`}
                        style={{ width: `${courseGrade}%` }}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Performance Tips */}
      <div className="mt-8 bg-blue-50 rounded-lg p-6">
        <h3 className="text-lg text-gray-900 mb-4">Советы по улучшению успеваемости</h3>
        <ul className="space-y-2 text-sm text-gray-700">
          <li className="flex items-start gap-2">
            <span className="text-blue-600 mt-1">•</span>
            <span>
              Регулярно проверяйте свои оценки и посещаемость для своевременной корректировки
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-600 mt-1">•</span>
            <span>
              Обращайтесь к преподавателям за консультациями по сложным темам
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-600 mt-1">•</span>
            <span>
              Старайтесь выполнять все задания вовремя для поддержания высокого GPA
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}
