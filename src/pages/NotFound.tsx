import React from 'react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Button } from '../components/common/Button';

export const NotFound: React.FC = () => {
  useDocumentTitle('Page Not Found');

  return (
    <div className="pt-[76px] min-h-[75vh] flex flex-col items-center justify-center px-6 text-center bg-[#F4F1E9]">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B39A78]">404</p>
      <h1 className="font-serif text-4xl sm:text-5xl text-[#252A25] mt-2">
        This space couldn&apos;t be found.
      </h1>
      <p className="mt-3 text-sm sm:text-base text-[#77786F] max-w-md">
        The page you requested may have moved or does not exist in this demonstration.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button to="/" variant="primary" withArrow>
          Return home
        </Button>
        <Button to="/cabins" variant="outline">
          Browse cabins
        </Button>
      </div>
    </div>
  );
};
