'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Bot, Loader2, User } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { aiDataAnalystDemo } from '@/ai/flows/ai-data-analyst-demo';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';

const formSchema = z.object({
  query: z.string().min(10, {
    message: 'Please enter a query of at least 10 characters.',
  }),
});

type FormValues = z.infer<typeof formSchema>;

export default function AiAnalystDemo() {
  const [history, setHistory] = useState<
    { role: 'user' | 'assistant'; content: string }[]
  >([]);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { query: '' },
  });

  const onSubmit = async (data: FormValues) => {
    setIsLoading(true);
    const userMessage = { role: 'user' as const, content: data.query };
    setHistory(prev => [...prev, userMessage]);
    form.reset();

    try {
      const result = await aiDataAnalystDemo({ query: data.query });
      const assistantMessage = {
        role: 'assistant' as const,
        content: result.answer,
      };
      setHistory(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('AI Data Analyst Error:', error);
      const errorMessage = {
        role: 'assistant' as const,
        content: 'Sorry, I encountered an error. Please try again.',
      };
      setHistory(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="py-20 sm:py-32">
      <div className="container mx-auto px-4">
        <Card className="max-w-3xl mx-auto">
          <CardHeader className="text-center">
            <CardTitle className="font-headline text-3xl sm:text-4xl">
              AI Data Analyst Demo
            </CardTitle>
            <CardDescription className="mt-2 text-lg">
              Ask a question about our sample sales data and watch the AI turn raw numbers into real insights.
            </CardDescription>
            <div className="text-sm text-muted-foreground pt-2">
              Try asking: "What was the total revenue?" or "Which product sold the most units?"
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-80 overflow-y-auto rounded-md border bg-muted/50 p-4 space-y-4">
              {history.length === 0 && (
                <div className="flex h-full items-center justify-center text-muted-foreground">
                  <p>Your conversation will appear here.</p>
                </div>
              )}
              {history.map((message, index) => (
                <div
                  key={index}
                  className={`flex items-start gap-3 ${
                    message.role === 'user' ? 'justify-end' : ''
                  }`}
                >
                  {message.role === 'assistant' && (
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
                      <Bot size={20} />
                    </div>
                  )}
                  <div
                    className={`max-w-[75%] rounded-lg p-3 text-sm ${
                      message.role === 'user'
                        ? 'bg-primary/90 text-primary-foreground'
                        : 'bg-background'
                    }`}
                  >
                    {message.content}
                  </div>
                  {message.role === 'user' && (
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center">
                      <User size={20} />
                    </div>
                  )}
                </div>
              ))}
              {isLoading && (
                 <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
                      <Bot size={20} />
                    </div>
                    <div className="max-w-[75%] rounded-lg p-3 text-sm bg-background flex items-center">
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Thinking...
                    </div>
                 </div>
              )}
            </div>
          </CardContent>
          <CardFooter>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="w-full space-y-4"
              >
                <FormField
                  control={form.control}
                  name="query"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <div className="relative">
                          <Input
                            placeholder="e.g., 'What is the total revenue in Electronics?'"
                            autoComplete="off"
                            {...field}
                          />
                          <Button
                            type="submit"
                            size="sm"
                            className="absolute right-1 top-1/2 -translate-y-1/2 h-8"
                            disabled={isLoading}
                          >
                            {isLoading ? 'Asking...' : 'Ask'}
                          </Button>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </form>
            </Form>
          </CardFooter>
        </Card>
      </div>
    </section>
  );
}
