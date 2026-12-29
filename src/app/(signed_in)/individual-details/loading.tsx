import { Skeleton } from '@heroui/react';

export default function Loading() {
  return (
    <div className="w-full flex flex-col gap-4">
      <Skeleton className="h-15 w-full rounded" />
      <Skeleton className="h-15 w-full rounded" />
      <Skeleton className="h-15 w-full rounded" />
      <Skeleton className="h-15 w-full rounded" />
      <Skeleton className="h-15 w-full rounded" />
      <Skeleton className="h-15 w-full rounded" />

      <div className="w-full flex flex-row gap-2">
        <Skeleton className="flex-1 h-9 rounded" />
      </div>
    </div>
  );
}
