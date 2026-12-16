self.onmessage=async({data:{data,language,model}})=>{
 try{
 const {pipeline,env}=await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.2')
 env.allowLocalModels=false
 env.backends.onnx.wasm.numThreads=1
 const send=status=>postMessage({status})
 send('Carregando Whisper…')
 const asr=await pipeline('automatic-speech-recognition','onnx-community/whisper-'+model+'_timestamped',{device:'wasm',dtype:'q8',progress_callback:e=>{if(e.status==='progress')send('Modelo • '+e.file+' • '+Math.round(e.progress)+'%')}})
 const step=22*16000,words=[],total=Math.ceil(data.length/step)
 for(let start=0,part=1;start<data.length;start+=step,part++){
  const left=Math.max(0,start-32000),end=Math.min(data.length,start+step)
  send('Analisando voz • bloco '+part+' de '+total+' • '+Math.floor(start*100/data.length)+'%')
  const result=await asr(data.subarray(left,Math.min(data.length,end+32000)),{language,task:'transcribe',return_timestamps:'word'})
  for(const w of result.chunks||[]){
   const [a,b]=w.timestamp||[]
   if(!Number.isFinite(a))continue
   const mid=left+8000*(a+(b??a))
   if(mid>=start&&mid<end)words.push({text:w.text,timestamp:[a+left/16000,(b??a)+left/16000]})
  }
 }
 postMessage({words})
 }catch(e){postMessage({error:'Não foi possível transcrever. '+e.message})}
}
