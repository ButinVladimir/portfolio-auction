import { Spinner } from '@heroui/react';

export default function TranslationLoader() {
  return (
    <div className="flex w-full items-center justify-center mt-5">
      <Spinner size="lg" className="text-foreground" />
    </div>
  );
}
