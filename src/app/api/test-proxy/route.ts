import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    // Test the proxy with a known GLB file
    const testUrl = 'https://stc.nexacmstest.com/Admin/Content/32ada135-8e38-42f1-abe6-b9af834505aa.glb';
    const proxyUrl = `/api/proxy/assets?url=${encodeURIComponent(testUrl)}`;
    
    return NextResponse.json({
      success: true,
      originalUrl: testUrl,
      proxyUrl: proxyUrl,
      message: 'Proxy test endpoint created. You can test the proxy by visiting the proxyUrl in your browser.'
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
} 