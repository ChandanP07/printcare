// Location: src/app/api/chalan/bill-updates/last-bill/export/route.ts
import { NextRequest } from 'next/server'
import { handleChalanExport } from '@/lib/chalan-handler'
import { generateExcel } from '@/lib/excel-export'

export async function GET(request: NextRequest) {
  return handleChalanExport(request, 'bill-updates', 'last-bill', generateExcel)
}
