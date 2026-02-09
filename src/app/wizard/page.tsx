import { Suspense } from 'react';
import WizardWrapper from './components/WizardWrapper';

export default function WizardPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-zinc-900 border-t-transparent rounded-full" />
      </div>
    }>
      <WizardWrapper />
    </Suspense>
  );
}
