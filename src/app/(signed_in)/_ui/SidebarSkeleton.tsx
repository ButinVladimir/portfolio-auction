import { Drawer, Skeleton } from '@heroui/react';

export default function SidebarSkeleton() {
  return (
    <>
      <Drawer.Header>
        <Drawer.Heading>
          <Skeleton className="w-full h-4 rounded" />
        </Drawer.Heading>
      </Drawer.Header>
      <Drawer.Body>
        <nav className="flex flex-col gap-4 items-stretch mt-6">
          <Skeleton className="w-full h-6 rounded" />
          <Skeleton className="w-full h-6 rounded" />
          <Skeleton className="w-full h-6 rounded" />
          <Skeleton className="w-full h-6 rounded" />
          <Skeleton className="w-full h-6 rounded" />
        </nav>
      </Drawer.Body>
      <Drawer.Footer>
        <Skeleton className="w-full h-6 rounded" />
      </Drawer.Footer>
    </>
  );
}
