import { useState } from 'react'
import {
  Badge,
  Button,
  Card,
  CardBody,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  Code,
  Dialog,
  DialogBody,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  Label,
  Link,
  Select,
  Textarea,
  useColorScheme,
} from '@mrmartineau/zui/react'
import { nextColorScheme } from '@mrmartineau/zui/utils'
import {
  ArrowRight,
  Bell,
  BookOpen,
  ChartBar,
  Gear,
  Lightning,
  Moon,
  Monitor,
  Sun,
  Users,
} from '@phosphor-icons/react'
import './App.css'

const THEME_ICONS = {
  light: <Sun weight="bold" />,
  dark: <Moon weight="bold" />,
  system: <Monitor weight="bold" />,
}

function ThemeToggle() {
  const { scheme, set } = useColorScheme()
  return (
    <Button
      variant="ghost"
      icon
      onClick={() => set(nextColorScheme(scheme))}
      aria-label="Toggle theme"
    >
      {THEME_ICONS[scheme]}
    </Button>
  )
}

const features = [
  {
    icon: <Lightning size={20} weight="fill" />,
    title: 'Lightning fast',
    description:
      'Built on modern CSS with zero runtime overhead. Styles ship as static CSS — no JavaScript required.',
    badge: { label: 'CSS-first', color: 'violet' as const },
  },
  {
    icon: <BookOpen size={20} weight="fill" />,
    title: 'Design tokens',
    description:
      'A complete token system for colour, space, type, shadow, and radius — all fluid and clamp-based.',
    badge: { label: 'Tokens', color: 'sky' as const },
  },
  {
    icon: <Users size={20} weight="fill" />,
    title: 'React & Astro',
    description:
      'Optional component wrappers for React and Astro. Use CSS classes directly or lean on typed props.',
    badge: { label: 'Components', color: 'emerald' as const },
  },
  {
    icon: <ChartBar size={20} weight="fill" />,
    title: 'Dark mode built in',
    description:
      'Every token uses light-dark() — dark mode works automatically with system preference or manual override.',
    badge: { label: 'Theming', color: 'amber' as const },
  },
]

