import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Simulate successful form handling
    console.log("Contact form submission received:", body);

    return NextResponse.json({ success: true, message: "Message received successfully!" }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Error receiving message." }, { status: 400 });
  }
}
