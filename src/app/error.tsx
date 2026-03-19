'use client';

import { ErrorMessage } from '@/components/ErrorMessage';

type RootErrorPage = {
  error: Error;
  reset: () => void;
};

const RootErrorPage = () => {
  return <ErrorMessage pageTitle='Erro' contentTitle='Erro no path' />;
};

export default RootErrorPage;
