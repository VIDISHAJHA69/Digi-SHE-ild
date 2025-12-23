'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Phone,
  MessageCircle,
  Globe,
  Heart,
} from 'lucide-react';

const supportResources = [
  {
    icon: Phone,
    title: 'National Suicide Prevention Lifeline',
    description: 'Provides 24/7, free and confidential support for people in distress, prevention and crisis resources for you or your loved ones.',
    contact: '988',
    contactType: 'phone',
  },
  {
    icon: MessageCircle,
    title: 'Crisis Text Line',
    description: 'Connect with a crisis counselor for free, 24/7 support. Text HOME to 741741 from anywhere in the US.',
    contact: 'Text HOME to 741741',
    contactType: 'text',
  },
  {
    icon: Phone,
    title: 'The Trevor Project',
    description: 'The leading national organization providing crisis intervention and suicide prevention services to lesbian, gay, bisexual, transgender, queer & questioning (LGBTQ) young people under 25.',
    contact: '1-866-488-7386',
    contactType: 'phone',
  },
  {
    icon: Globe,
    title: 'Cyber Civil Rights Initiative',
    description: 'A non-profit organization dedicated to providing support and resources to victims of online harassment.',
    contact: 'Visit Website',
    contactType: 'website',
    href: 'https://www.cybercivilrights.org/',
  },
  {
    icon: Globe,
    title: 'BetterHelp',
    description: 'Online portal that provides direct-to-consumer access to mental health services. Connect with a licensed therapist.',
    contact: 'Visit Website',
    contactType: 'website',
    href: 'https://www.betterhelp.com/',
  },
  {
    icon: Phone,
    title: 'AASRA',
    description: 'AASRA offers a 24x7 helpline for emotional support to those who are in distress, despair, and suicidal.',
    contact: '+91-9820466726',
    contactType: 'phone',
  },
];


export default function SupportResources() {
  return (
    <Card>
        <CardHeader>
            <CardTitle>Support Resources</CardTitle>
            <CardDescription>You are not alone. Here are some resources that can help you through this difficult time.</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {supportResources.map((resource, index) => (
        <Card key={index} className="shadow-lg flex flex-col">
            <CardContent className="p-6 flex flex-col items-start gap-4 flex-grow">
                <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-full">
                        <resource.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                        <p className="font-semibold">{resource.title}</p>
                         <p className="text-sm text-muted-foreground mt-2">{resource.description}</p>
                    </div>
                </div>
                 <div className="pt-4 mt-auto w-full text-right">
                {resource.contactType === 'website' ? (
                  <a href={resource.href} target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">
                    {resource.contact}
                  </a>
                ) : (
                  <p className="text-primary font-semibold">{resource.contact}</p>
                )}
              </div>
            </CardContent>
        </Card>
      ))}
    </CardContent>
    </Card>
  );
}
