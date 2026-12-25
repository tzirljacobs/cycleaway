import { useLocation } from 'react-router-dom';

export default function useBookingReturn() {
  const { search } = useLocation();
  const path = new URLSearchParams(search).get('redirectTo') || '';
  const valid = /^\/(cycle\/[\w-]+|payment)(\?|$)/.test(path);
  return {
    destination: valid ? path : '/',
    suffix: valid ? '?' + new URLSearchParams({ redirectTo: path }) : '',
  };
}
