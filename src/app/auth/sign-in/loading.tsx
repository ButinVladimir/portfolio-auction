import { Skeleton } from '@heroui/react';

export default function Loading() {
  return (
    <div className="w-full flex flex-col gap-4">
      <Skeleton className="h-16 w-full rounded" />
      <Skeleton className="h-16 w-full rounded" />
      <div className="w-full flex flex-row gap-2">
        <Skeleton className="w-24 h-12 rounded" />
        <Skeleton className="w-24 h-12 rounded" />
        <Skeleton className="w-24 h-12 rounded" />
      </div>
    </div>
  );
}
