import { BUSINESS } from './business';

export const BUYER_FAQ = [
  {
    q: 'Where can I see the cars?',
    a: `At the Unity Motors showroom: ${BUSINESS.address}. Plus code ${BUSINESS.plusCode}.`,
  },
  {
    q: 'What are the showroom hours?',
    a: `${BUSINESS.hours}. ${BUSINESS.hoursNote}`,
  },
  {
    q: 'Can I take a test drive?',
    a: `Yes — call ${BUSINESS.phoneDisplay} or visit Kondhwa and the team will arrange a drive for cars that are available.`,
  },
  {
    q: 'How do prices work?',
    a: 'Asking price is shown on each listing. You finalise the deal at the showroom after you have seen the car and papers.',
  },
  {
    q: 'I want to sell my car — what next?',
    a: 'Use Sell Your Car to share basic details, then call or visit the showroom. The online form stays in your browser until a backend is connected.',
  },
] as const;