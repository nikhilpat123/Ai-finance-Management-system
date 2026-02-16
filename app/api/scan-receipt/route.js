// import { NextResponse } from "next/server";
// import { GoogleGenerativeAI } from "@google/generative-ai";

// export async function POST(req) {
//   try {
//     const formData = await req.formData();
//     const file = formData.get("file");
//     if (!file)
//       return NextResponse.json({ error: "No file uploaded" }, { status: 400 });

//     const arrayBuffer = await file.arrayBuffer();
//     const base64String = Buffer.from(arrayBuffer).toString("base64");

//     // SERVER-ONLY code
//     const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
//     const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

//     const prompt = `
//       Analyze this receipt image and return JSON:
//       { "amount": number, "date": "ISO string", "description": "string", "merchantName": "string", "category": "string" }
//       Return empty object if not a receipt
//     `;

//     const result = await model.generateContent([
//       { inlineData: { data: base64String, mimeType: file.type } },
//       prompt,
//     ]);

//     const text = await result.response.text();
//     const cleaned = text.replace(/```(?:json)?/g, "").trim();
//     const parsed = JSON.parse(cleaned);

//     return NextResponse.json({ data: parsed }, { status: 200 });
//   } catch (error) {
//     console.error("❌ Scan Receipt API Error:", error);
//     return NextResponse.json({ error: error.message }, { status: 500 });
//   }
// }
