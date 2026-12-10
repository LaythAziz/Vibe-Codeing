import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const cors={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type","Access-Control-Allow-Methods":"POST, OPTIONS"};
const json=(v,s=200)=>new Response(JSON.stringify(v),{status:s,headers:{...cors,"Content-Type":"application/json"}});
Deno.serve(async(req)=>{
 if(req.method==="OPTIONS")return new Response("ok",{headers:cors});
 if(req.method!=="POST")return json({error:"Method not allowed"},405);
 const db=createClient(Deno.env.get("SUPABASE_URL")!,Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
 const token=(req.headers.get("Authorization")||"").replace(/^Bearer\s+/i,"");
 const {data:auth}=await db.auth.getUser(token);
 if(!auth.user)return json({error:"Unauthorized"},401);
 return await handler(req,db,auth.user);
});
async function handler(req,db,user){
 const body=await req.json().catch(()=>({}));
 if(typeof body.quiz_id!=="string"||!body.answers||typeof body.answers!=="object")return json({error:"بيانات الاختبار غير مكتملة."},400);
 const {data:quiz}=await db.from("quizzes").select("id,passing_score").eq("id",body.quiz_id).eq("status","published").maybeSingle();
 if(!quiz)return json({error:"الاختبار غير متاح."},404);
 const {data:qs}=await db.from("quiz_questions").select("id,correct_answer,explanation,points").eq("quiz_id",quiz.id);
 if(!qs?.length)return json({error:"لا توجد أسئلة لهذا الاختبار."},409);
 let total=0,earned=0;const feedback=qs.map(q=>{const pts=Number(q.points||1);total+=pts;const ok=JSON.stringify(body.answers[q.id])===JSON.stringify(q.correct_answer);if(ok)earned+=pts;return {question_id:q.id,correct:ok,explanation:q.explanation};});
 const score=Math.round(earned/total*10000)/100,passed=score>=quiz.passing_score;
 const {data:attempt,error}=await db.from("quiz_attempts").insert({quiz_id:quiz.id,user_id:user.id,score,passed,answers:body.answers,submitted_at:new Date().toISOString()}).select("id,score,passed,submitted_at").single();
 if(error)return json({error:"تعذر حفظ النتيجة."},500);
 let xp_awarded=0;if(passed){const ins=await db.from("xp_events").insert({user_id:user.id,event_type:"quiz_passed",points:15,reference_id:quiz.id});if(!ins.error){const {data:p}=await db.from("profiles").select("xp").eq("id",user.id).single();await db.from("profiles").update({xp:Number(p?.xp||0)+15}).eq("id",user.id);xp_awarded=15;}}
 return json({attempt,feedback,earned,total,passing_score:quiz.passing_score,xp_awarded});
}