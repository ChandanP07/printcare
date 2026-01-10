// Location: src/lib/mis-handler.ts
// Purpose: Universal API request handler for all MIS reports

import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import reports from '@/config/reports'

export async function handleMISRequest(
  request: NextRequest,
  category: string,
  reportName: string
) {
  try {
    // Authentication check
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized' }, 
        { status: 401 }
      )
    }

    // Get report configuration
    const reportId = `${category}-${reportName}`
    const reportConfig = reports[reportId]

    if (!reportConfig) {
      return NextResponse.json(
        { error: 'Report not found' }, 
        { status: 404 }
      )
    }

    // Extract filters from URL parameters
    const { searchParams } = new URL(request.url)
    const filters: Record<string, any> = {}
    
    searchParams.forEach((value, key) => {
      filters[key] = value
    })

    // Build Prisma where clause based on filters
    const where: any = {}
    
    // Text filters
    if (filters.group) {
      where.group = { contains: filters.group, mode: 'insensitive' }
    }
    
    if (filters.client || filters.clientSearch) {
      where.clientName = { 
        contains: filters.client || filters.clientSearch, 
        mode: 'insensitive' 
      }
    }
    
    if (filters.city) {
      where.city = { contains: filters.city, mode: 'insensitive' }
    }
    
    if (filters.supplier) {
      where.supplierName = { contains: filters.supplier, mode: 'insensitive' }
    }

    if (filters.employeeType && filters.employeeType !== 'SELECT' && filters.employeeType !== 'ALL') {
      where.type = filters.employeeType
    }

    // Date range filters
    if (filters.fromDate && filters.toDate) {
      where.date = {
        gte: new Date(filters.fromDate),
        lte: new Date(filters.toDate)
      }
    }

    // Month/Year filters
    if (filters.month && filters.year) {
      const startDate = new Date(parseInt(filters.year), parseInt(filters.month) - 1, 1)
      const endDate = new Date(parseInt(filters.year), parseInt(filters.month), 0)
      where.date = {
        gte: startDate,
        lte: endDate
      }
    }

    // For present clients, add active filter
    if (reportId === 'client-details-present-clients') {
      where.isActive = true
    }

    // Execute Prisma query
    const model = reportConfig.model || 'client'
    const data = await (prisma as any)[model].findMany({
      where,
      orderBy: { id: 'asc' }
    })

    return NextResponse.json({ 
      success: true, 
      data,
      count: data.length
    })

  } catch (error) {
    console.error('MIS Handler Error:', error)
    return NextResponse.json(
      { error: 'Internal server error' }, 
      { status: 500 }
    )
  }
}

export async function handleMISExport(
  request: NextRequest,
  category: string,
  reportName: string,
  generateExcel: Function
) {
  try {
    // Authentication check
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized' }, 
        { status: 401 }
      )
    }

    // Get report configuration
    const reportId = `${category}-${reportName}`
    const reportConfig = reports[reportId]

    if (!reportConfig) {
      return NextResponse.json(
        { error: 'Report not found' }, 
        { status: 404 }
      )
    }

    // Extract filters
    const { searchParams } = new URL(request.url)
    const filters: Record<string, any> = {}
    
    searchParams.forEach((value, key) => {
      filters[key] = value
    })

    // Build where clause (same logic as handleMISRequest)
    const where: any = {}
    
    if (filters.group) {
      where.group = { contains: filters.group, mode: 'insensitive' }
    }
    
    if (filters.client || filters.clientSearch) {
      where.clientName = { 
        contains: filters.client || filters.clientSearch, 
        mode: 'insensitive' 
      }
    }
    
    if (filters.city) {
      where.city = { contains: filters.city, mode: 'insensitive' }
    }

    if (filters.fromDate && filters.toDate) {
      where.date = {
        gte: new Date(filters.fromDate),
        lte: new Date(filters.toDate)
      }
    }

    if (reportId === 'client-details-present-clients') {
      where.isActive = true
    }

    // Fetch data
    const model = reportConfig.model || 'client'
    const data = await (prisma as any)[model].findMany({
      where,
      orderBy: { id: 'asc' }
    })

    // Generate Excel
    const buffer = await generateExcel({
      sheetName: reportConfig.title,
      title: reportConfig.title.toUpperCase(),
      columns: reportConfig.columns,
      data: data
    })

    // Generate filename with date
    const date = new Date().toISOString().split('T')[0]
    const filename = `${reportConfig.exportFileName}_${date}.xlsx`

    // Return Excel file
    return new NextResponse(buffer, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': `attachment; filename="${filename}"`
      }
    })

  } catch (error) {
    console.error('MIS Export Error:', error)
    return NextResponse.json(
      { error: 'Export failed' }, 
      { status: 500 }
    )
  }
}