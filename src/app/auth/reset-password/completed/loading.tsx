import { Skeleton } from '@heroui/react';

export default function Loading() {
  return (
    <div className="w-full flex flex-col gap-4">
      <Skeleton className="h-4 w-full rounded" />
      <Skeleton className="h-4 w-full rounded" />
      <Skeleton className="h-4 w-full rounded" />
      <Skeleton className="h-4 w-full rounded" />
    </div>
  );
}
