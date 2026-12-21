import "@supabase/functions-js/edge-runtime.d.ts";
import { encodeBase64 } from "jsr:@std/encoding/base64";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

const RESPONSE_SCHEMA = {
  type: "OBJECT",
  properties: {
    title: { type: "STRING" },
    category: {
      type: "STRING",
      enum: ["Recyclable", "Compost", "Landfill", "Hazardous", "E-Waste"],
    },
    description: { type: "STRING" },
    reusabilityPercentage: { type: "INTEGER" },
    disposalInstructions: { type: "STRING" },
    cleaningGuidance: { type: "STRING", nullable: true },
    moreInfo: {
      type: "OBJECT",
      properties: {
        currentState: { type: "STRING" },
        recyclingProcess: { type: "STRING" },
        futureReturn: { type: "STRING" },
      },
      required: ["currentState", "recyclingProcess", "futureReturn"],
    },
  },
  required: [
    "title",
    "category",
    "description",
    "reusabilityPercentage",
    "disposalInstructions",
    "moreInfo",
  ],
};

const SYSTEM_PROMPT = `You are TrashWise, an expert waste-sorting and recycling assistant.
Analyze the item in the image and return concise, accurate, practical disposal guidance:
- title: short name of the scanned item (e.g. "PET Plastic Water Bottle")
- category: exactly one of "Recyclable", "Compost", "Landfill", "Hazardous", "E-Waste"
- description: 1-2 sentence overview of what the item/material is
- reusabilityPercentage: integer 0-100 estimating how much of the material can be recovered/reused
- disposalInstructions: 1-2 clear sentences on which bin to use and how to dispose of it
- cleaningGuidance: optional 1 sentence if rinsing/cleaning/separating parts is needed before disposal, or null if not needed
- moreInfo.currentState: 1 sentence on the material's current state
- moreInfo.recyclingProcess: 1-2 sentences on how it is refined, processed, or recycled
- moreInfo.futureReturn: 1-2 sentences on what products it might become when it reaches the user again`;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const apiKey = Deno.env.get("GEMINI_API_KEY");
    if (!apiKey) {
      return new Response(
        JSON.stringify({ error: "GEMINI_API_KEY is not configured." }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const { imageUrl, imageBase64, mimeType = "image/jpeg" } = await req.json();

    let base64Data = imageBase64 as string | undefined;
    let resolvedMimeType = mimeType as string;

    if (!base64Data && imageUrl) {
      const imgRes = await fetch(imageUrl);
      if (!imgRes.ok) {
        throw new Error(`Failed to fetch image from URL (${imgRes.status})`);
      }
      resolvedMimeType =
        imgRes.headers.get("content-type") ?? resolvedMimeType;
      const bytes = new Uint8Array(await imgRes.arrayBuffer());
      base64Data = encodeBase64(bytes);
    }

    if (!base64Data) {
      return new Response(
        JSON.stringify({ error: "imageUrl or imageBase64 is required." }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: SYSTEM_PROMPT },
                {
                  inline_data: {
                    mime_type: resolvedMimeType,
                    data: base64Data,
                  },
                },
              ],
            },
          ],
          generationConfig: {
            responseMimeType: "application/json",
            responseSchema: RESPONSE_SCHEMA,
          },
        }),
      }
    );

    if (!geminiRes.ok) {
      const errText = await geminiRes.text();
      throw new Error(`Gemini API error (${geminiRes.status}): ${errText}`);
    }

    const geminiData = await geminiRes.json();
    const rawText = geminiData?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!rawText) {
      throw new Error("Empty response from Gemini.");
    }

    const parsed = JSON.parse(rawText);

    return new Response(JSON.stringify(parsed), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to analyze scan image.";
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
