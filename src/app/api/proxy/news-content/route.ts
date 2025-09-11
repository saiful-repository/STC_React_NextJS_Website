import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const lang = searchParams.get('lang') || 'en';

    // Fetch news content from external API
    const response = await fetch(
      `https://stc.nexacmstest.com/api/news/content?lang=${lang}`,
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
      console.error('News API error:', response.status, errorText);
      return NextResponse.json(
        { error: 'Failed to fetch news content' },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('News API proxy error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
} 