export default function App() {
  const [dialogOpen, setDialogOpen] = useState(false)
  const [subscribed, setSubscribed] = useState(false)
  const [notifications, setNotifications] = useState(true)

  return (
    <div className="page">
      {/* Nav */}
      <header className="nav">
        <div className="nav-brand">
          <span className="nav-logo">ZUI</span>
          <Badge variant="outline" color="violet">0.2</Badge>
        </div>
        <nav className="nav-links">
          <Link href="#">Docs</Link>
          <Link href="#">Components</Link>
          <Link href="#">Tokens</Link>
        </nav>
        <div className="nav-actions">
          <ThemeToggle />
          <Button variant="outline" onClick={() => setDialogOpen(true)}>
            Get started
          </Button>
        </div>
      </header>

      {/* Hero */}
      <section className="hero">
        <Badge variant="subtle" color="violet">CSS-first UI library</Badge>
        <h1 className="hero-heading">
          Build interfaces<br />without the noise
        </h1>
        <p className="hero-sub">
          ZUI gives you design tokens, utility classes, and optional React components —
          all grounded in modern CSS.
        </p>
        <div className="flex-center gap-xs">
          <Button size="lg" onClick={() => setDialogOpen(true)}>
            Get started <ArrowRight weight="bold" />
          </Button>
          <Button size="lg" variant="outline">
            View docs
          </Button>
        </div>
      </section>

      {/* Features */}
      <section className="features">
        <div className="features-grid">
          {features.map((f) => (
            <Card key={f.title} className="feature-card">
              <CardHeader>
                <div className="feature-icon">{f.icon}</div>
                <div className="flex-center gap-xs" style={{ justifyContent: 'space-between' }}>
                  <CardTitle>{f.title}</CardTitle>
                  <Badge variant="subtle" color={f.badge.color}>{f.badge.label}</Badge>
                </div>
                <CardDescription>{f.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* Form demo */}
      <section className="form-section">
        <Card className="form-card">
          <CardHeader>
            <div className="flex-center gap-xs">
              <Bell size={18} weight="fill" />
              <CardTitle>Stay in the loop</CardTitle>
            </div>
            <CardDescription>
              Get notified about new components, token updates, and releases.
            </CardDescription>
          </CardHeader>
          <CardBody>
            {subscribed ? (
              <p className="subscribed-msg">
                <Badge variant="fill" color="green">Subscribed</Badge>
                &nbsp; You're on the list. We'll be in touch.
              </p>
            ) : (
              <form
                className="form flow"
                onSubmit={(e) => {
                  e.preventDefault()
                  setSubscribed(true)
                }}
              >
                <div className="field">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" type="text" placeholder="Ada Lovelace" required />
                </div>
                <div className="field">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="ada@example.com" required />
                </div>
                <div className="field">
                  <Label htmlFor="interest">Primary interest</Label>
                  <Select id="interest">
                    <option value="">Select one…</option>
                    <option value="react">React components</option>
                    <option value="css">CSS / tokens</option>
                    <option value="astro">Astro components</option>
                    <option value="all">Everything</option>
                  </Select>
                </div>
                <div className="field">
                  <Label htmlFor="note">Anything to add?</Label>
                  <Textarea id="note" placeholder="Feature requests, feedback…" rows={3} />
                </div>
                <Checkbox
                  name="notifications"
                  checked={notifications}
                  onChange={(e) => setNotifications((e.target as HTMLInputElement).checked)}
                >
                  Send me release notifications
                </Checkbox>
                <Button type="submit" style={{ alignSelf: 'flex-start' }}>
                  Subscribe
                </Button>
              </form>
            )}
          </CardBody>
        </Card>

        {/* Token showcase */}
        <Card className="tokens-card">
          <CardHeader>
            <div className="flex-center gap-xs">
              <Gear size={18} weight="fill" />
              <CardTitle>Design tokens</CardTitle>
            </div>
            <CardDescription>A sample of available tokens.</CardDescription>
          </CardHeader>
          <CardBody>
            <div className="token-group">
              <p className="token-label">Space</p>
              <div className="token-swatches space-swatches">
                {['2xs', 'xs', 'sm', 'md', 'lg', 'xl'].map((s) => (
                  <div
                    key={s}
                    className="space-swatch"
                    style={{ width: `var(--space-${s})`, height: `var(--space-${s})` }}
                    title={`--space-${s}`}
                  />
                ))}
              </div>
            </div>
            <div className="token-group">
              <p className="token-label">Radius</p>
              <div className="token-swatches radius-swatches">
                {['sm', 'md', 'lg', 'xl', '2xl', 'full'].map((r) => (
                  <div
                    key={r}
                    className="radius-swatch"
                    style={{ borderRadius: `var(--radius-${r})` }}
                    title={`--radius-${r}`}
                  />
                ))}
              </div>
            </div>
            <div className="token-group">
              <p className="token-label">Type scale</p>
              <div className="flow">
                {[-1, 0, 1, 2, 3].map((step) => (
                  <p key={step} style={{ fontSize: `var(--step-${step})`, margin: 0 }}>
                    <Code>--step-{step}</Code> — The quick brown fox
                  </p>
                ))}
              </div>
            </div>
          </CardBody>
          <div className="zui-card-footer">
            <Button variant="ghost" size="sm">
              View all tokens <ArrowRight weight="bold" />
            </Button>
          </div>
        </Card>
      </section>

      {/* Dialog */}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)}>
        <DialogHeader>
          <DialogTitle>Get started with ZUI</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <p style={{ marginBottom: 'var(--space-sm)' }}>Install via npm:</p>
          <Code style={{ display: 'block', padding: 'var(--space-sm)', borderRadius: 'var(--radius-md)' }}>
            npm install @mrmartineau/zui
          </Code>
          <p style={{ marginTop: 'var(--space-sm)', marginBottom: 0 }}>
            Then import the CSS and React components:
          </p>
          <Code style={{ display: 'block', padding: 'var(--space-sm)', marginTop: 'var(--space-2xs)', borderRadius: 'var(--radius-md)', whiteSpace: 'pre' }}>
{`import '@mrmartineau/zui/css'
import { Button } from '@mrmartineau/zui/react'`}
          </Code>
        </DialogBody>
        <DialogFooter>
          <Button variant="ghost" onClick={() => setDialogOpen(false)}>Close</Button>
          <Button>View docs</Button>
        </DialogFooter>
      </Dialog>
    </div>
  )
}
