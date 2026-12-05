import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  Eyebrow,
  Input,
  Modal,
  ModalClose,
  ModalContent,
  ModalFooter,
  ModalTrigger,
  Select,
  SelectItem,
  Toaster,
  toast,
} from '@yolo-ds/react';
import primitives from '@yolo-ds/tokens/primitives.json';
import semanticSource from '../../../packages/tokens/src/semantic/light.json';
import tokensPkg from '../../../packages/tokens/package.json';
import changelog from '../../../CHANGELOG.md?raw';
import { Markdown } from './Markdown';
import { CodeBlock, PropsTable } from './CodeBlock';
import { pick, t, type Lang } from './i18n';

const REPO = 'https://github.com/000alimran/yolo-design-system';

type Semantic = Record<string, { $value?: string; $description?: string }>;
const semantic = Object.entries(semanticSource.color as unknown as Semantic).filter(([k]) => !k.startsWith('$'));

const palettes = ['neutral', 'plum', 'violet', 'green', 'amber', 'red', 'blue'].map((name) => ({
  name,
  steps: Object.entries(primitives as unknown as Record<string, string>)
    .filter(([k]) => k.startsWith(`yolo-color-${name}-`))
    .map(([k, v]) => ({ step: k.replace(`yolo-color-${name}-`, ''), value: v })),
}));

const typeScale = [
  { token: '7xl', en: 'Display', bn: 'ডিসপ্লে' },
  { token: '5xl', en: 'Heading one', bn: 'প্রধান শিরোনাম' },
  { token: '3xl', en: 'Heading two', bn: 'দ্বিতীয় শিরোনাম' },
  { token: 'xl', en: 'Heading three', bn: 'তৃতীয় শিরোনাম' },
  { token: 'base', en: 'Body text that reads comfortably.', bn: 'আরামে পড়া যায় এমন মূল লেখা — যুক্তাক্ষর: ক্ষ, ঞ্জ, ন্ত্র।' },
  { token: 'sm', en: 'Small text and captions', bn: 'ছোট লেখা ও ক্যাপশন' },
];

// A client theme is just component-token overrides on a wrapper (see the Theming section).
const clientTheme = {
  '--yolo-button-radius': 'var(--yolo-radius-md)',
  '--yolo-button-accent-bg': '#0f766e',
  '--yolo-button-accent-bg-hover': '#115e59',
  '--yolo-input-radius': 'var(--yolo-radius-sm)',
  '--yolo-input-border-focus': '#0f766e',
  '--yolo-card-radius': 'var(--yolo-radius-lg)',
} as CSSProperties;

const sizeClass: Record<string, string> = { '7xl': 'text-7xl', '5xl': 'text-5xl', '3xl': 'text-3xl', xl: 'text-xl', base: 'text-base', sm: 'text-sm' };

function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-line py-20">
      <h2 className="mb-3 text-3xl font-medium tracking-tight">{title}</h2>
      {intro && <p className="mb-10 max-w-2xl text-fg-muted">{intro}</p>}
      {children}
    </section>
  );
}

