import { NextResponse } from 'next/server'

// In-memory store (mock DB — replace with real DB in production)
const leads = []

export async function POST(request) {
  try {
    const body = await request.json()
    const { name, email, company, employees, program } = body

    // Basic validation
    if (!name || !email || !company) {
      return NextResponse.json(
        { error: 'Name, email and company are required.' },
        { status: 400 }
      )
    }

    const lead = {
      id: Date.now().toString(),
      name,
      email,
      company,
      employees: employees || 'Not specified',
      program: program || 'Not specified',
      createdAt: new Date().toISOString(),
    }

    leads.push(lead)

    console.log('New lead captured:', lead)

    return NextResponse.json(
      { success: true, message: 'Lead captured successfully.', lead },
      { status: 201 }
    )
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error.' },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({ leads, total: leads.length })
}
