import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const urlTitle = searchParams.get('urlTitle');
    const lang = searchParams.get('lang') || 'en';

    if (!urlTitle) {
      return NextResponse.json(
        { error: 'urlTitle parameter is required' },
        { status: 400 }
      );
    }

    // Fetch news details from external API
    const response = await fetch(
      `https://stc.nexacmstest.com/api/news/details?urlTitle=${encodeURIComponent(urlTitle)}&lang=${lang}`,
      {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
          'Origin': 'https://stc.nexacmstest.com',
          'Authorization': 'Bearer STULDO>EFGTVMoHIbUpEGzyErTRTXiRTYOSCTYIOPGTYUID',
        },
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error('News Details API error:', response.status, errorText);
      return NextResponse.json(
        { error: 'Failed to fetch news details' },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('News Details API proxy error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
} 