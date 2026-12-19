// Order and page references follow the 15 supplied images. No page 16 was in the upload.
export const juniorPlan={
 "Heat and engines":"jHeat jWater jEngine",
 "Charge and circuits":"jStatic jLoop jAmps jVolts",
 "Resistance and Ohm’s law":"jWire jOhm jNetwork",
 "Electricity at home":"jMeter jPower jJoule jHome",
 "Electricity and magnetism":"jMagnet jCoil jMotor jInduce",
 "Waves and resources":"jWave jEnergy"
}
export const questions=[
 "How can motion warm your hands?",
 "What moves through a lamp and what changes along the way?",
 "How can a longer wire make a lamp dimmer?",
 "What do the numbers on a device and an energy meter tell you?",
 "How can a moving magnet light a lamp?",
 "What carries a signal and what powers its transmitter?"
]
export const pageNames=["内能与比热容","热量、热机与电荷","电路与电流","电流表与电压表","串并联电压与电阻","滑动变阻器","欧姆定律与伏安法","电功与电功率","焦耳定律与家庭电路","安全用电与磁极","磁场与地磁场","电流的磁效应","电动机与电磁感应","电动机与发电机","电磁波与能源"]
const rows=[
 ["jHeat","内能与扩散",[1],/内能|扩散|分子|热传递|\b(?:diffusion|internal energy|particles?|heat transfer)\b/],
 ["jWater","比热容与热量",[1,2],/比热|吸热|放热|热量|\b(?:specific heat|heat capacity|calorimetry)\b/],
 ["jEngine","热机效率与热值",[2],/热机|热值|冲程|燃料|\b(?:heat engines?|fuel|engine efficiency)\b/],
 ["jStatic","电荷与静电",[2,3],/电荷|静电|验电器|摩擦起电|\b(?:electrons?|static electricity|electric charge|electroscope)\b/],
 ["jLoop","串联与并联",[3],/串联|并联|断路|通路|短路|开关|\b(?:series|parallel|open circuit|short circuit|switches|switch)\b/],
 ["jAmps","电流与电流表",[3,4],/电流表|电流|干路|支路|\b(?:ammeters?|current|milliamps?)\b/],
 ["jVolts","电压与电压表",[4,5],/电压表|电压|电势差|\b(?:voltmeters?|voltage|potential difference)\b/],
 ["jWire","电阻与滑动变阻器",[5,6],/滑动变阻器|变阻器|电阻率|电阻|电阻丝|横截面积|\b(?:rheostat|variable resistor|resistivity|wire length|resistance)\b/],
 ["jOhm","欧姆定律与伏安法",[6,7],/欧姆定律|伏安法|\bohm(?:'s|s)? law\b/],
 ["jNetwork","串并联等效电阻",[7],/串并联等效电阻|等效电阻|并联电阻|串联电阻|总电阻|\b(?:equivalent resistance|resistors? in (?:series|parallel)|parallel resistors?|series resistors?)\b/],
 ["jMeter","电功与电能表",[8],/电能表|电表|电功(?!率)|千瓦时|度电|\b(?:energy meter|kwh|kilowatt.hours?|electric bill)\b/],
 ["jPower","电功率与额定电压",[8],/电功率|额定电压|额定功率|实际功率|亮度|\b(?:electric power|rated voltage|brightness|wattage|rated power|half (?:the )?voltage)\b/],
 ["jJoule","焦耳定律与电热",[8,9],/焦耳定律|电热|热效应|\b(?:joule(?:'s law| heating)|resistive heating)\b/],
 ["jHome","家庭电路与安全用电",[9,10],/家庭电路|安全用电|保险丝|过载|断路器|\b(?:overload|household|fuses?|circuit breaker|electrical safety)\b/],
 ["jMagnet","磁极与磁场",[10,11],/磁场|磁极|磁感线|地磁|磁铁|磁体|指南针|\b(?:magnets?|compass|magnetic (?:field|poles?))\b/],
 ["jCoil","电流的磁效应",[12,13],/电流的磁效应|奥斯特|电磁铁|安培定则|螺线管|\b(?:oersted|electromagnets?|solenoid|right.hand rule)\b/],
 ["jMotor","磁场对电流的作用",[13,14],/磁场对电流|电动机|电机原理|磁力|\b(?:motors?|motor effect|magnetic force)\b/],
 ["jInduce","电磁感应与发电机",[13,14],/电磁感应|发电机|感应电流|法拉第|\b(?:induction|faraday|generators?|induced current)\b/],
 ["jWave","电磁波与通信",[14,15],/电磁波|波长|频率|通信|光纤|\b(?:electromagnetic waves?|spectrum|wavelength|frequency|radio waves?)\b/],
 ["jEnergy","能源与可持续发展",[15],/能源|可再生|可持续|\b(?:renewables?|nonrenewable|solar power|energy resources|sustainability)\b/]
]
export const jInfo=Object.fromEntries(rows.map(([topic,cn,pages,alias],i)=>[topic,{topic,cn,pages,alias,index:i+1}]))
export function juniorTopic(q){
 const entries=Object.values(jInfo)
 const title=entries.find(s=>q.includes(s.cn))
 if(title)return title.topic
 if(/(?:电动机|motor|磁力)/.test(q))return "jMotor"
 if(/(?:发电机|感应电流|电磁感应|induc(?:e|ed|tion)|generator)/.test(q))return "jInduce"
 if(/(?:磁场|磁铁|磁极|magnet|magnetic field|coil)/.test(q)&&/(?:电流|通电|current)/.test(q))return "jCoil"
 if(/(?:串联|并联)/.test(q)&&/(?:电流|电压|电阻)/.test(q))return /电阻/.test(q)?"jNetwork":/电压/.test(q)?"jVolts":"jAmps"
 if(/(?:功率|power).*(?:电压|voltage)|(?:电压|voltage).*(?:功率|power)/.test(q))return "jPower"
 if(/(?:电阻|resistance).*(?:电流|current)|(?:电流|current).*(?:电阻|resistance)/.test(q)&&!/电热|焦耳|joule|heating|变阻器|rheostat/.test(q))return "jOhm"
 const page=q.match(/(?:第\s*|page\s*)(\d{1,2})(?:\s*页|\b)/)
 if(page){
  const related=entries.filter(s=>s.pages.includes(+page[1]))
  return related.find(s=>s.alias.test(q))?.topic||related.find(s=>s.pages[0]===+page[1])?.topic||related[0]?.topic
 }
 return entries.sort((a,b)=>(q.match(b.alias)?.[0]?.length||0)-(q.match(a.alias)?.[0]?.length||0)).find(s=>s.alias.test(q))?.topic
}
