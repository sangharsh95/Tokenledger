import 'server-only'
export async function db(path,payload){
 const key=process.env.SUPABASE_SERVICE_ROLE_KEY
 const url=process.env.SUPABASE_URL
 if(!key||!url)throw Error()
 const headers={apikey:key,'Content-Type':'application/json'}
 if(!key.startsWith('sb_secret_'))headers.Authorization='Bearer '+key
 const res=await fetch(url+'/rest/v1/'+path,{headers,method:payload?'POST':'GET',
   body:payload?JSON.stringify(payload):undefined,cache:'no-store',redirect:'error',signal:AbortSignal.timeout(8000)})
 if(!res.ok)throw Error()
 return res.json()
}
export async function readReport(id){
 if(!/^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(id))return null
 return (await db('tl_reports?select=snapshot,created_at&id=eq.'+id))[0]
}
