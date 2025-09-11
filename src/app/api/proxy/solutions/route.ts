import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const lang = searchParams.get('lang') || 'en';
  
  try {
    const response = await fetch(`https://stc.nexacmstest.com/api/solution/content?lang=${lang}`, {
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
    console.error('Error fetching solutions data:', error);
    return NextResponse.json(
      { error: 'Failed to fetch solutions data' },
      { status: 500 }
    );
  }
} 