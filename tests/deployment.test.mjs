import test from "node:test"
import assert from "node:assert/strict"
import plan from "../.railway/railway.ts"

test("Railway definition points to the public source, single SQLite volume and health check",()=>{
 const {resources}=plan()
 const app=resources.find(r=>r.type==="service")
 const volume=resources.find(r=>r.type==="volume")
 assert.deepEqual(app.source,{type:"github",repo:"toM0dots/orbit-study-lab",branch:"main"})
 assert.equal(app.build.dockerfilePath,"Dockerfile")
 assert.equal(app.deploy.numReplicas,1)
 assert.equal(app.deploy.healthcheckPath,"/healthz")
 assert.equal(app.volumeAttachments[volume.name].mountPath,"/data")
 assert.equal(app.volumeAttachments[volume.name].volume,volume.address)
})
