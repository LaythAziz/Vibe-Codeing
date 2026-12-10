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
async function handler(req,db,user){const {error}=await db.auth.admin.deleteUser(user.id);if(error)return json({error:"تعذر حذف الحساب حالياً."},500);return json({success:true});}