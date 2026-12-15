export const catalog = [
  {"provider":"OpenAI","name":"GPT-6.3 Astra","input":8,"output":40,"read":0.4,"write":10,"tiers":"FFFFFF","batch":0.5,"source":"https://developers.openai.com/api/docs/pricing"},
  {"provider":"OpenAI","name":"GPT-6.2 Sol","input":2,"output":10,"read":0.1,"write":2.5,"tiers":"BBBBBB","batch":0.5,"source":"https://developers.openai.com/api/docs/pricing"},
  {"provider":"OpenAI","name":"GPT-6.1 Terra","input":1,"output":5,"read":0.05,"write":1.25,"tiers":"BBBBBE","batch":0.5,"source":"https://developers.openai.com/api/docs/pricing"},
  {"provider":"OpenAI","name":"GPT-6 Luna","input":0.1,"output":0.5,"read":0.01,"write":0.125,"tiers":"EBEEEE","batch":0.5,"source":"https://developers.openai.com/api/docs/pricing"},
  {"provider":"Anthropic","name":"Claude Fable 5.2","input":8,"output":40,"read":0.2,"write":10,"tiers":"FFFFFF","batch":0.5,"source":"https://platform.claude.com/docs/en/about-claude/pricing"},
  {"provider":"Anthropic","name":"Claude Opus 5.5","input":4,"output":20,"read":0.2,"write":5,"tiers":"FFFFFF","batch":0.5,"source":"https://platform.claude.com/docs/en/about-claude/pricing"},
  {"provider":"Anthropic","name":"Claude Sonnet 5.5","input":2,"output":10,"read":0.1,"write":2.5,"tiers":"BBBBBB","batch":0.5,"source":"https://platform.claude.com/docs/en/about-claude/pricing"},
  {"provider":"Anthropic","name":"Claude Haiku 5.5","input":0.1,"output":0.5,"read":0.01,"write":0.125,"tiers":"EBEEEE","batch":0.5,"source":"https://platform.claude.com/docs/en/about-claude/pricing"},
  {"provider":"Google","name":"Gemini 4 Carbon","input":4,"output":20,"read":0.2,"write":null,"tiers":"FFFFFF","batch":0.5,"source":"https://ai.google.dev/gemini-api/docs/pricing"},
  {"provider":"Google","name":"Gemini 4 Neon","input":3,"output":15,"read":0.15,"write":null,"tiers":"BBBFBB","batch":0.5,"source":"https://ai.google.dev/gemini-api/docs/pricing"},
  {"provider":"Google","name":"Gemini 4 Hydrogen","input":1.5,"output":7.5,"read":0.075,"write":null,"tiers":"BBBBBB","batch":0.5,"source":"https://ai.google.dev/gemini-api/docs/pricing"},
  {"provider":"Mistral","name":"Mistral Large 4","input":0.7,"output":2.1,"read":0.07,"write":null,"tiers":"BBBBBB","batch":0.5,"source":"https://docs.mistral.ai/models/mistral-large-4-0"},
  {"provider":"Mistral","name":"Mistral Small 4","input":0.15,"output":0.6,"read":null,"write":null,"tiers":"BBBEBE","batch":0.5,"source":"https://docs.mistral.ai/models/mistral-small-4-0-26-03"},
  {"provider":"Mistral","name":"Ministral 3 (3B)","input":0.1,"output":0.1,"read":null,"write":null,"tiers":"EEEEEE","batch":0.5,"source":"https://docs.mistral.ai/models/ministral-3-3b-25-12"},
  {"provider":"DeepSeek","name":"DeepSeek V4 Pro","input":1.32,"output":3.96,"read":0.044,"write":null,"tiers":"BBBBBB","batch":null,"source":"https://api-docs.deepseek.com/quick_start/pricing"},
  {"provider":"DeepSeek","name":"DeepSeek Flash","input":0.3,"output":1.2,"read":0.006,"write":null,"tiers":"EBEEEB","batch":null,"source":"https://api-docs.deepseek.com/quick_start/pricing"},
  {"provider":"Groq","name":"GPT OSS 120B","input":0.33,"output":0.71,"read":0.165,"write":null,"tiers":"BBBBBB","batch":0.5,"source":"https://console.groq.com/docs/models"},
  {"provider":"Groq","name":"GPT OSS 20B","input":0.17,"output":0.36,"read":0.085,"write":null,"tiers":"EBEEEE","batch":0.5,"source":"https://console.groq.com/docs/models"},
  {"provider":"Groq","name":"Qwen3.8 27B (preview)","input":0.8,"output":4,"read":null,"write":null,"tiers":"XXXXXX","batch":null,"source":"https://console.groq.com/docs/models"}
]
export type Model = typeof catalog[number]
export function rates(m:Model,tokens:number,offPeak:boolean){
  const scale=m.provider==='DeepSeek'&&offPeak?0.5:
    m.name==='Claude Haiku 5.5'&&tokens>100000?5:1
  const scaled=(n:number|null)=>n===null?null:Number((n*scale).toFixed(6))
  return {
    input:scaled(m.input)!,output:scaled(m.output)!,
    read:scaled(m.read),write:scaled(m.write),
    batch:m.batch, unsupported:m.provider==='OpenAI'&&tokens>272000
  }
}
export function tier(m:Model,index:number){
  const code=m.tiers[index]
  return code==='F'?'Frontier':code==='B'?'Balanced':code==='E'?'Economy':'Preview only'
}
