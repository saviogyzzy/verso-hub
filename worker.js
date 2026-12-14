self.onmessage=async({data:{data,language,model}})=>{
 try{
 const {pipeline,env}=await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.2')
 env.allowLocalModels=false
 env.backends.onnx.wasm.numThreads=1
 const send=status=>postMessage({status})
 send('Carregando Whisper…')
 const asr=await pipeline('automatic-speech-recognition','onnx-community/whisper-'+model+'_timestamped',{device:'wasm',dtype:'q8',progress_callback:e=>{if(e.status==='progress')send('Modelo • '+e.file+' • '+Math.round(e.progress)+'%')}})
 send('Analisando a voz neste dispositivo…')
 let result=await asr(data,{language,task:'transcribe',chunk_length_s:25,stride_length_s:4,return_timestamps:'word'})
 postMessage({words:result.chunks||[]})
 }catch(e){postMessage({error:'Não foi possível transcrever. '+e.message})}
}
