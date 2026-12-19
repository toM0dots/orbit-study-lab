import {chownSync} from "node:fs"

// Railway attaches /data when the container starts. Drop privileges before serving.
if(process.getuid()===0){
  if((process.env.ORBIT_DATA_DIR||process.env.RAILWAY_VOLUME_MOUNT_PATH)!=="/data")
    throw Error("Mount the account volume at /data")
  chownSync("/data",1000,1000)
  process.setgroups([])
  process.setgid(1000)
  process.setuid(1000)
}
await import("./start.mjs")
