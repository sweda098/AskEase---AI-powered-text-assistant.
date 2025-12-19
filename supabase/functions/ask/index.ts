import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const ACTION_PROMPTS: Record<string, string> = {
  rewrite: "Rewrite the following text to be clearer and more natural while preserving the original meaning. Return only the rewritten text.",
  simplify: "Simplify the following text so it is easy to understand. Use simple words and short sentences. Return only the simplified text.",
  polite: "Rewrite the following text to be more polite and friendly while keeping the same message. Return only the polite version.",
  professional: "Rewrite the following text to sound professional and formal, suitable for business or academic contexts. Return only the professional version.",
  explain: "Explain the following text in simple, clear terms. Break down any complex ideas. Keep your explanation concise.",
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { userText, selectedAction } = await req.json();

    if (!userText || !selectedAction) {
      return new Response(
        JSON.stringify({ error: "Missing userText or selectedAction" }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const actionPrompt = ACTION_PROMPTS[selectedAction];
    if (!actionPrompt) {
      return new Response(
        JSON.stringify({ error: "Invalid action selected" }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      console.error("LOVABLE_API_KEY is not configured");
      return new Response(
        JSON.stringify({ error: "AI service not configured" }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log(`Processing ${selectedAction} request for text of length: ${userText.length}`);

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          {
            role: "system",
            content: "You are AskEase, an AI assistant that helps users rewrite, simplify, and improve everyday text. Always respond politely, clearly, and concisely. Follow the user's selected instruction strictly. Do not add extra commentary or explanations unless asked."
          },
          {
            role: "user",
            content: `${actionPrompt}\n\nText:\n${userText}`
          }
        ],
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        console.error("Rate limit exceeded");
        return new Response(
          JSON.stringify({ error: "Too many requests. Please try again in a moment." }),
          { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      if (response.status === 402) {
        console.error("Payment required");
        return new Response(
          JSON.stringify({ error: "AI usage limit reached. Please try again later." }),
          { status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      return new Response(
        JSON.stringify({ error: "Failed to process your request" }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const data = await response.json();
    const result = data.choices?.[0]?.message?.content || "No response generated";

    console.log(`Successfully processed ${selectedAction} request`);

    return new Response(
      JSON.stringify({ result }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error("Error in ask function:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error occurred" }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
