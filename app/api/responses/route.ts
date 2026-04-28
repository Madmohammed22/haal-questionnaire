import { NextRequest, NextResponse } from 'next/server'
import { ZodError } from 'zod'
import { prisma } from '@/lib/prisma'
import { responseSchema } from '@/lib/validations'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validated = responseSchema.parse(body)

    const response = await prisma.response.create({ data: validated })

    return NextResponse.json(response, { status: 201 })
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        { error: 'Données invalides', details: error.flatten() },
        { status: 422 }
      )
    }
    console.error('[POST /api/responses]', error)
    return NextResponse.json({ error: 'Erreur interne du serveur' }, { status: 500 })
  }
}

export async function GET() {
  try {
    const responses = await prisma.response.findMany({
      orderBy: { createdAt: 'desc' },
    })
    return NextResponse.json(responses)
  } catch (error) {
    console.error('[GET /api/responses]', error)
    return NextResponse.json({ error: 'Erreur interne du serveur' }, { status: 500 })
  }
}
