export type Lang = 'en' | 'bn';

export const t = {
  nav: { foundations: { en: 'Foundations', bn: 'ফাউন্ডেশন' }, components: { en: 'Components', bn: 'কম্পোনেন্ট' }, changelog: { en: 'Changelog', bn: 'চেঞ্জলগ' } },
  eyebrow: { en: 'Open source · Work in progress', bn: 'ওপেন সোর্স · কাজ চলছে' },
  heroA: { en: 'Design once. Ship in', bn: 'একবার ডিজাইন, ডেলিভারি' },
  heroAccent: { en: 'both', bn: 'দুই' },
  heroB: { en: 'languages.', bn: 'ভাষায়।' },
  lead: {
    en: 'A Bangla-first, themeable design system by The YOLO Studio — tokens, React components and guidelines for products that speak বাংলা and English.',
    bn: 'The YOLO Studio-র বানানো বাংলা-প্রথম, থিম বদলানো যায় এমন ডিজাইন সিস্টেম। বাংলা আর ইংরেজি দুই ভাষার প্রোডাক্টের জন্য টোকেন, React কম্পোনেন্ট আর গাইডলাইন।',
  },
  getStarted: { en: 'Get started', bn: 'শুরু করুন' },
  github: { en: 'View on GitHub', bn: 'GitHub-এ দেখুন' },
  principles: [
    { title: { en: 'Bangla-first', bn: 'বাংলা-প্রথম' }, body: { en: 'Line-heights, font fallbacks and tracking rules tuned for matra and যুক্তাক্ষর.', bn: 'মাত্রা আর যুক্তাক্ষরের জন্য ঠিক করা line-height, ফন্ট আর ট্র্যাকিং।' } },
    { title: { en: 'Themeable', bn: 'থিমযোগ্য' }, body: { en: 'Primitive → semantic → component tokens. Swap a brand by remapping, not rewriting.', bn: 'Primitive → Semantic → Component টোকেন। ব্র্যান্ড বদলাতে শুধু ম্যাপিং বদলান, কোড না।' } },
    { title: { en: 'Accessible', bn: 'সবার জন্য' }, body: { en: 'Text pairs checked for 4.5:1 in light and dark. Visible focus rings everywhere.', bn: 'লাইট আর ডার্ক দুই মোডে টেক্সট কনট্রাস্ট ৪.৫:১ যাচাই করা। সব জায়গায় ফোকাস রিং।' } },
  ],
  colors: { en: 'Color', bn: 'রং' },
  semantic: { en: 'Semantic tokens — use these in components. They switch with the theme.', bn: 'Semantic টোকেন — কম্পোনেন্টে এগুলোই ব্যবহার করুন, থিমের সাথে বদলায়।' },
  primitives: { en: 'Primitive palette — raw values. Never use directly in components.', bn: 'Primitive প্যালেট — কাঁচামাল। কম্পোনেন্টে সরাসরি ব্যবহার নয়।' },
  type: { en: 'Typography', bn: 'টাইপোগ্রাফি' },
  typeNote: {
    en: 'Geist for Latin, Noto Sans Bengali for বাংলা, Instrument Serif italic for the accent. Bangla text gets line-height 1.75 and zero tracking automatically via lang="bn".',
    bn: 'ইংরেজিতে Geist, বাংলায় Noto Sans Bengali, অ্যাকসেন্টে Instrument Serif italic। lang="bn" দিলেই বাংলা টেক্সট নিজে থেকে line-height ১.৭৫ আর শূন্য ট্র্যাকিং পায়।',
  },
  layout: { en: 'Space, radius & elevation', bn: 'স্পেস, রেডিয়াস ও শ্যাডো' },
  components: { en: 'Components', bn: 'কম্পোনেন্ট' },
  changelog: { en: 'Changelog', bn: 'চেঞ্জলগ' },
  footer: { en: 'MIT licensed. Built in Dhaka by The YOLO Studio.', bn: 'MIT লাইসেন্স। ঢাকা থেকে বানিয়েছে The YOLO Studio।' },
} as const;

export const pick = (v: { en: string; bn: string }, lang: Lang) => v[lang];
