import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const urlTitle = searchParams.get('urlTitle');
  const lang = searchParams.get('lang') || 'en';
  
  if (!urlTitle) {
    return NextResponse.json(
      { error: 'urlTitle parameter is required' },
      { status: 400 }
    );
  }
  
  try {
    const response = await fetch(`https://stc.nexacmstest.com/api/industry/details?urlTitle=${urlTitle}&lang=${lang}`, {
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Origin': 'https://stc.nexacmstest.com',
        'Authorization': 'Bearer STULDO>EFGTVMoHIbUpEGzyErTRTXiRTYOSCTYIOPGTYUID',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error fetching industry details data:', error);
    return NextResponse.json(
      { error: 'Failed to fetch industry details data' },
      { status: 500 }
    );
  }
} 