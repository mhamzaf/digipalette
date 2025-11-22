import { NextRequest, NextResponse } from 'next/server'
import { validateForm } from '@/lib/utils'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate form data
    const errors = validateForm(body)
    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        { success: false, errors },
        { status: 400 }
      )
    }

    // Here you can add email sending logic
    // For now, we'll just store in memory or a simple file
    // In production, use a service like SendGrid, Mailgun, or your own backend

    console.log('Form submission received:', body)

    // Simulate successful submission
    return NextResponse.json(
      {
        success: true,
        message: 'Message received successfully',
        data: body,
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    )
  }
}

// Optional: Handle GET requests to prevent errors
export async function GET() {
  return NextResponse.json(
    { message: 'Contact endpoint' },
    { status: 200 }
  )
}
