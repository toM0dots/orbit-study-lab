import {WASI,File,OpenFile,ConsoleStdout,PreopenDirectory} from "@bjorn3/browser_wasi_shim"
export async function synthesize(module,content){
 const out=new File([])
 const args=["flite","-voice","slt","-t",content,"-o","audio.wav"]
 const fds=[new OpenFile(new File([])),ConsoleStdout.lineBuffered(()=>{}),ConsoleStdout.lineBuffered(()=>{}),new PreopenDirectory(".",[["audio.wav",out]])]
 const wasm=new WASI(args,[],fds)
 const inst=await WebAssembly.instantiate(module,{wasi_snapshot_preview1:wasm.wasiImport})
 const code=wasm.start(inst)
 if(code||out.data.byteLength<=44)throw Error("Speech synthesis failed.")
 return out.data
}
