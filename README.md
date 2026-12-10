# أكاديمية Vibe Coding

منصة عربية تعليمية لبناء المواقع والتطبيقات بأسلوب Vibe Coding.

## التقنيات
- واجهة HTML/CSS/JavaScript عربية RTL مع Liquid Glass.
- Supabase Auth + Postgres + Row Level Security لمزامنة الحسابات والتقدم.
- Supabase Edge Functions لتصحيح الاختبارات، إصدار الشهادات، وحذف الحساب.
- Vibe Lab لتجربة HTML/CSS/JavaScript بمعاينة معزولة داخل iframe.
- PWA مع Service Worker وواجهة أساسية قابلة للتثبيت.

## Supabase
المشروع المستقل: `tpabpvhlwpmmbfdkjhoy` (منطقة Frankfurt / eu-central-1).

- إعداد العميل العام في `supabase-config.js` يحتوي publishable key فقط. لا تضع Service Role Key في الواجهة أو GitHub.
- مخطط قاعدة البيانات في `supabase/migrations/`.
- محتوى المسار الأساسي في `supabase/seed.sql`.
- Edge Functions المنشورة: `grade-quiz`, `issue-certificate`, `delete-account`, `vibe-ai`.

لتمكين Vibe AI أضف `OPENAI_API_KEY` إلى Supabase Edge Function Secrets. المساعد يستخدم Responses API، ولا يتم وضع مفتاح OpenAI في ملفات الواجهة. راجع [OpenAI API quickstart](https://platform.openai.com/overview).

## إعداد تسجيل الدخول
البريد وكلمة المرور يستخدمان Supabase Auth. يلزم ضبط Site URL وRedirect URLs في Authentication > URL Configuration على رابط GitHub Pages المنشور ورابط localhost للتطوير.
Google وApple ظاهران كخيارات في الواجهة، لكنهما يتطلبان OAuth Client ID/Secret من حسابات المطورين الخاصة بك وإضافتهما في Authentication > Providers. لا يمكن تفعيلهما دون هذه الاعتمادات.

## منح صلاحية الإدارة
بعد إنشاء حسابك الأول وتأكيد البريد، نفّذ مرة واحدة في SQL Editor بعد التأكد من بريدك:
```sql
update public.profiles
set role = 'admin'
where id = (select id from auth.users where email = 'YOUR_EMAIL');
```
لا توجد آلية ترقية ذاتية داخل الواجهة حتى لا يستطيع أي مستخدم منح نفسه صلاحية الإدارة.

## تشغيل محلي
افتح `index.html` عبر خادم محلي (وليس file://) حتى يعمل Auth وService Worker. مثال:
```bash
python3 -m http.server 8000
```
ثم افتح `http://localhost:8000`.

## ملاحظات
- التقدم المحلي يندمج مع تقدم الحساب عند أول تسجيل دخول، ثم تتم مزامنة التغييرات إلى Supabase.
- شهادة الإتمام لا تصدر إلا بعد إكمال الدروس واجتياز اختبارات المسار، وتملك رقماً فريداً قابلاً للتحقق.
- محرر Vibe Lab يعرض الكود في iframe معزول. لا تستخدمه لتشغيل كود غير موثوق من الآخرين.
- راجع إعدادات OAuth والبريد ونطاق الإنتاج قبل الإعلان عن فتح التسجيل للجمهور.
