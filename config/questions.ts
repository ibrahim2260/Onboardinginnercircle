export type FieldType =
  | 'short-text'
  | 'long-text'
  | 'email'
  | 'phone'
  | 'dropdown'
  | 'multiple-choice'
  | 'checkboxes'
  | 'scale'
  | 'date'
  | 'acknowledgements'

export interface Field {
  id: string
  type: FieldType
  label: string
  helper?: string
  required: boolean
  options?: string[]
  min?: number
  max?: number
}

export interface Section {
  id: string
  title: string
  description?: string
  fields: Field[]
}

const TIMEZONES = [
  'Eastern Time (ET) — UTC-5/4',
  'Central Time (CT) — UTC-6/5',
  'Mountain Time (MT) — UTC-7/6',
  'Pacific Time (PT) — UTC-8/7',
  'Alaska Time (AKT) — UTC-9/8',
  'Hawaii Time (HST) — UTC-10',
  'Atlantic Time (AST) — UTC-4/3',
  'GMT / UTC+0',
  'Central European Time (CET) — UTC+1/2',
  'Eastern European Time (EET) — UTC+2/3',
  'Gulf Standard Time (GST) — UTC+4',
  'India Standard Time (IST) — UTC+5:30',
  'Singapore/HK/PH Time — UTC+8',
  'Australian Eastern Time (AET) — UTC+10/11',
  'New Zealand Time (NZST) — UTC+12/13',
  'Other',
]

// Update these with your actual live call slots before launch
const CALL_SLOTS = [
  'Monday 7pm ET',
  'Wednesday 12pm ET',
  'Thursday 8pm ET',
  'Saturday 11am ET',
  'Other / Async only',
]

