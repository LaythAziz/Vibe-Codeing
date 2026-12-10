# إعداد تسجيل الدخول — Vibe Coding

الموقع المنشور:
- Site URL: https://laythaziz.github.io/Vibe-Codeing/
- Redirect URL المسموح: https://laythaziz.github.io/Vibe-Codeing/**

مشروع Supabase:
- https://supabase.com/dashboard/project/tpabpvhlwpmmbfdkjhoy
- OAuth callback URL للمزودين: https://tpabpvhlwpmmbfdkjhoy.supabase.co/auth/v1/callback

## 1) إعداد Supabase URL Configuration

من لوحة Supabase افتح Authentication → URL Configuration:
1. اجعل Site URL هو `https://laythaziz.github.io/Vibe-Codeing/`.
2. أضف Redirect URL: `https://laythaziz.github.io/Vibe-Codeing/**`.
3. للتطوير المحلي أضف `http://localhost:3000/**` فقط إذا كنت تستخدم خادماً محلياً.

## 2) تفعيل Google

يتطلب هذا الإجراء حساب Google Cloud:
1. افتح Google Cloud Console وأنشئ OAuth Client ID من نوع Web application.
2. أضف Authorized JavaScript origin: `https://laythaziz.github.io`.
3. أضف Authorized redirect URI: `https://tpabpvhlwpmmbfdkjhoy.supabase.co/auth/v1/callback`.
4. انسخ Client ID وClient Secret.
5. في Supabase افتح Authentication → Sign In / Providers → Google.
6. فعّل Google والصق Client ID وClient Secret ثم احفظ.

## 3) تفعيل Apple

يتطلب حساب Apple Developer مدفوعاً وإعداد Sign in with Apple:
1. أنشئ App ID وفعّل Sign in with Apple.
2. أنشئ Services ID واجعل Return URL هو `https://tpabpvhlwpmmbfdkjhoy.supabase.co/auth/v1/callback`.
3. أضف نطاق `tpabpvhlwpmmbfdkjhoy.supabase.co` إلى إعدادات Apple المطلوبة.
4. أنشئ Sign in with Apple key واحتفظ بملف .p8 بأمان.
5. أدخل Services ID وTeam ID وKey ID وClient Secret الموقّع في إعداد Apple ضمن Supabase Authentication → Sign In / Providers.
6. احفظ الإعدادات واختبر تسجيل الدخول.

## مهم جداً
- لا تضع Client Secret أو ملف Apple .p8 أو Supabase secret/service-role key داخل ملفات الموقع أو GitHub.
- مفاتيح OAuth تحفظ فقط في إعدادات المزود داخل Supabase.
- تسجيل البريد وكلمة المرور مستقل عن Google وApple. يجب تأكيد البريد إذا كان تأكيد البريد مفعّلاً.
- اختبر إنشاء حساب جديد، رسالة التأكيد، تسجيل الدخول، استعادة كلمة المرور، وتسجيل الخروج بعد حفظ الإعدادات.
