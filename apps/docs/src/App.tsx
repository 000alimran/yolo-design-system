import { useEffect, useState, type ReactNode } from 'react';
import { Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, Eyebrow, Input } from '@yolo-ds/react';
import primitives from '@yolo-ds/tokens/primitives.json';
import semanticSource from '../../../packages/tokens/src/semantic/light.json';
import tokensPkg from '../../../packages/tokens/package.json';
import changelog from '../../../CHANGELOG.md?raw';
import { Markdown } from './Markdown';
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
          <a href="#top" className="flex items-center gap-2.5 font-medium tracking-tight">
            <span aria-hidden className="size-5 rounded-pill bg-accent shadow-glow" />
            YOLO DS
            <span className="rounded-pill border border-line px-2 py-0.5 font-mono text-xs text-fg-muted">v{tokensPkg.version}</span>
          </a>
          <nav className="ml-auto hidden gap-6 text-sm text-fg-muted md:flex">
            <a className="hover:text-fg" href="#foundations">{L(t.nav.foundations)}</a>
            <a className="hover:text-fg" href="#components">{L(t.nav.components)}</a>
            <a className="hover:text-fg" href="#changelog">{L(t.nav.changelog)}</a>
            <a className="hover:text-fg" href={REPO}>GitHub</a>
          </nav>
          <div className="ml-auto flex gap-2 md:ml-0">
            <Button variant="secondary" size="sm" onClick={() => setLang(lang === 'en' ? 'bn' : 'en')} aria-label="Switch language">
              {lang === 'en' ? 'বাংলা' : 'EN'}
            </Button>
            <Button variant="secondary" size="sm" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
              {theme === 'dark' ? 'Light' : 'Dark'}
            </Button>
          </div>
        </div>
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
          <pre className="mt-10 inline-block rounded-lg border border-line bg-surface px-5 py-3 font-mono text-sm text-fg-muted">
            pnpm add @yolo-ds/tokens @yolo-ds/react <span className="text-fg-muted/60"># coming soon to npm</span>
          </pre>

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

        <Section id="layout" title={L(t.layout)}>
          <div className="grid gap-10 md:grid-cols-3">
            <div className="space-y-2">
              {['1', '2', '3', '4', '6', '8', '12', '16', '24'].map((s) => (
                <div key={s} className="flex items-center gap-3">
                  <span className="w-16 font-mono text-xs text-fg-muted">space-{s}</span>
                  <span className="h-3 rounded-sm bg-accent" style={{ width: `var(--yolo-space-${s})` }} />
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
              {['sm', 'md', 'lg', 'glow'].map((s) => (
                <div key={s} className="text-center">
                  <div className="h-16 rounded-lg bg-surface-raised" style={{ boxShadow: `var(--yolo-shadow-${s})` }} />
                  <div className="mt-1.5 font-mono text-xs text-fg-muted">shadow-{s}</div>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* Components */}
        <Section id="components" title={L(t.components)}>
          <div className="space-y-10">
            <div>
              <h3 className="mb-4 font-mono text-sm text-fg-muted">Button</h3>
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
            </div>

            <div>
              <h3 className="mb-4 font-mono text-sm text-fg-muted">Input</h3>
              <div className="grid max-w-3xl gap-6 md:grid-cols-2">
                <Input label="Email" type="email" placeholder="you@company.com" hint="We never share your email." />
                <div lang="bn">
                  <Input label="মোবাইল নম্বর" inputMode="tel" placeholder="+৮৮০ ১৭XX-XXXXXX" hint="বাংলাদেশি নম্বর দিন" />
                </div>
                <Input label="Website" defaultValue="theyolostudio" error="Enter a full URL, e.g. https://theyolostudio.com" />
                <Input label="Disabled" disabled placeholder="Not editable" />
              </div>
            </div>

            <div>
              <h3 className="mb-4 font-mono text-sm text-fg-muted">Card · Eyebrow</h3>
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
            </div>
          </div>
        </Section>

        <Section id="changelog" title={L(t.changelog)}>
          <div className="max-w-3xl">
            <Markdown source={changelog} />
          </div>
        </Section>
      </main>

      <footer className="border-t border-line py-10">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-6 text-sm text-fg-muted">
          <span>{L(t.footer)}</span>
          <a className="hover:text-fg" href={REPO}>github.com/000alimran/yolo-design-system</a>
        </div>
      </footer>
    </div>
  );
}