export function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [theme, setTheme] = useState<'dark' | 'light'>(() => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'));
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('yolo-theme', theme); } catch { /* storage unavailable */ }
  }, [theme]);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  const L = (v: { en: string; bn: string }) => pick(v, lang);

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 border-b border-line bg-canvas/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-6">
          <a href="#top" className="flex shrink-0 items-center gap-2.5 font-medium tracking-tight whitespace-nowrap">
            <img src="/yolo-mark-light.png" alt="" className="hidden h-7 w-auto dark:block" />
            <img src="/yolo-mark-plum.png" alt="" className="h-7 w-auto dark:hidden" />
            YOLO DS
            <span className="hidden rounded-pill border border-line px-2 py-0.5 font-mono text-xs text-fg-muted sm:inline">v{tokensPkg.version}</span>
          </a>
          <nav className="ml-auto hidden gap-6 text-sm text-fg-muted md:flex">
            <a className="hover:text-fg" href="#foundations">{L(t.nav.foundations)}</a>
            <a className="hover:text-fg" href="#components">{L(t.nav.components)}</a>
            <a className="hover:text-fg" href="#theming">{L(t.nav.theming)}</a>
            <a className="hover:text-fg" href="#changelog">{L(t.nav.changelog)}</a>
            <a className="hover:text-fg" href={REPO}>GitHub</a>
          </nav>
          <div className="ml-auto flex gap-2 md:ml-0">
            <Button variant="secondary" size="sm" onClick={() => setLang(lang === 'en' ? 'bn' : 'en')} aria-label="Switch language">
              {lang === 'en' ? 'বাংলা' : 'EN'}
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {theme === 'dark' ? '☀ Light' : '☾ Dark'}
            </Button>
          </div>
        </div>
        {/* Mobile nav */}
        <nav className="flex gap-5 overflow-x-auto border-t border-line px-6 py-2.5 text-sm whitespace-nowrap text-fg-muted md:hidden">
          <a className="hover:text-fg" href="#foundations">{L(t.nav.foundations)}</a>
          <a className="hover:text-fg" href="#components">{L(t.nav.components)}</a>
          <a className="hover:text-fg" href="#theming">{L(t.nav.theming)}</a>
          <a className="hover:text-fg" href="#changelog">{L(t.nav.changelog)}</a>
          <a className="hover:text-fg" href={REPO}>GitHub</a>
        </nav>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-6">
        {/* Hero */}
        <div className="aurora -mx-6 px-6 pt-24 pb-20">
          <Eyebrow>{L(t.eyebrow)}</Eyebrow>
          <h1 className="mt-6 max-w-4xl text-5xl font-medium leading-tight tracking-tighter md:text-7xl">
            {L(t.heroA)} <em className="yolo-accent">{L(t.heroAccent)}</em> {L(t.heroB)}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-fg-muted">{L(t.lead)}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button size="lg" onClick={() => document.getElementById('foundations')?.scrollIntoView({ behavior: 'smooth' })}>
              {L(t.getStarted)}
            </Button>
            <Button size="lg" variant="secondary" onClick={() => window.open(REPO, '_blank')}>
              {L(t.github)}
            </Button>
          </div>
          <div className="mt-10 max-w-2xl">
            <p className="mb-2 text-sm text-fg-muted">{L(t.install)}</p>
            <CodeBlock code={`git clone https://github.com/000alimran/yolo-design-system.git\ncd yolo-design-system && pnpm install && pnpm dev`} />
          </div>

          <div className="mt-16 grid gap-4 md:grid-cols-3">
            {t.principles.map((p) => (
              <Card key={p.title.en}>
                <CardHeader>
                  <CardTitle>{L(p.title)}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-fg-muted">{L(p.body)}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Foundations */}
        <div id="foundations" />
        <Section id="color" title={L(t.colors)} intro={L(t.semantic)}>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {semantic.map(([name, tok]) => (
              <div key={name} className="flex items-center gap-4 rounded-lg border border-line p-3">
                <span className="size-12 shrink-0 rounded-md border border-line" style={{ background: `var(--yolo-color-${name})` }} />
                <div className="min-w-0">
                  <div className="font-mono text-sm">{name}</div>
                  <div className="truncate text-xs text-fg-muted" title={tok.$description}>{tok.$description}</div>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-14 mb-6 max-w-2xl text-fg-muted">{L(t.primitives)}</p>
          <div className="space-y-5">
            {palettes.map((p) => (
              <div key={p.name}>
                <div className="mb-2 font-mono text-sm text-fg-muted">{p.name}</div>
                <div className="grid grid-cols-6 gap-1.5 sm:grid-cols-11">
                  {p.steps.map((s) => (
                    <div key={s.step}>
                      <div className="h-12 rounded-sm border border-line" style={{ background: s.value }} />
                      <div className="mt-1 font-mono text-[11px] text-fg-muted">{s.step}</div>
                      <div className="font-mono text-[10px] text-fg-muted/70">{s.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="type" title={L(t.type)} intro={L(t.typeNote)}>
          <div className="divide-y divide-line rounded-xl border border-line">
            {typeScale.map((row) => (
              <div key={row.token} className="grid gap-4 p-5 md:grid-cols-[6rem_1fr_1fr] md:items-baseline">
                <div className="font-mono text-xs text-fg-muted">text-{row.token}</div>
                <div lang="en" className={`${sizeClass[row.token]} font-medium tracking-tight`}>{row.en}</div>
                <div lang="bn" className={`${sizeClass[row.token]} font-medium`}>{row.bn}</div>
              </div>
            ))}
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <Card>
              <CardContent>
                <div className="mb-3 font-mono text-xs text-fg-muted">.yolo-accent</div>
                <p lang="en" className="text-4xl font-medium tracking-tighter">
                  Small team, <em className="yolo-accent">big</em> results.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent>
                <div className="mb-3 font-mono text-xs text-fg-muted">lang="bn"</div>
                <p lang="bn" className="text-4xl font-medium">
                  ছোট টিম, <em className="yolo-accent">বড়</em> ফলাফল।
                </p>
              </CardContent>
            </Card>
          </div>
        </Section>

        <Section id="layout" title={L(t.layout)} intro={L(t.layoutNote)}>
          <div className="grid gap-10 md:grid-cols-3">
            <div className="space-y-2">
              {['1', '2', '3', '4', '6', '8', '12', '16', '24'].map((s) => (
                <div key={s} className="flex items-center gap-3">
                  <span className="w-16 font-mono text-xs text-fg-muted">space-{s}</span>
                  <span className="h-3 rounded-sm bg-accent" style={{ width: `var(--yolo-space-${s})` }} />
                  <span className="font-mono text-xs text-fg-muted">{Number(s) * 4}px</span>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-3">
              {['sm', 'md', 'lg', 'xl', '2xl', 'pill'].map((r) => (
                <div key={r} className="text-center">
                  <div className="h-16 border border-line-strong bg-surface" style={{ borderRadius: `var(--yolo-radius-${r})` }} />
                  <div className="mt-1.5 font-mono text-xs text-fg-muted">{r}</div>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-4">
              {['elevation-1', 'elevation-2', 'elevation-3', 'glow'].map((s) => (
                <div key={s} className="text-center">
                  <div
                    className="h-16 rounded-lg border border-line bg-surface-raised"
                    style={{ boxShadow: `var(--yolo-${s === 'glow' ? 'shadow-glow' : s})` }}
                  />
                  <div className="mt-1.5 font-mono text-xs text-fg-muted">{s === 'glow' ? 'shadow-glow' : s}</div>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* Components */}
        <Section id="components" title={L(t.components)} intro={L(t.componentsNote)}>
          <div className="space-y-16">
            <div>
              <h3 className="mb-4 text-xl font-medium">Button</h3>
              <div className="flex flex-wrap items-center gap-3">
                <Button>Primary</Button>
                <Button variant="accent">Accent</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="danger">Delete</Button>
                <Button variant="accent" loading={loading} onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 1500); }}>
                  {loading ? 'Saving…' : 'Click to load'}
                </Button>
                <Button disabled>Disabled</Button>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <Button size="sm">Small</Button>
                <Button size="md">Medium</Button>
                <Button size="lg">Large</Button>
                <Button lang="bn" variant="accent" size="lg">অ্যাপয়েন্টমেন্ট নিন</Button>
              </div>
              <CodeBlock
                className="mt-6"
                code={`import { Button } from '@yolo-ds/react';

<Button>Get started</Button>
<Button variant="accent" size="lg">Book a call</Button>
<Button variant="secondary" loading>Saving…</Button>
<Button lang="bn" variant="accent">অ্যাপয়েন্টমেন্ট নিন</Button>`}
              />
              <div className="mt-4">
                <PropsTable
                  rows={[
                    ['variant', "'primary' | 'accent' | 'secondary' | 'ghost' | 'danger'", "'primary'", 'Primary is ink on ground — one per view. Accent is the brand plum.'],
                    ['size', "'sm' | 'md' | 'lg' | 'icon'", "'md'", '36 / 44 / 52px, shared with Input.'],
                    ['loading', 'boolean', 'false', 'Shows a spinner, disables the button, sets aria-busy.'],
                    ['…props', 'ButtonHTMLAttributes', '', 'Any native <button> prop. type defaults to "button".'],
                  ]}
                />
              </div>
            </div>

            <div>
              <h3 className="mb-4 text-xl font-medium">Input</h3>
              <div className="grid max-w-3xl gap-6 md:grid-cols-2">
                <Input label="Email" type="email" placeholder="you@company.com" hint="We never share your email." />
                <div lang="bn">
                  <Input label="মোবাইল নম্বর" inputMode="tel" placeholder="+৮৮০ ১৭XX-XXXXXX" hint="বাংলাদেশি নম্বর দিন" />
                </div>
                <Input label="Website" defaultValue="theyolostudio" error="Enter a full URL, e.g. https://theyolostudio.com" />
                <Input label="Disabled" disabled placeholder="Not editable" />
              </div>
              <div className="mt-6 flex max-w-xl items-end gap-3">
                <Input label="Newsletter" placeholder="you@company.com" containerClassName="flex-1" />
                <Button variant="accent">Subscribe</Button>
              </div>
              <CodeBlock
                className="mt-6"
                code={`import { Input } from '@yolo-ds/react';

<Input label="Email" type="email" hint="We never share your email." />
<Input label="Website" error="Enter a full URL" />

{/* Bangla: put lang="bn" on a wrapper — size, line-height and tracking adjust automatically */}
<div lang="bn">
  <Input label="মোবাইল নম্বর" inputMode="tel" />
</div>`}
              />
              <div className="mt-4">
                <PropsTable
                  rows={[
                    ['label', 'ReactNode', '', 'Visible label, linked to the input. Always provide one.'],
                    ['hint', 'ReactNode', '', 'Helper text under the field.'],
                    ['error', 'ReactNode', '', 'Error text. Sets aria-invalid and is announced to screen readers.'],
                    ['containerClassName', 'string', '', 'Class for the wrapper; className goes to the <input>.'],
                  ]}
                />
              </div>
            </div>

            <div>
              <h3 className="mb-4 text-xl font-medium">Card · Eyebrow</h3>
              <div className="grid gap-4 md:grid-cols-2">
                <Card interactive>
                  <CardHeader>
                    <Eyebrow className="self-start">Case study</Eyebrow>
                    <CardTitle className="mt-3">Clinic website relaunch</CardTitle>
                    <CardDescription>Brand, website and Meta ads in one sprint.</CardDescription>
                  </CardHeader>
                  <CardContent />
                  <CardFooter>
                    <Button size="sm">Read case</Button>
                    <Button size="sm" variant="ghost">Share</Button>
                  </CardFooter>
                </Card>
                <Card interactive lang="bn">
                  <CardHeader>
                    <Eyebrow className="self-start">কেস স্টাডি</Eyebrow>
                    <CardTitle className="mt-3">ক্লিনিকের নতুন ওয়েবসাইট</CardTitle>
                    <CardDescription>এক স্প্রিন্টে ব্র্যান্ড, ওয়েবসাইট আর মেটা অ্যাড।</CardDescription>
                  </CardHeader>
                  <CardContent />
                  <CardFooter>
                    <Button size="sm">বিস্তারিত পড়ুন</Button>
                    <Button size="sm" variant="ghost">শেয়ার</Button>
                  </CardFooter>
                </Card>
              </div>
              <CodeBlock
                className="mt-6"
                code={`import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, Eyebrow, Button } from '@yolo-ds/react';

<Card interactive>
  <CardHeader>
    <Eyebrow className="self-start">Case study</Eyebrow>
    <CardTitle>Clinic website relaunch</CardTitle>
    <CardDescription>Brand, website and Meta ads in one sprint.</CardDescription>
  </CardHeader>
  <CardContent>…</CardContent>
  <CardFooter><Button size="sm">Read case</Button></CardFooter>
</Card>`}
              />
              <div className="mt-4">
                <PropsTable
                  rows={[
                    ['Card interactive', 'boolean', 'false', 'Lifts and raises elevation on hover. Use for clickable cards.'],
                    ['Eyebrow dot', 'boolean', 'true', 'Shows the orchid dot. Latin text is uppercased; Bangla is not.'],
                  ]}
                />
              </div>
            </div>

            <div>
              <h3 className="mb-4 text-xl font-medium">Select</h3>
              <div className="grid max-w-3xl gap-6 md:grid-cols-2">
                <Select label="Service" placeholder="Choose a service" hint="We reply within one working day.">
                  <SelectItem value="brand">Branding</SelectItem>
                  <SelectItem value="web">Website</SelectItem>
                  <SelectItem value="ads">Meta ads</SelectItem>
                  <SelectItem value="shopify">Shopify store</SelectItem>
                </Select>
                <div lang="bn">
                  <Select label="জেলা" placeholder="জেলা বেছে নিন">
                    <SelectItem value="dhaka">ঢাকা</SelectItem>
                    <SelectItem value="chattogram">চট্টগ্রাম</SelectItem>
                    <SelectItem value="khulna">খুলনা</SelectItem>
                    <SelectItem value="satkhira">সাতক্ষীরা</SelectItem>
                  </Select>
                </div>
                <Select label="Budget" placeholder="Pick a range" error="Please choose a budget.">
                  <SelectItem value="s">Small</SelectItem>
                  <SelectItem value="m">Medium</SelectItem>
                  <SelectItem value="l">Large</SelectItem>
                </Select>
                <Select label="Disabled" placeholder="Not available" disabled>
                  <SelectItem value="x">—</SelectItem>
                </Select>
              </div>
              <CodeBlock
                className="mt-6"
                code={`import { Select, SelectItem } from '@yolo-ds/react';

<Select label="Service" placeholder="Choose a service" value={service} onValueChange={setService}>
  <SelectItem value="brand">Branding</SelectItem>
  <SelectItem value="web">Website</SelectItem>
</Select>

{/* The menu renders under <body> but picks up lang="bn" from the trigger automatically */}
<div lang="bn">
  <Select label="জেলা" placeholder="জেলা বেছে নিন">…</Select>
</div>`}
              />
              <div className="mt-4">
                <PropsTable
                  rows={[
                    ['label · hint · error', 'ReactNode', '', 'Same as Input. The label is linked to the trigger.'],
                    ['placeholder', 'ReactNode', '', 'Shown until a value is picked.'],
                    ['value · onValueChange', 'string · (v) => void', '', 'Controlled use. Or defaultValue for uncontrolled.'],
                    ['name · required · disabled', '', '', 'Native form behaviour: works inside a <form>.'],
                    ['SelectGroup · SelectLabel · SelectSeparator', '', '', 'Group long option lists.'],
                  ]}
                />
              </div>
            </div>

            <div>
              <h3 className="mb-4 text-xl font-medium">Checkbox</h3>
              <div className="grid max-w-3xl gap-5 md:grid-cols-2">
                <Checkbox label="Send me the monthly design notes" defaultChecked />
                <Checkbox label="Select all" checked="indeterminate" hint="Some items are selected." />
                <div lang="bn">
                  <Checkbox label="আমি শর্তাবলী পড়েছি ও মেনে নিচ্ছি" />
                </div>
                <Checkbox label="I accept the terms" error="You need to accept the terms to continue." />
                <Checkbox label="Disabled option" disabled />
              </div>
              <CodeBlock
                className="mt-6"
                code={`import { Checkbox } from '@yolo-ds/react';

<Checkbox label="Send me the monthly design notes" checked={on} onCheckedChange={setOn} />
<Checkbox label="Select all" checked="indeterminate" />
<Checkbox label="I accept the terms" error="You need to accept the terms." />`}
              />
              <div className="mt-4">
                <PropsTable
                  rows={[
                    ['label · hint · error', 'ReactNode', '', 'Clicking the label toggles the box.'],
                    ['checked', "boolean | 'indeterminate'", '', 'Controlled state. Or defaultChecked.'],
                    ['onCheckedChange', "(checked: boolean | 'indeterminate') => void", '', 'Called on toggle.'],
                    ['name · value · required · disabled', '', '', 'Native form behaviour.'],
                  ]}
                />
              </div>
            </div>

            <div>
              <h3 className="mb-4 text-xl font-medium">Modal</h3>
              <div className="flex flex-wrap gap-3">
                <Modal>
                  <ModalTrigger asChild>
                    <Button variant="accent">Book a call</Button>
                  </ModalTrigger>
                  <ModalContent title="Book a discovery call" description="30 minutes, free. We'll reply with a time that works.">
                    <div className="flex flex-col gap-4">
                      <Input label="Your name" placeholder="Full name" />
                      <Input label="Email" type="email" placeholder="you@company.com" />
                    </div>
                    <ModalFooter>
                      <ModalClose asChild>
                        <Button variant="secondary">Cancel</Button>
                      </ModalClose>
                      <ModalClose asChild>
                        <Button variant="accent" onClick={() => toast({ title: 'Request sent', description: "We'll email you within a day.", variant: 'success' })}>
                          Send request
                        </Button>
                      </ModalClose>
                    </ModalFooter>
                  </ModalContent>
                </Modal>
                <Modal>
                  <ModalTrigger asChild>
                    <Button lang="bn" variant="secondary">বাংলায় মোডাল</Button>
                  </ModalTrigger>
                  <ModalContent lang="bn" size="sm" closeLabel="বন্ধ করুন" title="প্রজেক্ট মুছে ফেলবেন?" description="এটা আর ফেরত আনা যাবে না।">
                    <ModalFooter>
                      <ModalClose asChild>
                        <Button variant="secondary">বাতিল</Button>
                      </ModalClose>
                      <ModalClose asChild>
                        <Button variant="danger">মুছে ফেলুন</Button>
                      </ModalClose>
                    </ModalFooter>
                  </ModalContent>
                </Modal>
              </div>
              <CodeBlock
                className="mt-6"
                code={`import { Modal, ModalTrigger, ModalContent, ModalFooter, ModalClose, Button } from '@yolo-ds/react';

<Modal>
  <ModalTrigger asChild><Button variant="accent">Book a call</Button></ModalTrigger>
  <ModalContent title="Book a discovery call" description="30 minutes, free.">
    …form…
    <ModalFooter>
      <ModalClose asChild><Button variant="secondary">Cancel</Button></ModalClose>
      <Button variant="accent" onClick={submit}>Send request</Button>
    </ModalFooter>
  </ModalContent>
</Modal>`}
              />
              <div className="mt-4">
                <PropsTable
                  rows={[
                    ['Modal open · onOpenChange', 'boolean · (open) => void', '', 'Controlled use. Or use a ModalTrigger.'],
                    ['title', 'ReactNode', 'required', 'Announced when the modal opens.'],
                    ['description', 'ReactNode', '', 'Line under the title, also announced.'],
                    ['size', "'sm' | 'md' | 'lg'", "'md'", '384 / 512 / 704px wide; full width minus 16px on phones.'],
                    ['lang · closeLabel', 'string', "'Close'", 'The modal renders under <body>: pass lang="bn" and a Bangla close label for Bangla screens.'],
                  ]}
                />
              </div>
              <p className="mt-3 text-sm text-fg-muted">Focus moves into the modal and back to the trigger on close; Esc and the overlay close it; the page behind can't scroll.</p>
            </div>

            <div>
              <h3 className="mb-4 text-xl font-medium">Toast</h3>
              <div className="flex flex-wrap gap-3">
                <Button variant="secondary" onClick={() => toast({ title: 'Changes saved' })}>Default</Button>
                <Button variant="secondary" onClick={() => toast({ title: 'Invoice sent', description: 'The client will get it by email.', variant: 'success' })}>
                  Success
                </Button>
                <Button
                  variant="secondary"
                  onClick={() =>
                    toast({
                      title: 'Upload failed',
                      description: 'The file is larger than 10 MB.',
                      variant: 'danger',
                      action: { label: 'Try again', altText: 'Upload the file again', onClick: () => toast({ title: 'Retrying…' }) },
                    })
                  }
                >
                  Danger + action
                </Button>
                <Button lang="bn" variant="secondary" onClick={() => toast({ title: 'সংরক্ষণ হয়েছে', description: 'আপনার পরিবর্তনগুলো সেভ করা হয়েছে।', variant: 'success' })}>
                  বাংলা টোস্ট
                </Button>
              </div>
              <CodeBlock
                className="mt-6"
                code={`import { Toaster, toast } from '@yolo-ds/react';

// once, near the app root (lang="bn" for a Bangla app)
<Toaster />

// anywhere — even outside React components
toast({ title: 'Invoice sent', description: 'The client will get it by email.', variant: 'success' });
toast({
  title: 'Upload failed',
  variant: 'danger',
  action: { label: 'Try again', altText: 'Upload the file again', onClick: retry },
});`}
              />
              <div className="mt-4">
                <PropsTable
                  rows={[
                    ['title · description', 'ReactNode', '', 'Keep the title to a few words.'],
                    ['variant', "'default' | 'success' | 'danger'", "'default'", 'Colors the dot. Danger is announced immediately and stays 8s.'],
                    ['action', '{ label, altText, onClick }', '', 'One action at most. altText explains it to screen readers.'],
                    ['duration', 'number (ms)', '5000', 'Hovering or focusing a toast pauses the timer.'],
                    ['toast.dismiss(id)', '(id: string) => void', '', 'Close early. toast() returns the id.'],
                  ]}
                />
              </div>
              <p className="mt-3 text-sm text-fg-muted">At most three toasts at once, bottom-right (full width on phones). Swipe right to dismiss; F8 jumps to them from the keyboard.</p>
            </div>
          </div>
        </Section>

        <Section id="theming" title={L(t.theming)} intro={L(t.themingNote)}>
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardContent className="space-y-4">
                <div className="font-mono text-xs text-fg-muted">{L(t.yoloTheme)}</div>
                <div className="flex flex-wrap gap-3">
                  <Button variant="accent">Book a call</Button>
                  <Button variant="secondary">Learn more</Button>
                </div>
                <Input label="Email" placeholder="you@company.com" />
              </CardContent>
            </Card>
            <div style={clientTheme}>
              <Card>
                <CardContent className="space-y-4">
                  <div className="font-mono text-xs text-fg-muted">{L(t.clientTheme)}</div>
                  <div className="flex flex-wrap gap-3">
                    <Button variant="accent">Book a call</Button>
                    <Button variant="secondary">Learn more</Button>
                  </div>
                  <Input label="Email" placeholder="you@company.com" />
                </CardContent>
              </Card>
            </div>
          </div>
          <CodeBlock
            className="mt-6"
            code={`/* client-theme.css — override component tokens, keep every component as is */
.theme-clinic {
  --yolo-button-radius: var(--yolo-radius-md);
  --yolo-button-accent-bg: #0f766e;        /* teal — white text 5.5:1 */
  --yolo-button-accent-bg-hover: #115e59;
  --yolo-input-radius: var(--yolo-radius-sm);
  --yolo-input-border-focus: #0f766e;
  --yolo-card-radius: var(--yolo-radius-lg);
}`}
          />
        </Section>

        <Section id="changelog" title={L(t.changelog)}>
          <div className="max-w-3xl">
            <Markdown source={changelog} />
          </div>
        </Section>
      </main>

      <Toaster lang={lang} closeLabel={lang === 'bn' ? 'বন্ধ করুন' : 'Close'} label={lang === 'bn' ? 'বিজ্ঞপ্তি' : 'Notification'} />

      <footer className="border-t border-line py-10">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-6 text-sm text-fg-muted">
          <span>{L(t.footer)}</span>
          <a className="hover:text-fg" href={REPO}>github.com/000alimran/yolo-design-system</a>
        </div>
      </footer>
    </div>
  );
}
