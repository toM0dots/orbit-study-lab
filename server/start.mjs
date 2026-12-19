import {DatabaseSync} from "node:sqlite"
import {mkdirSync} from "node:fs"
import {resolve,sep} from "node:path"
import {createOrbitServer} from "./app.mjs"
const env=process.env
const port=Number(env.PORT||8080)
const production=env.NODE_ENV==="production"
const host=production?"0.0.0.0":"127.0.0.1"
const origin=env.ORBIT_ORIGIN||(env.RAILWAY_PUBLIC_DOMAIN?"https://"+env.RAILWAY_PUBLIC_DOMAIN:"http://127.0.0.1:"+port)
if(production&&!origin.startsWith("https://"))throw Error("Set ORBIT_ORIGIN to the public HTTPS origin.")
if(production&&!env.ORBIT_DATA_DIR&&!env.RAILWAY_VOLUME_MOUNT_PATH)throw Error("Mount durable storage and set ORBIT_DATA_DIR.")
const dir=resolve(env.ORBIT_DATA_DIR||env.RAILWAY_VOLUME_MOUNT_PATH||".orbit-data")
if(dir===resolve("dist")||dir.startsWith(resolve("dist")+sep))throw Error("Account data must be outside dist")
process.umask(0o077)
mkdirSync(dir,{recursive:true,mode:0o700})
const db=new DatabaseSync(resolve(dir,"orbit.sqlite"))
db.exec("PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON; PRAGMA busy_timeout=5000")
const app=createOrbitServer({db,origin})
app.listen(port,host,()=>console.log("Orbit is listening at "+origin))
for(const signal of ["SIGTERM","SIGINT"])process.once(signal,()=>app.close(()=>db.close()))
