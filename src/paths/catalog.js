import {juniorLessons} from "../junior/models.js"
import {geometryModels} from "../geometry/models.js"
import {contestGeometry} from "./contestGeometry.js"
import {contestNumbers} from "./contestNumbers.js"
import {foundations} from "./foundations.js"
import {basicNumbers} from "./basicNumbers.js"
export const additions={...foundations,...basicNumbers,...contestGeometry,...contestNumbers}
const catalog={...additions,...geometryModels,...juniorLessons}
export const column=field=>Object.fromEntries(Object.entries(catalog).map(([k,r])=>[k,r[field]]))
export const newLessons=Object.entries(catalog).map(([topic,r])=>({...r,topic}))
