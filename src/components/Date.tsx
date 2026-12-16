import { cacheLife } from 'next/cache';

const DateComponent = async () => {
  'use cache';
  cacheLife('hours'); // refresh every 10 minutes

  const today = new Date().toLocaleDateString('bn-BD', {
    dateStyle: 'full',
    timeZone: 'Asia/Dhaka',
  });

  return <p>{today}</p>;
};

export default DateComponent;
