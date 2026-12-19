import {defineRailway,project,service,volume,github} from "railway/iac"

export const partial = "orbit-family"

export default defineRailway(() => {
  const data = volume("orbit-family-data", {sizeMB: 500})
  const web = service("orbit-family", {
    source: github("toM0dots/orbit-study-lab", {branch: "main"}),
    build: {builder: "DOCKERFILE", dockerfilePath: "Dockerfile"},
    healthcheck: "/healthz",
    replicas: 1,
    volumeMounts: {"/data": data}
  })
  return project("orbit-family", {resources: [web, data]})
})
