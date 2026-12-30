'use client';

import { Button, Spinner } from '@heroui/react';
import { SunIcon, MoonIcon } from '@heroicons/react/24/solid';
import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';

export default function ThemeButton() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <Button className="bg-transparent hover:text-foreground">
        <Spinner className="text-background" size="sm" />
      </Button>
    );
  }

  const handleSwitchTheme = () => {
    console.log(theme);
    const nextTheme = theme === 'light' ? 'dark' : 'light';

    setTheme(nextTheme);
  };

  return (
    <Button
      size="sm"
      className="bg-transparent hover:text-foreground"
      isIconOnly
      onClick={handleSwitchTheme}
    >
      {theme === 'dark' ? <MoonIcon /> : <SunIcon />}
    </Button>
  );
}
