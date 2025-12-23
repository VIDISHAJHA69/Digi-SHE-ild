
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  ShieldCheck,
  Gavel,
  HeartPulse,
  BrainCircuit,
  FilePlus2,
  FolderLock,
} from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

const featureCards = [
  {
    icon: BrainCircuit,
    title: 'AI-Driven Risk Assessment',
    description: 'Dynamically classifies risk levels and suggests safety features.',
    href: '/dashboard',
  },
  {
    icon: FilePlus2,
    title: 'Report & Legal Guidance',
    description:
      'Report abuse, get legal info, and contact support.',
    href: '/reporting',
  },
  {
    icon: FolderLock,
    title: 'Secure Evidence Vault',
    description: 'Encrypted, tamper-proof evidence storage.',
    href: '/evidence-vault',
  },
  {
    icon: ShieldCheck,
    title: 'She-Guard',
    description: 'Enhanced protection for high-risk groups.',
    href: '/she-guard',
  },
  {
    icon: HeartPulse,
    title: 'Wellness Support',
    description: 'Mental health resources and AI-driven emotional support.',
    href: '/wellness',
  },
  {
    icon: Gavel,
    title: 'Legal Guidance',
    description: 'Understand your rights and discover local resources.',
    href: '/legal-guidance'
  }
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
       <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-card px-4 sm:px-6">
         <div className="flex items-center gap-2">
            <ShieldCheck className="h-6 w-6 text-primary" />
            <span className="font-semibold text-lg">Digi SHE-ild</span>
         </div>
         <nav className="ml-auto flex items-center gap-4">
             <Link href="/dashboard">
                <Button>Go to Dashboard</Button>
            </Link>
         </nav>
       </header>

      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-secondary/20">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">
                Your Shield in the Digital World
              </div>
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
                Reclaim Your Online Safety
              </h1>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                A unified platform to combat cyber abuse and support victims
                with AI-powered tools, legal guidance, and mental health
                resources.
              </p>
              <div className="space-x-4">
                <Link href="/dashboard">
                  <Button size="lg">Get Started</Button>
                </Link>
                <Link href="/chat">
                  <Button size="lg" variant="outline">
                    Talk to Sakhi
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  A Comprehensive Safety Net
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  From proactive detection to emotional recovery, we've got you
                  covered at every step.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-6 py-12 lg:grid-cols-3 md:grid-cols-2">
              {featureCards.map((feature, index) => (
                <Link href={feature.href} key={index} className="block">
                  <Card className="h-full hover:shadow-lg transition-shadow duration-300 flex flex-col group">
                    <CardHeader>
                      <div className="flex items-center gap-4">
                         <div className="bg-primary/10 p-3 rounded-full group-hover:bg-primary/20 transition-colors">
                            <feature.icon className="w-6 h-6 text-primary" />
                        </div>
                        <CardTitle>{feature.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <CardDescription>{feature.description}</CardDescription>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

       <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">&copy; 2024 Digi SHE-ild. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Terms of Service
          </Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
