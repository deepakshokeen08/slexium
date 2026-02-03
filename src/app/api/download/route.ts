import { NextRequest, NextResponse } from "next/server";
import path from "path";
import fs from "fs";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const fileName = searchParams.get("file");

    if (!fileName) {
      return NextResponse.json({ error: "File not specified" }, { status: 400 });
    }

    // Security: Only allow specific files
    const allowedFiles = ["brochure.pdf"];
    if (!allowedFiles.includes(fileName)) {
      return NextResponse.json({ error: "File not found" }, { status: 404 });
    }

    const filePath = path.join(process.cwd(), "public", "downloads", fileName);

    // Check if file exists
    if (!fs.existsSync(filePath)) {
      // For demo purposes, create a sample PDF if it doesn't exist
      return NextResponse.json(
        {
          message: "Download initiated",
          fileName: fileName,
          note: "In production, add actual files to /public/downloads/",
        },
        { status: 200 }
      );
    }

    const fileBuffer = fs.readFileSync(filePath);

    return new NextResponse(fileBuffer, {
      headers: {
        "Content-Disposition": `attachment; filename="${fileName}"`,
        "Content-Type": "application/octet-stream",
      },
    });
  } catch (error) {
    return NextResponse.json({ error: "Download failed" }, { status: 500 });
  }
}
