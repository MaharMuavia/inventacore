import { NextResponse } from 'next/server';
import { z } from 'zod';

import { sendContactNotificationEmail } from '@/lib/contact-mailer';
import { getSupabaseClient, type MessageInsert } from '@/lib/supabaseClient';

const contactSubmissionSchema = z.object({
  full_name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
});

export async function POST(request: Request) {
  try {
    const payload = contactSubmissionSchema.parse(await request.json());
    const supabase = getSupabaseClient();

    if (!supabase) {
      return NextResponse.json(
        { success: false, error: 'Supabase client is not initialized.' },
        { status: 500 }
      );
    }

    const messagePayload: MessageInsert = {
      full_name: payload.full_name.trim(),
      email: payload.email.trim(),
      message: payload.message.trim(),
    };

    const { data, error } = await supabase
      .from('messages')
      .insert([messagePayload])
      .select()
      .single();

    if (error) {
      return NextResponse.json({ success: false, error: error.message }, { status: 400 });
    }

    let notificationSent = false;
    try {
      await sendContactNotificationEmail({
        fullName: messagePayload.full_name,
        email: messagePayload.email,
        message: messagePayload.message,
      });
      notificationSent = true;
    } catch (notificationError) {
      console.error('Failed to send contact notification email:', notificationError);
    }

    return NextResponse.json({ success: true, data, notificationSent });
  } catch (error) {
    const message =
      error instanceof z.ZodError
        ? 'Please complete the contact form with valid details.'
        : error instanceof Error
          ? error.message
          : 'Unable to submit the form.';

    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}