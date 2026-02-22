import { NextRequest, NextResponse } from "next/server"

/**
 * POST /api/contact
 *
 * Handles contact form submissions.
 *
 * TO CONNECT TO A REAL SERVICE:
 * 1. Email (Resend, SendGrid, Postmark):
 *    - Install the SDK (e.g., `npm install resend`)
 *    - Add your API key to .env.local (e.g., RESEND_API_KEY=...)
 *    - Send an email notification below after validation
 *
 * 2. CRM (HubSpot, Salesforce):
 *    - Use the CRM's API to create a new contact/deal
 *    - Add credentials to .env.local
 *
 * 3. Webhook (Slack, Discord, Zapier):
 *    - POST the form data to your webhook URL
 *    - Add the webhook URL to .env.local
 */

interface ContactFormData {
  name: string
  email: string
  company?: string
  budget?: string
  timeline?: string
  message: string
}

export async function POST(req: NextRequest) {
  try {
    const data: ContactFormData = await req.json()

    const errors: string[] = []
    if (!data.name?.trim()) errors.push("Name is required")
    if (!data.email?.trim()) errors.push("Email is required")
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
      errors.push("Invalid email format")
    if (!data.message?.trim()) errors.push("Message is required")

    if (errors.length > 0) {
      return NextResponse.json({ success: false, errors }, { status: 400 })
    }

    // ──────────────────────────────────────────────────
    // TODO: Replace this with your actual email/CRM integration.
    //
    // Example with Resend:
    //   import { Resend } from 'resend'
    //   const resend = new Resend(process.env.RESEND_API_KEY)
    //   await resend.emails.send({
    //     from: 'notifications@yourdomain.com',
    //     to: 'hello@yourdomain.com',
    //     subject: `New inquiry from ${data.name}`,
    //     text: `Name: ${data.name}\nEmail: ${data.email}\n...`,
    //   })
    // ──────────────────────────────────────────────────

    console.log("📬 New contact form submission:", {
      name: data.name,
      email: data.email,
      company: data.company || "N/A",
      budget: data.budget || "N/A",
      timeline: data.timeline || "N/A",
      message: data.message,
      timestamp: new Date().toISOString(),
    })

    return NextResponse.json({
      success: true,
      message: "Thank you! We'll be in touch within 24 hours.",
    })
  } catch {
    return NextResponse.json(
      { success: false, errors: ["Invalid request"] },
      { status: 400 }
    )
  }
}
