import { NextResponse } from 'next/server';
export const runtime='nodejs';
export async function POST(request:Request){
 const base=process.env.OLLAMA_BASE_URL;const model=process.env.OLLAMA_MODEL;
 if(!base||!model)return NextResponse.json({error:'Local AI is not configured. Set OLLAMA_BASE_URL and OLLAMA_MODEL, then run Ollama with that model.'},{status:503});
 let body:{name?:string;business?:string;enquiry?:string;tone?:string;purpose?:string};
 try{body=await request.json();}catch{return NextResponse.json({error:'Request body must be valid JSON.'},{status:400});}
 const {name,business,enquiry,tone,purpose}=body;
 if(!enquiry?.trim()||enquiry.length>2000)return NextResponse.json({error:'Provide an enquiry (up to 2,000 characters).'}, {status:400});
 const prompt=`Write four concise, personalized email drafts: initial response, first follow-up, second follow-up, and final follow-up. The drafts are for a real business owner to review; do not claim a message has been sent. Be respectful, natural, and never deceptive or pushy. Include a clear opt-out line in follow-ups. Customer name: ${name?.slice(0,120)||'Customer'}. Business: ${business?.slice(0,160)||'the business'}. Enquiry: ${enquiry}. Tone: ${tone?.slice(0,80)||'warm and professional'}. Purpose: ${purpose?.slice(0,160)||'helpfully respond and invite a next step'}. Return plain text with headings for each of the four drafts.`;
 try{const response=await fetch(`${base.replace(/\/$/,'')}/api/generate`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({model,prompt,stream:false}),signal:AbortSignal.timeout(90000)});if(!response.ok)return NextResponse.json({error:`Local model returned HTTP ${response.status}. Check the Ollama service and model.`},{status:502});const result=await response.json();if(typeof result.response!=='string'||!result.response.trim())return NextResponse.json({error:'The local model returned no message text.'},{status:502});return NextResponse.json({drafts:result.response});}catch{return NextResponse.json({error:'Could not reach the local Ollama service. Start it and try again.'},{status:502});}
}
