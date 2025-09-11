import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const url = 'https://stc.nexacmstest.com/api/country/list';
    
    // console.log('Proxy: Fetching countries from:', url);
    
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Authorization': 'Bearer STULDO>EFGTVMoHIbUpEGzyErTRTXiRTYOSCTYIOPGTYUID',
      },
    });

    // console.log('Proxy: Response status:', response.status);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('Proxy: Error response:', errorText);
      return NextResponse.json(
        { error: `API request failed: ${response.status}` },
        { status: response.status }
      );
    }

    const data = await response.json();
    // console.log('Proxy: Countries data:', data);
    
    return NextResponse.json(data);
  } catch (error) {
    console.error('Proxy: Request failed:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
} 