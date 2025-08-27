'use client';

import { ErrorMessage } from '@/components/ErrorMessage';

type RootErrorPage = {
  error: Error;
  reset: () => void;
};

const RootErrorPage = () => {
  return <ErrorMessage title='Erro' contentTitle='Erro no path' />;
};

export default RootErrorPage;
