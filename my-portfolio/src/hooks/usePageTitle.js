import { useEffect } from 'react';

const BASE = 'Minh Huy Thai · Software Engineer';

export const usePageTitle = (title) => {
  useEffect(() => {
    document.title = title ? `${title} · Minh Huy Thai` : BASE;
  }, [title]);
};
