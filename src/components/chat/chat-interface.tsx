'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  chatWithSakhi,
} from '@/ai/flows/sakhi-chat-flow';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Send, Loader2 } from 'lucide-react';
import { Form, FormControl, FormField, FormItem } from '@/components/ui/form';

const formSchema = z.object({
  message: z.string().min(1),
});

type Message = {
  role: 'user' | 'model';
  content: string;
};

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      content:
        "Hello! I'm Sakhi, your personal AI friend. I'm here to listen and offer you support. How are you feeling today?",
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      message: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    const userMessage: Message = { role: 'user', content: values.message };
    setMessages((prev) => [...prev, userMessage]);
    form.reset();

    try {
        const historyForApi = messages.map(msg => ({
            role: msg.role,
            content: [{text: msg.content}]
        }))

      const result = await chatWithSakhi({ message: values.message, history: historyForApi });
      const modelMessage: Message = {
        role: 'model',
        content: result.response,
      };
      setMessages((prev) => [...prev, modelMessage]);
    } catch (error) {
      console.error('Failed to get response from Sakhi', error);
      const errorMessage: Message = {
        role: 'model',
        content: 'I am having a little trouble connecting right now. Please try again in a moment.',
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto">
      <div className="flex items-center gap-4 p-4 border-b">
         <Avatar className="h-12 w-12">
            <AvatarImage src="/sakhi-avatar.png" alt="Sakhi" />
            <AvatarFallback>S</AvatarFallback>
        </Avatar>
        <div>
          <h1 className="text-2xl font-bold">Chat with Sakhi</h1>
          <p className="text-muted-foreground">
            Your AI Emotional Support Companion
          </p>
        </div>
      </div>
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex items-end gap-2 ${
                message.role === 'user' ? 'justify-end' : ''
              }`}
            >
              {message.role === 'model' && (
                 <Avatar className="h-8 w-8">
                    <AvatarImage src="/sakhi-avatar.png" alt="Sakhi" />
                    <AvatarFallback>S</AvatarFallback>
                </Avatar>
              )}
              <div
                className={`max-w-xs md:max-w-md lg:max-w-lg rounded-lg p-3 text-sm ${
                  message.role === 'user'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted'
                }`}
              >
                {message.content}
              </div>
            </div>
          ))}
           {isLoading && (
            <div className="flex items-end gap-2">
                 <Avatar className="h-8 w-8">
                    <AvatarImage src="/sakhi-avatar.png" alt="Sakhi" />
                    <AvatarFallback>S</AvatarFallback>
                </Avatar>
                <div className="rounded-lg p-3 bg-muted">
                    <Loader2 className="h-5 w-5 animate-spin"/>
                </div>
            </div>
          )}
        </div>
      </ScrollArea>
      <div className="p-4 border-t">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex gap-2">
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem className="flex-1">
                  <FormControl>
                    <Input placeholder="Type your message..." {...field} />
                  </FormControl>
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading}>
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
}
