// This is a client-side only API, see the component implementation instead
// Web Speech API runs entirely in the browser, no backend needed!

export async function GET() {
  return Response.json({ 
    message: 'Web Speech API is client-side only. Use the browser implementation.' 
  });
}

