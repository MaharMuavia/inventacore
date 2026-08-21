'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function VerifyLookupForm() {
  const router = useRouter();
  const [value, setValue] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const serial = value.trim();
    if (!serial) return;
    router.push(`/verify/${encodeURIComponent(serial)}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto flex w-full max-w-md flex-col gap-3 sm:flex-row"
    >
      <label htmlFor="serial" className="sr-only">
        Certificate serial number
      </label>
      <Input
        id="serial"
        name="serial"
        value={value}
        onChange={event => setValue(event.target.value)}
        placeholder="e.g. INV-INT-2026-0101"
        autoComplete="off"
        spellCheck={false}
        className="h-11 text-center font-mono tracking-wide sm:text-left"
      />
      <Button type="submit" size="lg" className="h-11 shrink-0">
        <Search className="mr-2 h-4 w-4" />
        Verify
      </Button>
    </form>
  );
}
