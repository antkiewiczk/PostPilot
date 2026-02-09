import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('pl-PL', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

export function generateWeekDates(startDate: Date, weekNumber: number): { monday: Date; wednesday: Date; friday: Date } {
  const weekStart = new Date(startDate);
  weekStart.setDate(weekStart.getDate() + (weekNumber - 1) * 7);
  
  const monday = new Date(weekStart);
  monday.setDate(monday.getDate() - monday.getDay() + 1);
  
  const wednesday = new Date(monday);
  wednesday.setDate(wednesday.getDate() + 2);
  
  const friday = new Date(monday);
  friday.setDate(friday.getDate() + 4);
  
  return { monday, wednesday, friday };
}

export function getDayNamePl(day: Date): string {
  const days = ['Niedziela', 'Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek', 'Sobota'];
  return days[day.getDay()];
}

export function getDayNameEn(day: Date): string {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  return days[day.getDay()];
}
