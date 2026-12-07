# دليل إعداد Supabase و Gemini لتطبيق «اطمئن»

## 1) إنشاء الجداول في Supabase SQL Editor
1. ادخل إلى مشروعك في لوحة تحكم **Supabase** واختر من القائمة الجانبية **SQL Editor**.
2. اضغط **New Query**.
3. انسخ كامل محتوى الملف `supabase/schema.sql` والصقه في المحرر ثم اضغط **Run**.
4. سيتولى السكربت تلقائياً إنشاء:
   - الجداول الخمسة: `profiles`, `topics`, `did_you_know`, `user_srs_progress`, `activation_codes`.
   - سياسات الحماية (**Row Level Security — RLS**) لكل جدول.
   - الـ **Trigger** الخاص بتفعيل فترة التجربة المجانية **7 أيام تلقائياً** (`trial_ends_at`) لكل مستخدم يسجّل عبر Supabase Auth.
   - الدالة الآمنة `redeem_activation_code` لتفعيل أكواد InstaPay / فودافون كاش ومنع تكرار استخدام نفس الكود.

## 2) إضافة مفاتيح الاتصال في `.env`
انسخ `.env.example` إلى `.env` وضع القيم من **Project Settings → API**:
```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

## 3) حماية مفتاح Gemini عند النشر (Supabase Edge Function)
بدلاً من ترك `VITE_GEMINI_API_KEY` في المتصفح عند النشر على الإنتاج:
```bash
supabase login
supabase link --project-ref YOUR_PROJECT_REF
supabase secrets set GEMINI_API_KEY=YOUR_REAL_GEMINI_API_KEY
supabase functions deploy gemini-topic
```
وسيستدعي التطبيق الدالة `gemini-topic` تلقائياً أولاً، ولا يعود للـ `.env` المحلي إلا أثناء التجربة المحلية!

## 4) إضافة أكواد تفعيل جديدة بعد التحويل (InstaPay / فودافون كاش)
نفّذ هذا الاستعلام السريع في **SQL Editor** كلما أردت توليد كود جديد:
```sql
insert into public.activation_codes (code, plan_days, notes)
values ('ETMAEN-2026-8841', 365, 'تحويل فودافون كاش - د. فلان');
```
