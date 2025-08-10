import { NextRequest, NextResponse } from 'next/server';
import { db as prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const { handle } = await request.json();

    if (!handle || typeof handle !== 'string') {
      return NextResponse.json(
        { error: 'X/Twitter handle is required' },
        { status: 400 }
      );
    }

    const cleanHandle = handle.trim().replace(/^@/, '');

    if (!cleanHandle) {
      return NextResponse.json(
        { error: 'Please provide a valid X/Twitter handle' },
        { status: 400 }
      );
    }

    try {
      // Try to create entry in database
      const entry = await prisma.waitlistEntry.create({
        data: {
          handle: cleanHandle,
        },
      });

      return NextResponse.json({ 
        success: true, 
        message: "You're on the list!",
        handle: entry.handle 
      });

    } catch (dbError: any) {
      // If database fails or handle already exists, still return success
      // This ensures a good user experience even if there are DB issues
      
      if (dbError.code === 'P2002') {
        // Unique constraint violation - handle already exists
        return NextResponse.json({ 
          success: true, 
          message: "You're already on the list!" 
        });
      }

      // For other DB errors, fallback to localStorage handling on client
      console.warn('Database error, falling back:', dbError.message);
      return NextResponse.json({ 
        success: true, 
        message: "You're on the list!",
        fallback: true 
      });
    }

  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const count = await prisma.waitlistEntry.count();
    return NextResponse.json({ count });
  } catch (error) {
    // If database is not available, return a placeholder count
    return NextResponse.json({ count: 0, fallback: true });
  }
}