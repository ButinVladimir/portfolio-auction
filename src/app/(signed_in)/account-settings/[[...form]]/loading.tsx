import { Skeleton } from '@heroui/react';

export default function Loading() {
  return (
    <div className="w-full flex flex-row gap-2">
      <Skeleton className="flex-1 h-9 rounded" />
      <Skeleton className="flex-1 h-9 rounded" />
      <Skeleton className="flex-1 h-9 rounded" />
    </div>
  );
}
