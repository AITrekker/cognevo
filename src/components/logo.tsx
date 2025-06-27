import { BrainCircuit } from 'lucide-react';
import Link from 'next/link';

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" prefetch={false}>
      <BrainCircuit className="h-6 w-6 text-primary" />
      <span className="text-xl font-bold text-foreground font-headline">
        Cogn<span className="font-normal">Evo</span>
      </span>
    </Link>
  );
}
