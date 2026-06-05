export interface Document {
  id: string;
  title: string;
  category: 'government' | 'utilities' | 'medical' | 'school' | 'banking' | 'spam';
  urgency: 'urgent' | 'important' | 'informational' | 'spam';
  date: string;
  deadline?: string;
  originalLanguage: string;
  translatedSummary: string;
  whatThisMeans: string;
  whatToDo: string[];
  imageUrl: string;
  status: 'unread' | 'read' | 'archived';
}

export interface FamilyMember {
  id: string;
  name: string;
  role: string;
  avatar?: string;
}

export const mockDocuments: Document[] = [
  {
    id: '1',
    title: 'IRS Tax Notice - Action Required',
    category: 'government',
    urgency: 'urgent',
    date: '2026-03-10',
    deadline: '2026-03-20',
    originalLanguage: 'English',
    translatedSummary: 'This is a notice from the Internal Revenue Service (IRS) regarding your 2025 tax return. They need additional documentation to process your tax refund.',
    whatThisMeans: 'The IRS needs more information before they can send you your tax refund. This is a normal part of the process and does not mean you are in trouble.',
    whatToDo: [
      'Gather your 2025 W-2 forms from all employers',
      'Make copies of your receipts for charitable donations',
      'Mail these documents to the address shown on the notice',
      'Send by March 20, 2026 to avoid delays'
    ],
    imageUrl: 'government-letter',
    status: 'unread'
  },
  {
    id: '2',
    title: 'Pacific Gas & Electric Bill',
    category: 'utilities',
    urgency: 'important',
    date: '2026-03-12',
    deadline: '2026-03-25',
    originalLanguage: 'English',
    translatedSummary: 'Your monthly electricity bill for February 2026. Total amount due is $127.45.',
    whatThisMeans: 'You need to pay for the electricity you used in your home last month. The bill is slightly higher than usual, possibly due to cold weather.',
    whatToDo: [
      'Pay $127.45 by March 25, 2026',
      'You can pay online at pge.com',
      'You can pay by phone at 1-800-743-5000',
      'You can mail a check using the envelope included'
    ],
    imageUrl: 'utility-bill',
    status: 'read'
  },
  {
    id: '3',
    title: 'Kaiser Permanente - Appointment Reminder',
    category: 'medical',
    urgency: 'important',
    date: '2026-03-08',
    deadline: '2026-03-18',
    originalLanguage: 'English',
    translatedSummary: 'Reminder for your annual physical exam appointment with Dr. Sarah Chen on March 18, 2026 at 10:30 AM.',
    whatThisMeans: 'You have a doctor\'s appointment scheduled for your yearly health checkup. This is an important preventive care visit.',
    whatToDo: [
      'Arrive at Kaiser Medical Center, 123 Main St, at 10:15 AM on March 18',
      'Bring your insurance card and photo ID',
      'Write down any health questions or concerns to discuss',
      'If you cannot attend, call 1-800-464-4000 to reschedule'
    ],
    imageUrl: 'medical-notice',
    status: 'read'
  },
  {
    id: '4',
    title: 'Lincoln Elementary School - Field Trip Permission',
    category: 'school',
    urgency: 'informational',
    date: '2026-03-05',
    deadline: '2026-03-15',
    originalLanguage: 'English',
    translatedSummary: 'Permission slip for Emma\'s class field trip to the Science Museum on March 22, 2026.',
    whatThisMeans: 'Your child\'s class is planning an educational trip to a museum. They need your permission for your child to attend.',
    whatToDo: [
      'Sign the permission form at the bottom',
      'Include $15 for admission and lunch',
      'Return the form to the teacher by March 15',
      'Pack a sack lunch if you prefer (note any allergies)'
    ],
    imageUrl: 'school-notice',
    status: 'unread'
  },
  {
    id: '5',
    title: 'Chase Bank - Account Statement',
    category: 'banking',
    urgency: 'informational',
    date: '2026-03-01',
    originalLanguage: 'English',
    translatedSummary: 'Your monthly bank statement for February 2026. Ending balance: $2,458.32',
    whatThisMeans: 'This is a summary of all deposits and withdrawals from your checking account last month. Your current balance is shown.',
    whatToDo: [
      'Review all transactions to make sure they are correct',
      'Report any unfamiliar charges to the bank immediately',
      'Keep this statement for your records',
      'No payment is required - this is for information only'
    ],
    imageUrl: 'bank-statement',
    status: 'read'
  },
  {
    id: '6',
    title: 'Limited Time Offer - Pre-Approved Credit Card',
    category: 'spam',
    urgency: 'spam',
    date: '2026-03-13',
    originalLanguage: 'English',
    translatedSummary: 'Marketing advertisement for a credit card offer.',
    whatThisMeans: 'This is advertising mail trying to get you to sign up for a credit card. You can safely ignore or discard this.',
    whatToDo: [
      'You do not need to respond to this mail',
      'Shred or recycle this document',
      'No action required'
    ],
    imageUrl: 'spam-mail',
    status: 'read'
  }
];

export const mockFamilyMembers: FamilyMember[] = [
  {
    id: '1',
    name: 'You',
    role: 'Primary Account',
  },
  {
    id: '2',
    name: 'Maria Rodriguez',
    role: 'Family Member',
  },
  {
    id: '3',
    name: 'Carlos Rodriguez',
    role: 'Family Member',
  }
];

export const languages = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Español (Spanish)' },
  { code: 'zh', name: '中文 (Chinese)' },
  { code: 'vi', name: 'Tiếng Việt (Vietnamese)' },
  { code: 'tl', name: 'Tagalog (Filipino)' },
  { code: 'ko', name: '한국어 (Korean)' },
  { code: 'ru', name: 'Русский (Russian)' },
  { code: 'ar', name: 'العربية (Arabic)' },
  { code: 'fr', name: 'Français (French)' },
  { code: 'ht', name: 'Kreyòl (Haitian Creole)' },
  { code: 'hi', name: 'हिन्दी (Hindi)' },
  { code: 'pt', name: 'Português (Portuguese)' },
];

export const categoryLabels = {
  government: 'Government',
  utilities: 'Utilities',
  medical: 'Medical',
  school: 'School',
  banking: 'Banking',
  spam: 'Spam/Unknown'
};

export const categoryColors = {
  government: 'bg-blue-100 text-blue-700',
  utilities: 'bg-orange-100 text-orange-700',
  medical: 'bg-green-100 text-green-700',
  school: 'bg-purple-100 text-purple-700',
  banking: 'bg-teal-100 text-teal-700',
  spam: 'bg-gray-100 text-gray-600'
};

export const urgencyColors = {
  urgent: 'bg-red-100 text-red-700 border-red-300',
  important: 'bg-amber-100 text-amber-700 border-amber-300',
  informational: 'bg-blue-100 text-blue-700 border-blue-300',
  spam: 'bg-gray-100 text-gray-600 border-gray-300'
};

export const urgencyLabels = {
  urgent: 'Urgent',
  important: 'Important',
  informational: 'Informational',
  spam: 'Spam'
};
