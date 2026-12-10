import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const cors={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type","Access-Control-Allow-Methods":"POST, OPTIONS"};
const json=(v,s=200)=>new Response(JSON.stringify(v),{status:s,headers:{...cors,"Content-Type":"application/json"}});
Deno.serve(async(req)=>{if(req.method==="OPTIONS")return new Response("ok",{headers:cors});if(req.method!=="POST")return json({error:"Method not allowed"},405);const db=createClient(Deno.env.get("SUPABASE_URL")!,Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);const token=(req.headers.get("Authorization")||"").replace(/^Bearer\s+/i,"");const {data:auth}=await db.auth.getUser(token);if(!auth.user)return json({error:"Unauthorized"},401);return await handler(req,db,auth.user);});
async function handler(req,db,user){
 const {user_id:requested,course_id}=await req.json().catch(()=>({}));
 const target=requested||user.id;
 if(!course_id)return json({error:"course_id is required"},400);
 const {data:staff}=await db.from("profiles").select("role").eq("id",user.id).single();
 if(target!==user.id&&!["admin","instructor"].includes(staff?.role||""))return json({error:"Forbidden"},403);
 const {data:mods}=await db.from("modules").select("id").eq("course_id",course_id);const mids=(mods||[]).map(x=>x.id);if(!mids.length)return json({error:"Course has no modules"},404);
 const {data:ls}=await db.from("lessons").select("id").eq("status","published").in("module_id",mids);const lids=(ls||[]).map(x=>x.id);if(!lids.length)return json({error:"Course has no lessons"},404);
 const {data:done}=await db.from("lesson_progress").select("lesson_id").eq("user_id",target).eq("completed",true).in("lesson_id",lids);
 if(new Set((done||[]).map(x=>x.lesson_id)).size!==lids.length)return json({error:"لم يكتمل المسار بعد.",completed:done?.length||0,total:lids.length},409);
 const {data:qs}=await db.from("quizzes").select("id,lesson_id").eq("status","published").in("lesson_id",lids);
 const {data:attempts}=await db.from("quiz_attempts").select("quiz_id,passed").eq("user_id",target).eq("passed",true).in("quiz_id",(qs||[]).map(x=>x.id));
 const passed=new Set((attempts||[]).map(x=>x.quiz_id));
 if((qs||[]).some(q=>!passed.has(q.id)))return json({error:"أكمل اختبارات الدروس واجتزها قبل طلب الشهادة.",passed:passed.size,total:qs?.length||0},409);
 const {data:p}=await db.from("profiles").select("full_name").eq("id",target).single();
 const {data:certificate,error}=await db.from("certificates").upsert({user_id:target,course_id,recipient_name:p?.full_name||"Vibe Coding Learner"},{onConflict:"user_id,course_id"}).select("certificate_code,recipient_name,issued_at").single();
 if(error)return json({error:"Certificate issuance failed"},500);
 return json({certificate});
}