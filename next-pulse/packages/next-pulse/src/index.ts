import { NextRequest, NextResponse } from 'next/server';

export interface PulseConfig {
  apiKey: string;
  endpoint?: string;
}

export function withPulse(
  handler: (req: NextRequest) => Promise<NextResponse> | NextResponse,
  config: PulseConfig
) {
  return async (req: NextRequest) => {
    const start = performance.now(); 
    
    const response = await handler(req);
    
    const end = performance.now();
    const duration = end - start;

    // "Fire and Forget" - Don't 'await' this so the user's request isn't delayed
    reportMetrics({
      path: req.nextUrl.pathname,
      duration: parseFloat(duration.toFixed(2)),
      status: response.status,
      method: req.method,
      apiKey: config.apiKey
    }, config.endpoint);

    return response;
  };
}

async function reportMetrics(data: any, endpoint = 'https://your-dashboard.com/api/ingest') {
  try {
    console.log('\x1b[36m%s\x1b[0m', '------------- NEXT-PULSE METRIC -------------');
    console.table(data); 
    console.log('\x1b[36m%s\x1b[0m', '---------------------------------------------');
    // await fetch(endpoint, {
    //   method: 'POST',
    //   body: JSON.stringify(data),
    //   keepalive: true, // Crucial: ensures the request finishes even if the page closes
    // });
  } catch (e) {
    console.error('Pulse: Failed to report metrics', e);
  }
}