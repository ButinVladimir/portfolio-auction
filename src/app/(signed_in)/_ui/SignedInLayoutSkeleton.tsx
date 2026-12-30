import { ButtonGroup, Skeleton, Surface } from '@heroui/react';
import ButtonSkeleton from '@/app/_ui/ButtonSkeleton';

export default function SignedInLayoutSkeleton() {
  return (
    <Surface variant="secondary" className="w-dvw min-h-dvh">
      <div className="h-10 w-full absolute z-10 bg-linear-to-b from-blue-500 to-blue-600 via-blue-500 shadow-sm shadow-accent-soft flex items-stretch justify-center">
        <div className="w-full sm:w-sm md:w-md lg:w-lg xl:w-xl h-full flex justify-between items-center">
          <ButtonSkeleton />

          <ButtonGroup variant="primary">
            <ButtonSkeleton />
            <ButtonSkeleton />
          </ButtonGroup>
        </div>
      </div>

      <div className="w-full min-h-dvh flex items-stretch justify-center">
        <Surface
          variant="default"
          className="w-full sm:w-sm md:w-md lg:w-lg xl:w-xl box-border bg-background px-8 pt-20 pb-12 shadow-xl shadow-accent-soft flex flex-col gap-6"
        >
          <Skeleton className="w-full rounded h-4" />
          <Skeleton className="w-full rounded h-4" />
          <Skeleton className="w-full rounded h-4" />
          <Skeleton className="w-full rounded h-4" />
          <Skeleton className="w-full rounded h-4" />
          <Skeleton className="w-full rounded h-4" />
        </Surface>
      </div>
    </Surface>
  );
}
