import { ShieldCheck } from 'lucide-react';
import { APP } from '@/config/app';

/** Phase 1 placeholder. The real dashboard arrives in Phase 2. */
export function App() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-white px-6 text-center text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
      <h1 className="text-4xl font-semibold tracking-tight">{APP.name}</h1>
      <p className="text-lg text-neutral-500">{APP.tagline}</p>
      <p className="flex items-center gap-2 text-sm text-neutral-500">
        <ShieldCheck className="size-4" aria-hidden="true" />
        Seus arquivos nunca saem do seu dispositivo.
      </p>
    </main>
  );
}
