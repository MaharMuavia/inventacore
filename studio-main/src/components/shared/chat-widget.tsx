'use client';

import { Bot, MessageSquare, Send, User, X } from 'lucide-react';
import { FormEvent, useMemo, useState } from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { siteConfig } from '@/lib/site';

type Message = {
  id: string;
  role: 'assistant' | 'user';
  content: string;
};

const FAQ_ITEMS = [
  {
    question: 'What services do you offer?',
    answer:
      'We offer Data Analysis & EDA, Machine Learning Models, AI/LLM tools, Website Development, and Inventory & Sales Systems.',
  },
  {
    question: 'How can I get a custom quote?',
    answer:
      'Use the contact form in the Contact section or open the Custom Quote page. We usually reply within 24 hours.',
  },
  {
    question: 'Do you work with startups and enterprise teams?',
    answer:
      'Yes. We support startups, SMBs, and enterprise organizations with scoped project plans and practical delivery.',
  },
  {
    question: 'What is your business email?',
    answer: 'Use the Email button in the site footer to reach our team.',
  },
  {
    question: 'How fast can we start?',
    answer:
      'Most projects can start after a short discovery call. Share your requirements and we can propose a timeline quickly.',
  },
];

const INITIAL_MESSAGE: Message = {
  id: 'assistant-welcome',
  role: 'assistant',
  content:
    `Hi, I am the ${siteConfig.name} Assistant. Ask about services, pricing, or how to start your project.`,
};

function normalize(value: string): string {
  return value.trim().toLowerCase();
}

function getReply(input: string): string {
  const normalized = normalize(input);
  const directMatch = FAQ_ITEMS.find(
    item => normalize(item.question) === normalized
  );
  if (directMatch) {
    return directMatch.answer;
  }

  if (normalized.includes('service')) {
    return FAQ_ITEMS[0].answer;
  }

  if (
    normalized.includes('quote') ||
    normalized.includes('price') ||
    normalized.includes('pricing') ||
    normalized.includes('cost')
  ) {
    return FAQ_ITEMS[1].answer;
  }

  if (normalized.includes('enterprise') || normalized.includes('startup')) {
    return FAQ_ITEMS[2].answer;
  }

  if (normalized.includes('start') || normalized.includes('timeline')) {
    return FAQ_ITEMS[3].answer;
  }

  if (normalized.includes('contact') || normalized.includes('email')) {
    return 'Use the Email button in the site footer or send us a message using the contact form.';
  }

  return "I don't have a direct answer for that yet. Please use the contact form and we will follow up with details.";
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);

  const suggestedQuestions = useMemo(
    () => FAQ_ITEMS.slice(0, 3).map(item => item.question),
    []
  );

  const addExchange = (question: string) => {
    const trimmed = question.trim();
    if (!trimmed) {
      return;
    }

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: trimmed,
    };
    const assistantMessage: Message = {
      id: `assistant-${Date.now()}-${trimmed.length}`,
      role: 'assistant',
      content: getReply(trimmed),
    };

    setMessages(previous => [...previous, userMessage, assistantMessage]);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    addExchange(input);
    setInput('');
  };

  return (
    <div className="fixed bottom-20 right-3 z-50 sm:bottom-6 sm:right-6">
      {isOpen ? (
        <div className="w-[calc(100vw-1.5rem)] max-w-sm overflow-hidden rounded-xl border border-border bg-background shadow-2xl">
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <div className="flex items-center gap-2">
              <Bot className="h-4 w-4 text-primary" />
              <p className="text-sm font-semibold">{siteConfig.name} Assistant</p>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => setIsOpen(false)}
              aria-label="Close assistant"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="h-72 space-y-3 overflow-y-auto bg-muted/30 p-4">
            {messages.map(message => (
              <div
                key={message.id}
                className={`flex items-start gap-2 ${
                  message.role === 'user' ? 'justify-end' : ''
                }`}
              >
                {message.role === 'assistant' && (
                  <span className="mt-0.5 rounded-full bg-primary/10 p-1 text-primary">
                    <Bot className="h-3.5 w-3.5" />
                  </span>
                )}
                <p
                  className={`max-w-[80%] rounded-lg px-3 py-2 text-xs leading-5 sm:text-sm ${
                    message.role === 'assistant'
                      ? 'bg-background text-foreground'
                      : 'bg-primary text-primary-foreground'
                  }`}
                >
                  {message.content}
                </p>
                {message.role === 'user' && (
                  <span className="mt-0.5 rounded-full bg-secondary p-1 text-secondary-foreground">
                    <User className="h-3.5 w-3.5" />
                  </span>
                )}
              </div>
            ))}
          </div>

          <div className="border-t border-border p-3">
            <div className="mb-3 flex flex-wrap gap-2">
              {suggestedQuestions.map(question => (
                <Button
                  key={question}
                  type="button"
                  size="sm"
                  variant="secondary"
                  className="h-auto whitespace-normal px-2 py-1 text-xs"
                  onClick={() => addExchange(question)}
                >
                  {question}
                </Button>
              ))}
            </div>
            <form onSubmit={handleSubmit} className="flex gap-2">
              <Input
                value={input}
                onChange={event => setInput(event.target.value)}
                placeholder="Ask a quick question..."
                autoComplete="off"
                className="h-9"
              />
              <Button type="submit" size="icon" className="h-9 w-9" aria-label="Send message">
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
      ) : (
        <Button
          type="button"
          size="lg"
          className="h-12 rounded-full px-4 shadow-lg"
          onClick={() => setIsOpen(true)}
          aria-label="Open assistant"
        >
          <MessageSquare className="mr-2 h-5 w-5" />
          Assistant
        </Button>
      )}
    </div>
  );
}
