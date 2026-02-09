import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    deepseekKey: process.env.DEEPSEEK_API_KEY ? "present" : "MISSING",
    keyLength: process.env.DEEPSEEK_API_KEY?.length,
    nodeEnv: process.env.NODE_ENV,
  });
}
