-- Seed the published Vibe Coding foundation course.
insert into public.courses(slug,title,description,level,status,sort_order)
values('vibe-coding-foundations','أساسيات Vibe Coding','مسار عملي من فهم الويب وكتابة الطلبات إلى الاختبار والنشر.','beginner','published',1)
on conflict(slug) do update set title=excluded.title,description=excluded.description,status='published';
insert into public.modules(course_id,title,description,sort_order)
select c.id,x.title,x.description,x.n from public.courses c cross join (values
('الانطلاق والمفاهيم','تعرّف على الأكاديمية وطريقة Vibe Coding والويب.',1),
('البناء والأدوات','تعلّم الواجهة والأدوات ودورة التطوير.',2),
('البيانات والجودة','تعامل مع Git وواجهات API وقواعد البيانات والأمان.',3),
('الإطلاق والاستمرار','اختبر مشروعك وانشره وواصل التعلم.',4)
) x(title,description,n) where c.slug='vibe-coding-foundations'
and not exists(select 1 from public.modules m where m.course_id=c.id and m.sort_order=x.n);
insert into public.lessons(module_id,legacy_id,slug,title,summary,duration_minutes,sort_order,status)
select m.id,x.id,x.slug,x.title,x.summary,x.duration,x.id,'published'
from public.courses c join public.modules m on m.course_id=c.id
cross join (values
(1,'welcome','ما هي أكاديمية Vibe Coding؟','ابدأ من الفكرة وافهم كيف تتعلّم وتبني منتجك.',4),(2,'what-is-vibe-coding','ما هو Vibe Coding؟','طريقة بناء البرمجيات بالتعاون مع الذكاء الاصطناعي.',6),(3,'how-the-web-works','كيف يعمل الويب؟','المتصفح والخادم والنطاق والاستضافة.',8),(4,'html-css-javascript','HTML وCSS وJavaScript','الهيكل والمظهر والتفاعل في صفحات الويب.',12),(5,'professional-prompting','كتابة Prompt احترافي','حوّل طلبك من فكرة عامة إلى تعليمات قابلة للتنفيذ.',10),(6,'choosing-tools','اختيار الأدوات','اختر الأدوات وفق احتياج المشروع لا وفق الضجة.',7),(7,'first-project','بناء أول مشروع','أنشئ مشروعاً صغيراً وتعلّم دورة البناء.',18),(8,'debugging','اكتشاف الأخطاء وإصلاحها','اقرأ الأخطاء واعزل السبب واختبر الإصلاح.',12),(9,'git-github','Git وGitHub','احفظ تاريخ مشروعك وشاركه بأمان.',10),(10,'apis-databases','APIs وقواعد البيانات','افهم تبادل البيانات والتخزين.',14),(11,'security-privacy','الأمان والخصوصية','احمِ الأسرار والبيانات وصلاحيات المستخدمين.',12),(12,'testing-deployment','الاختبار والنشر','تحقق من الجودة وانشر مشروعك.',14),(13,'project-lab','مختبر المشاريع','حوّل المعرفة إلى تطبيقات عملية.',15),(14,'prompt-library','مكتبة Prompts','استخدم قوالب قابلة للتخصيص.',8),(15,'four-week-plan','خطة تعلّم لأربعة أسابيع','نظّم وقتك وابنِ عادة تعلّم مستمرة.',6),(16,'developer-glossary','قاموس المصطلحات','راجع أهم مفردات التطوير.',8),(17,'faq','الأسئلة الشائعة','إجابات عن أسئلة الرحلة التعليمية.',5)
) x(id,slug,title,summary,duration)
where c.slug='vibe-coding-foundations' and m.sort_order=case when x.id<=3 then 1 when x.id<=8 then 2 when x.id<=12 then 3 else 4 end
on conflict(legacy_id) do update set title=excluded.title,summary=excluded.summary,status='published';
insert into public.quizzes(lesson_id,title,description,passing_score,status)
select l.id,'اختبار: '||l.title,'اختبر فهمك لما تعلمته في هذا الدرس.',70,'published'
from public.lessons l where l.legacy_id between 1 and 17
and not exists(select 1 from public.quizzes q where q.lesson_id=l.id);
-- Four practice projects with explicit requirements and assessment rubrics.
insert into public.project_challenges(slug,title,description,requirements,rubric,level,status,sort_order) values
('personal-profile','صفحة شخصية','أنشئ صفحة تعريفية تعرض هويتك ومهاراتك ومشاريعك.','["قسم تعريفي واضح","قائمة مهارات ومشاريع","روابط تواصل تعمل","تصميم متجاوب ويدعم RTL"]','[{"criterion":"وضوح المحتوى","weight":20},{"criterion":"جودة الواجهة","weight":25},{"criterion":"التجاوب","weight":20},{"criterion":"عمل الروابط","weight":15},{"criterion":"نظافة الكود","weight":20}]','beginner','published',1),
('task-manager','مدير مهام','ابنِ تطبيق مهام يسمح بالإضافة والتعديل والحذف وتحديد الإنجاز.','["إضافة مهمة","تعديل وحذف","تحديد مكتملة","حفظ بعد تحديث الصفحة","واجهة هاتف"]','[{"criterion":"الوظائف الأساسية","weight":35},{"criterion":"حفظ البيانات","weight":20},{"criterion":"التجربة والتصميم","weight":25},{"criterion":"تنظيم الكود","weight":20}]','beginner','published',2),
('product-catalog','كتالوج منتجات','أنشئ كتالوجاً ببحث وتصنيفات وتفاصيل.','["بطاقات منتجات","بحث فوري","تصفية حسب التصنيف","صفحة تفاصيل","حالات فارغة واضحة"]','[{"criterion":"البحث والتصفية","weight":30},{"criterion":"عرض البيانات","weight":25},{"criterion":"التجاوب","weight":20},{"criterion":"سهولة الاستخدام","weight":25}]','intermediate','published',3),
('database-app','تطبيق متصل بقاعدة بيانات','أنشئ تطبيقاً يقرأ البيانات ويضيفها ويحدّثها مع صلاحيات.','["اتصال Backend","عمليات CRUD","مصادقة مستخدم","صلاحيات آمنة","معالجة الأخطاء"]','[{"criterion":"صحة العمليات","weight":30},{"criterion":"المصادقة والصلاحيات","weight":30},{"criterion":"معالجة الأخطاء","weight":20},{"criterion":"تجربة الاستخدام","weight":20}]','advanced','published',4)
on conflict(slug) do update set title=excluded.title,description=excluded.description,status='published';
