import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

const botResponses: Record<string, string> = {
  привет: 'Здравствуйте! Я ИИ-помощник для абитуриентов. Чем могу помочь?',
  помощь: 'Я могу помочь вам с:\n• Информацией о вузах\n• Требованиями для поступления\n• Выбором специальности\n• Баллами ЕНТ\n• Стоимостью обучения',
  ент: 'ЕНТ (Единое Национальное Тестирование) - это стандартизированный экзамен для поступления в вузы. Максимальный балл - 140. Используйте наш калькулятор ЕНТ для подбора университетов!',
  балл: 'Минимальные проходные баллы различаются по вузам. В топовых университетах это 110-125 баллов, в региональных - от 85-90 баллов.',
  стоимость: 'Стоимость обучения варьируется от 600,000 до 1,500,000 тенге в год в зависимости от вуза и специальности. В государственных вузах есть грантовые места.',
  общежитие: 'Большинство крупных университетов предоставляют общежития для иногородних студентов. Стоимость проживания - от 15,000 до 40,000 тенге в месяц.',
  специальность: 'Выбор специальности зависит от ваших интересов и карьерных целей. Самые популярные направления: IT, экономика, инженерия, медицина, право.',
  грант: 'Гранты выделяются на конкурсной основе по результатам ЕНТ. Количество грантов определяется государством ежегодно для каждой специальности.',
  документы: 'Для поступления нужны: результаты ЕНТ, аттестат о среднем образовании, удостоверение личности, 6 фотографий 3x4, медицинская справка формы 086у.',
};

export function ChatBot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Здравствуйте! Я ваш ИИ-помощник. Задайте мне вопрос о поступлении в университет.',
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');

    // Generate bot response
    setTimeout(() => {
      const botResponse = generateBotResponse(inputValue);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 500);
  };

  const generateBotResponse = (userInput: string): string => {
    const lowerInput = userInput.toLowerCase();

    for (const [key, response] of Object.entries(botResponses)) {
      if (lowerInput.includes(key)) {
        return response;
      }
    }

    // Default response with suggestions
    return 'Спасибо за ваш вопрос! Вот несколько тем, о которых я могу рассказать:\n• ЕНТ и баллы\n• Стоимость обучения\n• Общежития\n• Выбор специальности\n• Гранты и документы\n\nНапишите ключевое слово для получения информации!';
  };

  const quickQuestions = [
    'Что такое ЕНТ?',
    'Какие нужны документы?',
    'Сколько стоит обучение?',
    'Есть ли общежития?',
    'Как получить грант?',
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <h1 className="text-3xl text-gray-900 mb-2">ИИ-помощник для абитуриентов</h1>
        <p className="text-gray-600">Получите ответы на вопросы о поступлении</p>
      </div>

      <div className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col h-[600px]">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex items-start gap-3 ${
                message.sender === 'user' ? 'flex-row-reverse' : ''
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  message.sender === 'bot' ? 'bg-blue-100' : 'bg-gray-100'
                }`}
              >
                {message.sender === 'bot' ? (
                  <Bot className="w-5 h-5 text-blue-600" />
                ) : (
                  <User className="w-5 h-5 text-gray-600" />
                )}
              </div>
              <div
                className={`max-w-[70%] rounded-lg p-3 ${
                  message.sender === 'bot'
                    ? 'bg-gray-100 text-gray-900'
                    : 'bg-blue-600 text-white'
                }`}
              >
                <div className="whitespace-pre-line">{message.text}</div>
                <div
                  className={`text-xs mt-1 ${
                    message.sender === 'bot' ? 'text-gray-500' : 'text-blue-100'
                  }`}
                >
                  {message.timestamp.toLocaleTimeString('ru-RU', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </div>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Questions */}
        <div className="border-t bg-gray-50 p-3">
          <div className="text-sm text-gray-600 mb-2">Быстрые вопросы:</div>
          <div className="flex flex-wrap gap-2">
            {quickQuestions.map((question, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setInputValue(question);
                }}
                className="px-3 py-1 bg-white border border-gray-300 rounded-full text-sm text-gray-700 hover:bg-gray-100 transition-colors"
              >
                {question}
              </button>
            ))}
          </div>
        </div>

        {/* Input */}
        <div className="border-t p-4">
          <div className="flex gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Введите ваш вопрос..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={handleSend}
              disabled={!inputValue.trim()}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
