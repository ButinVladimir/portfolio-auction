import { Button, Spinner } from '@heroui/react';

export default function ButtonSkeleton() {
  return (
    <Button className="bg-transparent hover:text-foreground" isIconOnly>
      <Spinner className="text-background" size="sm" />
    </Button>
  );
}
