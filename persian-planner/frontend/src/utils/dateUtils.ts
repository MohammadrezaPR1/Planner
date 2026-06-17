import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, startOfWeek, endOfWeek, isSameMonth } from 'date-fns-jalali';

export const formatPersianDate = (date: Date): string => {
  return format(date, 'EEEE، d MMMM yyyy');
};

export const formatPersianShort = (date: Date): string => {
  return format(date, 'd MMM');
};

export const formatMonthYear = (date: Date): string => {
  return format(date, 'MMMM yyyy');
};

export const getPersianDayName = (date: Date): string => {
  const days = ['یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه', 'شنبه'];
  return days[date.getDay()];
};

export const getMonthDays = (currentDate: Date) => {
  const start = startOfWeek(startOfMonth(currentDate));
  const end = endOfWeek(endOfMonth(currentDate));
  
  return eachDayOfInterval({ start, end });
};

export { isSameDay, isSameMonth };
