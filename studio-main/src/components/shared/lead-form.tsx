'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { sendMessage } from '@/lib/sendMessage';
import {
  subscribeToMessageInserts,
  unsubscribeFromMessageInserts,
} from '@/lib/realtimeMessages';

const formSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  email: z.string().email('Please enter a valid email address.'),
  phone: z.string().optional(),
  company: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters.'),
  projectType: z.string().optional(),
  budget: z.string().optional(),
  role: z.string().optional(),
  contactMethod: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

type LeadFormProps = {
  source: string;
  formFields: (keyof FormValues)[];
  buttonText: string;
  successMessage: string;
};

const extraFieldLabels: Array<{
  key: Exclude<keyof FormValues, 'name' | 'email' | 'message'>;
  label: string;
}> = [
  { key: 'phone', label: 'Phone' },
  { key: 'company', label: 'Company' },
  { key: 'projectType', label: 'Project Type' },
  { key: 'budget', label: 'Budget' },
  { key: 'role', label: 'Role' },
  { key: 'contactMethod', label: 'Contact Method' },
];

function buildMessageBody(source: string, data: FormValues): string {
  const details = extraFieldLabels
    .map(({ key, label }) => {
      const value = data[key];
      if (!value) {
        return null;
      }

      return `${label}: ${value}`;
    })
    .filter(Boolean) as string[];

  const sections: string[] = [data.message.trim()];
  const metadata = [`Source: ${source}`, ...details];
  if (metadata.length > 0) {
    sections.push(`---\n${metadata.join('\n')}`);
  }

  return sections.join('\n\n');
}

