import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { searchParams } = new URL(req.url)
    const partnerId = searchParams.get('partnerId')

    if (partnerId) {
      // Get specific partner details
      const partner = await prisma.partner.findUnique({
        where: { id: parseInt(partnerId) },
        include: {
          pendingWork: {
            orderBy: { createdAt: 'desc' }
          }
        }
      })
      return NextResponse.json({ success: true, partner })
    } else {
      // Get all partners with pending work count
      const partners = await prisma.partner.findMany({
        where: {
          pendingWork: {
            some: {
              status: { in: ['PENDING', 'IN_PROGRESS'] }
            }
          }
        },
        include: {
          _count: {
            select: {
              pendingWork: {
                where: { status: { in: ['PENDING', 'IN_PROGRESS'] } }
              }
            }
          }
        },
        orderBy: { name: 'asc' }
      })
      return NextResponse.json({ success: true, partners })
    }
  } catch (error) {
    console.error('Error:', error)
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}
