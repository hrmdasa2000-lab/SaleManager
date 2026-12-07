export type OrderStatus = 'Paid' | 'Shipping' | 'Pending';

export interface OrderItem {
  id: string;
  invoiceNo: string;
  client: string;
  product: string;
  amount: number;
  itemsCount: number;
  status: OrderStatus;
  dateLabel: string;
}

export interface ActivityFeedItem {
  id: string;
  message: string;
  amountLabel: string;
  accentColor: string;
}

export const INITIAL_ORDERS: OrderItem[] = [
  {
    id: '1',
    invoiceNo: '#INV-882',
    client: 'Nexus Service',
    product: 'SmartPOS Terminal Kit',
    amount: 950,
    itemsCount: 3,
    status: 'Shipping',
    dateLabel: 'Today · 10:30 AM',
  },
  {
    id: '2',
    invoiceNo: '#INV-881',
    client: 'Motor Market',
    product: 'E-Commerce Pro Suite',
    amount: 2100,
    itemsCount: 5,
    status: 'Paid',
    dateLabel: 'Yesterday · 4:15 PM',
  },
  {
    id: '3',
    invoiceNo: '#INV-880',
    client: 'Lumière Clinic',
    product: 'Booking & CRM Module',
    amount: 690,
    itemsCount: 2,
    status: 'Pending',
    dateLabel: 'Dec 5 · 2:10 PM',
  },
  {
    id: '4',
    invoiceNo: '#INV-879',
    client: 'Aria Industry',
    product: 'AI Assistant License',
    amount: 1480,
    itemsCount: 4,
    status: 'Paid',
    dateLabel: 'Dec 4 · 11:45 AM',
  },
  {
    id: '5',
    invoiceNo: '#INV-878',
    client: 'Bicycle Store',
    product: 'Inventory Sync Add-on',
    amount: 420,
    itemsCount: 1,
    status: 'Paid',
    dateLabel: 'Dec 3 · 6:05 PM',
  },
];

export const WEEKLY_REVENUE = [
  { day: 'Mon', value: 1850, color: '#38BDF8' },
  { day: 'Tue', value: 2640, color: '#818CF8' },
  { day: 'Wed', value: 2190, color: '#34D399' },
  { day: 'Thu', value: 3420, color: '#F472B6' },
  { day: 'Fri', value: 2980, color: '#0EA5E9' },
  { day: 'Sat', value: 3150, color: '#A78BFA' },
];

export const LIVE_FEED: ActivityFeedItem[] = [
  {
    id: 'f1',
    message: 'Invoice #882 sent to Nexus Service',
    amountLabel: '$950',
    accentColor: '#0EA5E9',
  },
  {
    id: 'f2',
    message: 'Payment received · Bicycle Store',
    amountLabel: '+$420',
    accentColor: '#10B981',
  },
  {
    id: 'f3',
    message: 'AI Assistant License renewed · Aria',
    amountLabel: '+$1,480',
    accentColor: '#EC4899',
  },
];

export const AI_PROMPTS = [
  {
    id: 'p1',
    label: 'Weekly Forecast',
    color: '#0EA5E9',
    response:
      'At your current pace ($18,450 this month), you are on track to exceed the $22,500 target 4 days ahead of schedule. Thursday had the highest conversion spike (+26%).',
  },
  {
    id: 'p2',
    label: 'Draft Client Follow-up',
    color: '#EC4899',
    response:
      'Hi Lumière Clinic team! Just following up on Invoice #INV-880 ($690) for the Booking & CRM Module. Let us know if you need any adjustments before we activate your workspace.',
  },
  {
    id: 'p3',
    label: 'Top Product Insight',
    color: '#10B981',
    response:
      'SmartPOS Terminal Kit is your fastest-growing offer (+32% MoM). Bundling it with AI Assistant License increases average order value by 24%.',
  },
];