const fieldComponents = {
  name: (
    <FormField
      name="name"
      render={({ field }) => (
        <FormItem>
          <FormLabel>Full Name</FormLabel>
          <FormControl>
            <Input placeholder="Your full name" {...field} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  ),
  email: (
    <FormField
      name="email"
      render={({ field }) => (
        <FormItem>
          <FormLabel>Email Address</FormLabel>
          <FormControl>
            <Input type="email" placeholder="you@example.com" {...field} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  ),
  phone: (
    <FormField
      name="phone"
      render={({ field }) => (
        <FormItem>
          <FormLabel>WhatsApp Number</FormLabel>
          <FormControl>
            <Input placeholder="Your WhatsApp number (optional)" {...field} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  ),
  company: (
    <FormField
      name="company"
      render={({ field }) => (
        <FormItem>
          <FormLabel>Company Name (Optional)</FormLabel>
          <FormControl>
            <Input placeholder="Your company's name" {...field} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  ),
  message: (
    <FormField
      name="message"
      render={({ field }) => (
        <FormItem>
          <FormLabel>Message / Project Description</FormLabel>
          <FormControl>
            <Textarea
              placeholder="Tell us about your project..."
              className="min-h-[150px]"
              {...field}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  ),
  projectType: (
    <FormField
      name="projectType"
      render={({ field }) => (
        <FormItem>
          <FormLabel>Project Type</FormLabel>
          <Select onValueChange={field.onChange} defaultValue={field.value}>
            <FormControl>
              <SelectTrigger>
                <SelectValue placeholder="Select project type" />
              </SelectTrigger>
            </FormControl>
            <SelectContent>
              <SelectItem value="ai-agent">AI Agent Development</SelectItem>
              <SelectItem value="generative-ai">Generative AI & LLM App</SelectItem>
              <SelectItem value="machine-learning">Machine Learning Model</SelectItem>
              <SelectItem value="data-engineering">Data Engineering & Pipelines</SelectItem>
              <SelectItem value="analytics-platform">Analytics Platform / BI</SelectItem>
              <SelectItem value="ai-automation">AI Workflow Automation</SelectItem>
              <SelectItem value="custom-software">Custom AI Software</SelectItem>
              <SelectItem value="consultation">Technical AI Strategy & Feasibility</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
          <FormMessage />
        </FormItem>
      )}
    />
  ),
  budget: (
    <FormField
      name="budget"
      render={({ field }) => (
        <FormItem>
          <FormLabel>Estimated Budget (Optional)</FormLabel>
          <Select onValueChange={field.onChange} defaultValue={field.value}>
            <FormControl>
              <SelectTrigger>
                <SelectValue placeholder="Select your budget range" />
              </SelectTrigger>
            </FormControl>
            <SelectContent>
              <SelectItem value="<5k">Discovery / Prototype (&lt; $5,000)</SelectItem>
              <SelectItem value="5k-15k">MVP Development ($5,000 - $15,000)</SelectItem>
              <SelectItem value="15k-35k">Production AI System ($15,000 - $35,000)</SelectItem>
              <SelectItem value=">35k">Enterprise Partnership ($35,000+)</SelectItem>
            </SelectContent>
          </Select>
          <FormMessage />
        </FormItem>
      )}
    />
  ),
  role: (
    <FormField
      name="role"
      render={({ field }) => (
        <FormItem>
          <FormLabel>Your Role</FormLabel>
          <Select onValueChange={field.onChange} defaultValue={field.value}>
            <FormControl>
              <SelectTrigger>
                <SelectValue placeholder="Select your role" />
              </SelectTrigger>
            </FormControl>
            <SelectContent>
              <SelectItem value="founder-csuite">Founder / C-Suite Executive</SelectItem>
              <SelectItem value="product-manager">Product Lead / Manager</SelectItem>
              <SelectItem value="tech-lead">Engineering / Tech Lead</SelectItem>
              <SelectItem value="operations-lead">Operations Leader</SelectItem>
              <SelectItem value="researcher">Research Organization / Academic</SelectItem>
              <SelectItem value="business-owner">Business Owner / Partner</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
          <FormMessage />
        </FormItem>
      )}
    />
  ),
  contactMethod: (
    <FormField
      name="contactMethod"
      render={({ field }) => (
        <FormItem>
          <FormLabel>Preferred Contact Method</FormLabel>
          <Select onValueChange={field.onChange} defaultValue={field.value}>
            <FormControl>
              <SelectTrigger>
                <SelectValue placeholder="Select method" />
              </SelectTrigger>
            </FormControl>
            <SelectContent>
              <SelectItem value="email">Email</SelectItem>
              <SelectItem value="whatsapp">WhatsApp</SelectItem>
            </SelectContent>
          </Select>
          <FormMessage />
        </FormItem>
      )}
    />
  ),
};

export function LeadForm({
  source,
  formFields,
  buttonText,
  successMessage,
}: LeadFormProps) {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let channel: ReturnType<typeof subscribeToMessageInserts> | null = null;
    try {
      channel = subscribeToMessageInserts(message => {
        console.log('[Supabase Realtime] New message received:', message);
      });
    } catch (error) {
      console.warn('Realtime subscription is disabled:', error);
    }

    return () => {
      if (channel) {
        void unsubscribeFromMessageInserts(channel);
      }
    };
  }, []);

  // Dynamically create a schema with only the required fields
  const dynamicSchema = formSchema.pick(
    formFields.reduce((obj, key) => {
      obj[key] = true;
      return obj;
    }, {} as { [K in keyof FormValues]: true })
  );

  const form = useForm<FormValues>({
    resolver: zodResolver(dynamicSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      company: '',
      message: '',
      projectType: undefined,
      budget: undefined,
      role: undefined,
      contactMethod: undefined,
    },
  });

  async function onSubmit(data: FormValues) {
    setIsSubmitting(true);
    try {
      const result = await sendMessage({
        full_name: data.name,
        email: data.email,
        message: buildMessageBody(source, data),
      });

      if (!result.success) {
        throw new Error(result.error);
      }

      toast({
        title: 'Success!',
        description: successMessage,
      });

      form.reset();
    } catch (error: unknown) {
      console.error('Error submitting form:', error);
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description:
          (error instanceof Error ? error.message : undefined) ||
          'There was a problem with your request. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        {formFields.map(fieldName => (
          <div key={fieldName}>{fieldComponents[fieldName]}</div>
        ))}
        <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
           {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {isSubmitting ? 'Submitting...' : buttonText}
        </Button>
      </form>
    </Form>
  );
}
