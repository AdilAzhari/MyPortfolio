import { useState } from 'react';

export default function KilatWalkthrough() {
  const [attempts, setAttempts] = useState(0);

  return (
    <details className="mt-5 rounded-lg border border-slate-700 bg-slate-950/50 p-4">
      <summary className="cursor-pointer font-semibold text-teal-300">Try the booking walkthrough</summary>
      <p className="mt-3 text-sm leading-relaxed">This interactive demo uses sample data. Two customers want the last 10:30 slot. Book it for the first customer, then try the same slot for the second.</p>
      <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <div><dt className="text-slate-400">10:30 slot</dt><dd className="font-semibold text-slate-100">{attempts ? 'Booked' : 'Available'}</dd></div>
        <div><dt className="text-slate-400">Staff queue</dt><dd className="font-semibold text-slate-100">{attempts ? '1 booking' : '0 bookings'}</dd></div>
      </dl>
      <p role="status" className="mt-3 text-sm text-slate-200">
        {attempts === 2 ? 'Customer 2 is asked to pick another time. The staff queue still shows one booking.' :
          attempts === 1 ? 'Customer 1 is confirmed and appears in the staff queue.' : 'No booking has been made yet.'}
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" disabled={attempts === 2} onClick={() => setAttempts(attempts + 1)}
          className="rounded-md bg-teal-300 px-3 py-2 text-sm font-semibold text-slate-950 disabled:opacity-50">
          {attempts === 2 ? 'Walkthrough complete' : attempts === 1 ? 'Try booking as customer 2' : 'Book as customer 1'}
        </button>
        <button type="button" onClick={() => setAttempts(0)} className="rounded-md border border-slate-600 px-3 py-2 text-sm text-slate-200">Reset</button>
      </div>
    </details>
  );
}
