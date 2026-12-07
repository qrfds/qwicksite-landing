import { discoveryResponse, llmsFullTxt } from "@/lib/ai-discovery";

export async function GET() {
  return discoveryResponse(await llmsFullTxt(), "text/markdown; charset=utf-8");
}
