// Location: src/app/api/chalan/billing/current/route.ts
import { NextRequest } from 'next/server'
import { handleChalanRequest } from '@/lib/chalan-handler'

export async function GET(request: NextRequest) {
  return handleChalanRequest(request, 'billing', 'current')
}

export async function POST(request: NextRequest) {
  return handleChalanRequest(request, 'billing', 'current')
}
