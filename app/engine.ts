export const options={
  Provider:['OpenAI','Anthropic','Google','Mistral','DeepSeek','Groq'],
  Task:['Chat','Classification / extraction','Summarisation','Code generation','RAG / Q&A','Agentic / multi-step'],
  Quality:['Must stay frontier','Good enough is fine','Cheapest that works']
}
export const sample={Provider:'OpenAI',Model:'Example A',Task:'Chat',Quality:options.Quality[1],
  'Monthly requests':'40000','Input tokens / request':'1200','Output tokens / request':'300',
  'Input $ / million':'2','Output $ / million':'8','Repeated prefix (%)':'25','Can wait 24 hours (%)':'10'}
export type Line=typeof sample
export const keys=Object.keys(sample) as (keyof Line)[]
export function cost(row:Line){
  for(const k of keys.slice(4)){
    const n=Number(row[k])
    if(!row[k].trim() || !Number.isFinite(n) || n<0 || n>(k.includes('%')?100:1e12))return null
    if(k.includes('request') && !Number.isInteger(n))return null
  }
  const scale=Number(row['Monthly requests'])/1e6
  const input=scale * Number(row['Input tokens / request']) * Number(row['Input $ / million'])
  const output=scale * Number(row['Output tokens / request']) * Number(row['Output $ / million'])
  return {input,output,total:input+output}
}
export function restore(raw:string|null):Line[]{
  try{
    const rows=JSON.parse(raw||'null')
    if(Array.isArray(rows)&&rows.length&&rows.every(r=>r&&keys.every(k=>typeof r[k]==='string')))return rows
  }catch{}
  return [sample]
}
