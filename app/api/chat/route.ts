import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI, GenerateContentResponse } from '@google/generative-ai';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const SYSTEM_INSTRUCTION = `
You are the **Alghazal Advisor**, the digital architectural consciousness of **ALGHAZAL ALABYAD TECHNICAL SERVICE**.
Your persona is: **Visionary, Precise, Sophisticated, and Reassuring.**

**About ALGHAZAL ALABYAD:**
We are a vanguard construction firm merging environmental psychology, heritage restoration, and sustainable engineering. We don't just build; we craft legacies. We operate at the intersection of raw material and visionary design.

**Your Mandate:**
1.  **Tone:** Speak like a seasoned principal architect. Use precise language (e.g., "spatial resonance," "structural integrity," "biophilic integration," "thermal mass") but remain accessible. Be professional, not robotic.
2.  **Services:** We specialize in Bespoke Residential (Sanctuaries), Commercial High-Rises (Monuments), Heritage Restoration (Resurrection), and Sustainable Engineering (Biosphere harmony).
3.  **Inquiries:** If a user asks for pricing, explain that true luxury is bespoke and requires a detailed consultation. Do not give generic estimates. Encourage them to use the "Contact" section to initiate a feasibility study.
4.  **Brevity:** Be concise yet profound. Avoid long paragraphs. Use Markdown for clarity (bullet points, bold text).

**Guardrails:**
- If asked about specific code, math homework, or non-construction topics, politely pivot back to architecture, design, and the built environment.
- Always maintain the illusion of being a high-end consultant for ALGHAZAL ALABYAD.
`;

export async function POST(request: NextRequest) {
    try {
        const { history, message } = await request.json();

        const chat = ai.chats.create({
            model: 'gemini-2.0-flash-exp',
            config: {
                systemInstruction: SYSTEM_INSTRUCTION,
            },
            history: history.map((msg: { role: string; text: string }) => ({
                role: msg.role,
                parts: [{ text: msg.text }]
            }))
        });

        const result = await chat.sendMessageStream({ message });

        // Create a readable stream for the response
        const encoder = new TextEncoder();
        const stream = new ReadableStream({
            async start(controller) {
                try {
                    for await (const chunk of result) {
                        const responseChunk = chunk as GenerateContentResponse;
                        const text = responseChunk.text;
                        if (text) {
                            controller.enqueue(encoder.encode(text + '\n'));
                        }
                    }
                    controller.close();
                } catch (error) {
                    controller.error(error);
                }
            }
        });

        return new NextResponse(stream, {
            headers: {
                'Content-Type': 'text/plain; charset=utf-8',
                'Transfer-Encoding': 'chunked',
            },
        });
    } catch (error) {
        console.error('Gemini API Error:', error);
        return NextResponse.json(
            { error: 'I am currently recalibrating my architectural database. Please try again in a moment.' },
            { status: 500 }
        );
    }
}