export const sections: Section[] = [
  {
    id: 'basics',
    title: 'The Basics & Logistics',
    description: 'Short and operational — just what we need to reach you and slot you into the right calls.',
    fields: [
      { id: 'Q1_full_name', type: 'short-text', label: 'Full name', required: true },
      { id: 'Q2_nickname', type: 'short-text', label: 'What should we call you in the community?', required: true },
      { id: 'Q3_email', type: 'email', label: 'Best email', helper: 'Use the one you paid with.', required: true },
      { id: 'Q4_phone', type: 'phone', label: 'Phone / WhatsApp number', required: true },
      { id: 'Q5_timezone', type: 'dropdown', label: 'Your timezone', helper: 'So we point you to the live calls that fit your schedule.', required: true, options: TIMEZONES },
      { id: 'Q6_instagram', type: 'short-text', label: 'Instagram / primary social handle', required: false },
      { id: 'Q7_heard_from', type: 'short-text', label: 'How did you hear about Legacy Labs?', required: false },
    ],
  },
  {
    id: 'story',
    title: 'Your Story & Starting Point',
    description: "We're building your plan around YOU — so give us the real picture.",
    fields: [
      {
        id: 'Q8_current_income_source',
        type: 'long-text',
        label: 'What do you currently do for income?',
        helper: 'Job, business, side hustle, freelancing — whatever it actually is right now.',
        required: true,
      },
      {
        id: 'Q9_monthly_income',
        type: 'multiple-choice',
        label: 'Roughly, what are you earning per month right now?',
        required: true,
        options: ['$0–$1k', '$1k–$3k', '$3k–$5k', '$5k–$10k', '$10k–$20k', '$20k+'],
      },
      {
        id: 'Q10_professional_background',
        type: 'long-text',
        label: 'What\'s your professional background and skill set?',
        helper: 'Past jobs, industries, anything you\'re genuinely good at. This is gold for finding your niche.',
        required: true,
      },
      {
        id: 'Q11_client_experience',
        type: 'multiple-choice',
        label: 'Have you done client work, freelancing, or agency work before?',
        required: true,
        options: [
          'No, totally new to this',
          'A little',
          "Yes, I've had paying clients",
          'Yes, I run/ran a business',
        ],
      },
      {
        id: 'Q12_existing_assets',
        type: 'checkboxes',
        label: 'Do you have any assets already? (Check all that apply)',
        required: false,
        options: [
          'An audience/following',
          'An existing offer',
          'Current clients',
          'A website',
          'A warm network',
          'Email list',
          'None of these yet',
        ],
      },
      {
        id: 'Q13_proud_win',
        type: 'long-text',
        label: "What's the win you're most proud of so far? (any area of life)",
        required: false,
      },
    ],
  },
  {
    id: 'goals',
    title: 'Where You\'re Going',
    description: 'Your destination. Be specific — vague goals get vague results.',
    fields: [
      {
        id: 'Q14_ninety_day_goal',
        type: 'long-text',
        label: 'Your 90-day goal — what specifically do you want to have accomplished by the end of this program?',
        helper: "e.g. 'Landed my first 2 AI clients at $2k each' — make it concrete.",
        required: true,
      },
      {
        id: 'Q15_twelve_month_vision',
        type: 'long-text',
        label: 'Your 12-month vision — where are you, personally and professionally, if this works?',
        required: true,
      },
      {
        id: 'Q16_target_income',
        type: 'multiple-choice',
        label: "What's your target monthly income?",
        required: true,
        options: ['$5k/mo', '$10k/mo', '$20k/mo', '$30k/mo', '$50k/mo+'],
      },
      {
        id: 'Q17_real_why',
        type: 'long-text',
        label: 'Why does this matter to you — the real reason?',
        helper: "Go past the money. What changes in your life when you get there? Who else benefits? This is the answer we'll remind you of when it gets hard.",
        required: true,
      },
    ],
  },
  {
    id: 'niche',
    title: 'Niche & Offer Direction',
    description: "This is what we lock in first. Help us see your unfair advantages.",
    fields: [
      {
        id: 'Q18_services_interest',
        type: 'checkboxes',
        label: 'Which AI services are you most drawn to offering? (Check all that interest you)',
        required: true,
        options: [
          'AI smart websites',
          'Automation systems (workflows, ops)',
          'AI chatbots / customer-service agents',
          'AI voice agents',
          'Lead generation systems',
          'Content / marketing automation',
          'CRM & sales automation',
          'AI consulting / strategy',
          'Not sure yet — help me pick',
        ],
      },
      {
        id: 'Q19_industry_interest',
        type: 'long-text',
        label: 'What industries do you have real connections, experience, or interest in?',
        helper: "The niche where you have an unfair advantage usually beats the 'hot' niche. Think: who do you already know? What worlds do you understand?",
        required: true,
      },
      {
        id: 'Q20_niche_idea',
        type: 'long-text',
        label: 'Do you already have a niche or offer idea in mind?',
        helper: "If yes, tell us. If no, that's fine — it's week one of the program.",
        required: false,
      },
      {
        id: 'Q21_warm_network',
        type: 'long-text',
        label: "Who's in your warm network?",
        helper: 'Former colleagues, business-owner friends, past clients, family in business… Your first client is often closer than you think.',
        required: false,
      },
      {
        id: 'Q22_wont_do',
        type: 'long-text',
        label: "Is there anything you're NOT willing to do or any industry you won't work in?",
        required: false,
      },
    ],
  },
  {
    id: 'skills',
    title: 'Skills Self-Assessment',
    description: 'So we know where to support you. Be honest — there\'s no wrong answer.',
    fields: [
      {
        id: 'Q23_tech_comfort',
        type: 'scale',
        label: 'Tech / software comfort',
        helper: '1 = total beginner · 5 = very confident',
        required: true,
        min: 1,
        max: 5,
      },
      {
        id: 'Q24_outreach_comfort',
        type: 'scale',
        label: 'Outreach & starting conversations with strangers',
        helper: '1 = total beginner · 5 = very confident',
        required: true,
        min: 1,
        max: 5,
      },
      {
        id: 'Q25_sales_comfort',
        type: 'scale',
        label: 'Sales / closing on calls',
        helper: '1 = total beginner · 5 = very confident',
        required: true,
        min: 1,
        max: 5,
      },
      {
        id: 'Q26_ai_tools_comfort',
        type: 'scale',
        label: 'AI tools (ChatGPT, automation platforms, website builders, etc.)',
        helper: '1 = total beginner · 5 = very confident',
        required: true,
        min: 1,
        max: 5,
      },
      {
        id: 'Q27_content_comfort',
        type: 'scale',
        label: 'Content / showing up online',
        helper: '1 = total beginner · 5 = very confident',
        required: true,
        min: 1,
        max: 5,
      },
      {
        id: 'Q28_tools_owned',
        type: 'checkboxes',
        label: 'What tools do you already use or have accounts for? (Check all)',
        required: false,
        options: [
          'ChatGPT/Claude',
          'An automation tool (Make, Zapier, n8n)',
          'A website builder',
          'A CRM',
          'A calendar/booking tool',
          'A payment processor (Stripe, etc.)',
          'None yet',
        ],
      },
      {
        id: 'Q29_feels_hardest',
        type: 'long-text',
        label: 'What part of this scares you or feels hardest right now?',
        helper: "Naming it is how we beat it. We've helped people through all of it.",
        required: true,
      },
    ],
  },
  {
    id: 'commitment',
    title: 'Commitment & Capacity',
    description: "This is where you set the terms for your own success.",
    fields: [
      {
        id: 'Q30_hours_per_week',
        type: 'multiple-choice',
        label: 'Realistically, how many hours per week can you commit to this over the next 90 days?',
        required: true,
        options: ['Under 5', '5–10', '10–20', '20+'],
      },
      {
        id: 'Q31_deprioritize',
        type: 'long-text',
        label: 'What will you deprioritize to make room for this?',
        helper: 'Something has to give. What is it?',
        required: true,
      },
      {
        id: 'Q32_when_stuck',
        type: 'multiple-choice',
        label: 'When you get stuck, what do you usually do?',
        required: true,
        options: [
          'Raise my hand and ask for help fast',
          'Try to figure it out a while, then ask',
          'Go quiet and push through alone',
          'Tend to stall out',
        ],
      },
      {
        id: 'Q33_call_time',
        type: 'dropdown',
        label: 'Which live-call time works best for you?',
        required: true,
        options: CALL_SLOTS,
      },
    ],
  },
  {
    id: 'roadblocks',
    title: 'Roadblocks & Honesty',
    description: "The most useful section. Don't sugarcoat it.",
    fields: [
      {
        id: 'Q34_biggest_obstacle',
        type: 'long-text',
        label: "What's the single biggest thing standing between you and your goal right now?",
        required: true,
      },
      {
        id: 'Q35_tried_before',
        type: 'long-text',
        label: "What have you already tried, and where did it fall apart?",
        helper: "Courses, programs, going solo — what didn't work and why?",
        required: true,
      },
      {
        id: 'Q36_limiting_belief',
        type: 'long-text',
        label: 'Is there any belief or fear that might get in your own way?',
        helper: "e.g. 'I'm not technical,' 'I hate selling,' 'maybe it's too late for AI.' We'll address it head-on.",
        required: false,
      },
      {
        id: 'Q37_needs_from_us',
        type: 'long-text',
        label: 'What do you most need from us to win?',
        required: true,
      },
    ],
  },
  {
    id: 'business-setup',
    title: 'Business Setup Check',
    description: 'So we know what infrastructure you still need to build.',
    fields: [
      {
        id: 'Q38_payment_setup',
        type: 'multiple-choice',
        label: 'Do you have a way to receive client payments? (Stripe, PayPal, invoicing, etc.)',
        required: true,
        options: ['Yes, set up', 'No, need to set this up', 'Not sure'],
      },
      {
        id: 'Q39_business_entity',
        type: 'multiple-choice',
        label: 'Do you have a registered business entity?',
        required: false,
        options: ['Yes', 'No', 'Planning to', 'Not sure if I need one'],
      },
      {
        id: 'Q40_booking_link',
        type: 'multiple-choice',
        label: 'Do you have a calendar/booking link for sales calls?',
        required: false,
        options: ["Yes", "No", "What's that?"],
      },
    ],
  },
  {
    id: 'commitment-pledge',
    title: 'Your Commitment',
    description: 'Read carefully. This is the difference between members who watch and members who win.',
    fields: [
      {
        id: 'Q41_commitments',
        type: 'acknowledgements',
        label: 'Acknowledge each to continue',
        required: true,
        options: [
          'I understand this is a 90-day implementation program, not a course to watch passively.',
          'I understand my results depend on my execution, effort, and consistency — not just the system.',
          "I'm willing to do outreach, have sales conversations, and hear some no's on the way to yes's.",
          "I'll show up to calls, ask for help when I'm stuck, and actually implement what I learn.",
          "I'm coachable — I'll run the process before deciding it doesn't work for me.",
        ],
      },
      {
        id: 'Q42_commitment_sentence',
        type: 'long-text',
        label: "In one sentence: why are YOU going to make this work?",
        helper: "In your own words. We'll read this back to you when you need it.",
        required: true,
      },
      {
        id: 'Q43_signature',
        type: 'short-text',
        label: 'Digital signature — type your full name',
        required: true,
      },
      {
        id: 'Q44_date',
        type: 'date',
        label: "Today's date",
        required: true,
      },
    ],
  },
  {
    id: 'first-moves',
    title: 'Your First Moves',
    description: 'Momentum starts now.',
    fields: [
      {
        id: 'Q45_joined_community',
        type: 'multiple-choice',
        label: 'Have you joined the community yet?',
        required: true,
        options: ["Yes, I'm in", 'Not yet — doing it right after this'],
      },
      {
        id: 'Q46_booked_call',
        type: 'multiple-choice',
        label: 'Have you blocked your first live call in your calendar?',
        required: true,
        options: ['Yes', 'Not yet — doing it now'],
      },
      {
        id: 'Q47_next_48hrs_action',
        type: 'long-text',
        label: "What's the ONE thing you'll do in the next 48 hours to get started?",
        required: true,
      },
    ],
  },
]

export const ALL_FIELD_IDS = sections.flatMap((s) => s.fields.map((f) => f.id))
