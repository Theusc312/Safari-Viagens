import React, { useState, useEffect, useRef } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';

interface DatePickerProps {
  placeholder?: string;
  onChange?: (date: string) => void;
  className?: string;
}

const DatePicker: React.FC<DatePickerProps> = ({ placeholder = "Selecione uma data", onChange, className }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [viewDate, setViewDate] = useState(new Date()); // Data usada para navegar no calendário
  const containerRef = useRef<HTMLDivElement>(null);

  const daysOfWeek = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
  const months = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];

  // Fechar ao clicar fora
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month, 1).getDay();
  };

  const handleDateClick = (day: number) => {
    const newDate = new Date(viewDate.getFullYear(), viewDate.getMonth(), day);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (newDate < today) return; // Bloqueia datas passadas

    setSelectedDate(newDate);
    setIsOpen(false);
    
    if (onChange) {
      // Formata para YYYY-MM-DD para compatibilidade ou DD/MM/YYYY para display
      onChange(newDate.toISOString().split('T')[0]);
    }
  };

  const changeMonth = (offset: number) => {
    const newDate = new Date(viewDate.getFullYear(), viewDate.getMonth() + offset, 1);
    setViewDate(newDate);
  };

  const formatDateDisplay = (date: Date | null) => {
    if (!date) return '';
    return date.toLocaleDateString('pt-BR');
  };

  const renderDays = () => {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const daysInMonth = getDaysInMonth(year, month);
    const firstDay = getFirstDayOfMonth(year, month);
    
    const days = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="h-8 w-8"></div>);
    }

    // Days of the month
    for (let i = 1; i <= daysInMonth; i++) {
      const currentDayDate = new Date(year, month, i);
      const isPast = currentDayDate < today;
      const isSelected = selectedDate?.getDate() === i && 
                         selectedDate?.getMonth() === month && 
                         selectedDate?.getFullYear() === year;

      days.push(
        <button
          key={i}
          onClick={() => handleDateClick(i)}
          disabled={isPast}
          className={`h-8 w-8 rounded-full flex items-center justify-center text-sm transition-colors
            ${isSelected ? 'bg-safari-600 text-white font-bold' : ''}
            ${!isPast && !isSelected ? 'hover:bg-safari-100 text-gray-700' : ''}
            ${isPast ? 'text-gray-300 cursor-not-allowed' : 'cursor-pointer'}
          `}
        >
          {i}
        </button>
      );
    }
    return days;
  };

  return (
    <div className={`relative ${className}`} ref={containerRef}>
      <div 
        className="flex items-center border border-gray-200 rounded-md px-3 py-3 bg-white cursor-pointer hover:border-safari-500 transition-colors w-full"
        onClick={() => setIsOpen(!isOpen)}
      >
        <CalendarIcon className="h-5 w-5 text-gray-500 mr-2" />
        <span className={`flex-1 text-sm ${selectedDate ? 'text-gray-900 font-medium' : 'text-gray-500'}`}>
          {selectedDate ? formatDateDisplay(selectedDate) : placeholder}
        </span>
      </div>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 bg-white rounded-lg shadow-2xl p-4 z-50 w-72 border border-gray-100">
          {/* Header */}
          <div className="flex justify-between items-center mb-4">
            <button onClick={() => changeMonth(-1)} className="p-1 hover:bg-gray-100 rounded-full">
              <ChevronLeft className="h-5 w-5 text-gray-600" />
            </button>
            <span className="font-bold text-gray-700">
              {months[viewDate.getMonth()]} {viewDate.getFullYear()}
            </span>
            <button onClick={() => changeMonth(1)} className="p-1 hover:bg-gray-100 rounded-full">
              <ChevronRight className="h-5 w-5 text-gray-600" />
            </button>
          </div>

          {/* Days Header */}
          <div className="grid grid-cols-7 gap-1 mb-2 text-center">
            {daysOfWeek.map(day => (
              <span key={day} className="text-xs font-bold text-gray-400">
                {day}
              </span>
            ))}
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 gap-1 place-items-center">
            {renderDays()}
          </div>
        </div>
      )}
    </div>
  );
};

export default DatePicker;