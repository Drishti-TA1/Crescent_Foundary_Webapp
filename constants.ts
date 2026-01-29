
import { Department } from './types';

export const DEPARTMENTS: Department[] = [
  {
    id: 'dept-sales',
    name: 'Strategic Sales',
    icon: 'fa-chart-line',
    modules: [
      {
        id: 's-mod-1',
        title: 'Prospecting Mastery',
        duration: '45 mins',
        infographicDescription: 'The funnel from initial lead to qualified meeting.',
        preQuiz: [
          { id: 'q1', text: 'What is the primary goal of prospecting?', options: ['Closing the deal', 'Identifying potential customers', 'Sending invoices', 'Product development'], correctAnswer: 1 }
        ],
        postQuiz: [
          { id: 'q2', text: 'Which tool is best for B2B prospecting?', options: ['Instagram', 'LinkedIn Navigator', 'TikTok', 'Snapchat'], correctAnswer: 1 }
        ],
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        pptUrl: 'https://example.com/ppt/sales-1.pdf',
        handbookContent: 'Sales prospecting is the first step in the sales process, which consists of identifying potential customers, aka prospects. The goal of prospecting is to develop a database of likely customers and then systematically communicate with them in the hopes of converting them from potential customer to current customer.'
      },
      {
        id: 's-mod-2',
        title: 'Closing Techniques',
        duration: '60 mins',
        infographicDescription: 'The 5-step closing framework.',
        preQuiz: [{ id: 'q3', text: 'When should you ask for the close?', options: ['Never', 'After addressing objections', 'First 5 seconds', 'After the invoice'], correctAnswer: 1 }],
        postQuiz: [{ id: 'q4', text: 'What is the "Assumptive Close"?', options: ['Assuming they say no', 'Assuming the sale is already done', 'Assuming you are the boss'], correctAnswer: 1 }],
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        pptUrl: '#',
        handbookContent: 'Closing a sale is a make-or-break moment. Choosing the right phrases to seal a sales deal is crucial. This handbook covers the "Now or Never" close, the "Summary" close, and the "Sharp Angle" close.'
      }
    ]
  },
  {
    id: 'dept-ops',
    name: 'Operations Excellence',
    icon: 'fa-gears',
    modules: [
      {
        id: 'o-mod-1',
        title: 'Lean Principles',
        duration: '90 mins',
        infographicDescription: 'Visual representation of the 7 Wastes in Lean.',
        preQuiz: [{ id: 'q5', text: 'What does LEAN focus on?', options: ['Complexity', 'Waste reduction', 'Hiring more staff', 'Expanding offices'], correctAnswer: 1 }],
        postQuiz: [{ id: 'q6', text: 'Which is a type of waste?', options: ['Overproduction', 'Efficient storage', 'Fast shipping'], correctAnswer: 0 }],
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        pptUrl: '#',
        handbookContent: 'Lean manufacturing is a production method derived from Toyota\'s 1930 operating model "The Toyota Way". It focuses on minimizing waste while simultaneously maximizing productivity.'
      }
    ]
  },
  {
    id: 'dept-hr',
    name: 'Human Capital',
    icon: 'fa-users',
    modules: [
      {
        id: 'h-mod-1',
        title: 'Conflict Resolution',
        duration: '30 mins',
        infographicDescription: 'The cycle of healthy communication.',
        preQuiz: [{ id: 'q7', text: 'First step in conflict?', options: ['Shouting', 'Active Listening', 'Quitting', 'Ignoring'], correctAnswer: 1 }],
        postQuiz: [{ id: 'q8', text: 'What is mediation?', options: ['Sleeping', 'Third party assistance', 'Filing a lawsuit'], correctAnswer: 1 }],
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        pptUrl: '#',
        handbookContent: 'Workplace conflict can be resolved through five main strategies: avoiding, accommodating, competing, collaborating, and compromising. Understanding which to use depends on the situation.'
      }
    ]
  }
];
