// Supabase Edge Function: gemini-topic
// تحمي مفتاح GEMINI_API_KEY على الخادم وتستدعي موديل gemini-4-hydrogen بصيغة JSON
//
// خطوات النشر:
//   supabase secrets set GEMINI_API_KEY=your_real_gemini_key
//   supabase functions deploy gemini-topic

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const GEMINI_MODEL = 'gemini-4-hydrogen';

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const geminiApiKey = Deno.env.get('GEMINI_API_KEY');
    const supabaseUrl = Deno.env.get('SUPABASE_URL') ?? '';
    const supabaseAnonKey = Deno.env.get('SUPABASE_ANON_KEY') ?? '';

    if (!geminiApiKey) {
      return new Response(
        JSON.stringify({ error: 'GEMINI_API_KEY secret is not configured in Supabase.' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Optional JWT check & trial/subscription enforcement
    const authHeader = req.headers.get('Authorization');
    if (authHeader && supabaseUrl && supabaseAnonKey) {
      const supabaseClient = createClient(supabaseUrl, supabaseAnonKey, {
        global: { headers: { Authorization: authHeader } },
      });

      const {
        data: { user },
      } = await supabaseClient.auth.getUser();

      if (user) {
        const { data: profile } = await supabaseClient
          .from('profiles')
          .select('is_subscribed, trial_ends_at')
          .eq('id', user.id)
          .maybeSingle();

        if (profile) {
          const trialActive = new Date(profile.trial_ends_at).getTime() > Date.now();
          if (!profile.is_subscribed && !trialActive) {
            return new Response(
              JSON.stringify({ error: 'انتهت الفترة التجريبية (7 أيام). يرجى إدخال كود التفعيل.' }),
              { status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
            );
          }
        }
      }
    }

    const body = await req.json();
    const model = typeof body.model === 'string' && body.model ? body.model : GEMINI_MODEL;

    let prompt = '';
    if (body.mode === 'deep_explain') {
      prompt = `اشرح لطبيب امتياز مصري بلغة بسيطة ومطمئنة وبعمق إكلينيكي سبب صحة الإجابة "${body.correctAnswer}" للسؤال التالي حول "${body.topicTitle}":
"${body.questionStem}"
أرجع JSON فقط بالشكل: {"deepExplanation": "الشرح العميق في 4-5 أسطر عملية"}`;
    } else {
      const query = String(body.query || '').trim();
      const rotation = String(body.rotation || 'emergency');
      if (!query) {
        return new Response(JSON.stringify({ error: 'query is required' }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      prompt = `أنت استشاري مصري خبير ورفيق دافئ لأطباء الامتياز في المستشفيات المصرية.
اكتب شرحاً إكلينيكياً منظماً لموضوع: "${query}" ضمن راوند: "${rotation}".
استخدم أسماء تجارية مصرية حقيقية للأدوية، وأبقِ المصطلحات والاختصارات الإنجليزية واضحة داخل النص.
أرجِع JSON صالح فقط بالمفاتيح التالية بالضبط:
{
  "title": "...",
  "rotation": "${rotation}",
  "summary": "...",
  "cards": [
    {"id": "scenario", "title": "سيناريو الحالة في الاستقبال", "subtitle": "الكارت 1 من 4", "content": "...", "bullets": ["..."], "pearl": "..."},
    {"id": "red_flags", "title": "علامات الخطر (Red Flags)", "subtitle": "الكارت 2 من 4", "content": "...", "bullets": ["..."], "pearl": "..."},
    {"id": "labs", "title": "التحاليل والفحوصات المطلوبة", "subtitle": "الكارت 3 من 4", "content": "...", "bullets": ["..."], "pearl": "..."},
    {"id": "treatment", "title": "خطة العلاج بالأسماء التجارية المصرية", "subtitle": "الكارت 4 من 4", "content": "...", "bullets": ["..."], "pearl": "..."}
  ],
  "questions": [
    {"id": "q1", "stem": "...", "options": ["...", "...", "...", "..."], "correctIndex": 0, "explanation": "...", "deepExplanation": "..."}
  ],
  "stages": {
    "stage2": {"stage": 2, "title": "أشهر الأخطاء الشائعة في الاستقبال", "subtitle": "المرحلة 2 — مراجعة اليوم الأول", "dayLabel": "يوم 1", "highlights": ["..."], "clinicalBody": "...", "question": {"id": "s2-q", "stem": "...", "options": ["...", "...", "...", "..."], "correctIndex": 0, "explanation": "...", "deepExplanation": "..."}},
    "stage3": {"stage": 3, "title": "التشخيص التفريقي (DDx) وحالة فيها لفة", "subtitle": "المرحلة 3 — مراجعة اليوم الثالث", "dayLabel": "يوم 3", "highlights": ["..."], "clinicalBody": "...", "question": {"id": "s3-q", "stem": "...", "options": ["...", "...", "...", "..."], "correctIndex": 0, "explanation": "...", "deepExplanation": "..."}},
    "stage4": {"stage": 4, "title": "البدائل الاقتصادية والمضاعفات", "subtitle": "المرحلة 4 — مراجعة اليوم السابع", "dayLabel": "يوم 7", "highlights": ["..."], "clinicalBody": "...", "question": {"id": "s4-q", "stem": "...", "options": ["...", "...", "...", "..."], "correctIndex": 0, "explanation": "...", "deepExplanation": "..."}}
  },
  "glossary": [
    {"term": "...", "fullExpansion": "...", "arabicMeaning": "...", "clinicalNote": "..."}
  ]
}
اجعل questions تحتوي على 3–4 حالات إكلينيكية، و glossary تحتوي على 5–8 مصطلحات واختصارات.`;
    }

    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model
    )}:generateContent?key=${encodeURIComponent(geminiApiKey)}`;

    const geminiRes = await fetch(geminiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.35,
          responseMimeType: 'application/json',
        },
      }),
    });

    if (!geminiRes.ok) {
      const errText = await geminiRes.text();
      return new Response(
        JSON.stringify({ error: `Gemini error (${geminiRes.status})`, details: errText }),
        { status: 502, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const geminiData = await geminiRes.json();
    const parts = geminiData?.candidates?.[0]?.content?.parts || [];
    const textPart =
      parts.find((p: { thought?: boolean; text?: string }) => p && !p.thought && typeof p.text === 'string') ||
      parts.find((p: { text?: string }) => p && typeof p.text === 'string');
    const rawJsonText = textPart?.text?.replace(/^```json\s*|\s*```$/g, '').trim();
    if (!rawJsonText) {
      return new Response(JSON.stringify({ error: 'Empty response from Gemini' }), {
        status: 502,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Validate JSON before returning
    const parsed = JSON.parse(rawJsonText);
    return new Response(JSON.stringify(parsed), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : 'Unexpected server error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
