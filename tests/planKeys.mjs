// Independent answer keys for the first mixed example, challenge, and check.
const solutions={"translate":[3,13,"$7"],"inequality":[3,4,5],"factor":[5,3,5],"vieta":[29,9,8],"sequence":[11,8,18],"prime":[6,6,5],"gcd":[2,12,4],"lcm":[12,36,24],"residue":[1,0,4],"angleChase":[112,44,"120°"],"gridArea":[6,5,12],"baseRatio":[8,2,24],"bands":[10,21,"5 m²"],"garden":[12,12,10],"cornerCuts":[8,10,68],"lens":[8,8,"32π − 64"],"butterfly":[8,36,12],"cevians":[8,4,30],"conditional":[10,90,"5/12"],"expected":[5,2,3],"backsolve":[2,3,9],"estimate":[4,4,8],"equivFrac":[6,6,12],"minusFrac":["1/10","2/5","1/2"],"rateUnit":[3,5,"$3"],"both":[3,3,4],"clear":[6,12,15],"models":[2,10,7],"rays":[4,5,1],"angleKinds":[337,145,"Q"],"turn":[79,109,"117°"],"isos":[78,76,"65°"],"tiles":[30,26,16],"shear":[40,4,32],"trap":[26,6,18],"frame":[64,44,62],"house":[50,76,30],"arch":[121.12,44.56,"5π cm"],"pyth":[10,6,13],"trigRatio":[6,6,"3/4"],"roots":[2,5,6],"squareForm":[4,3,16]}
Object.assign(solutions,{
 gArms:[3,3,7],gFold:[6,3,14],gCycle:[3,-3,7],gRiver:[30,9,70],gPinwheel:[225,60,1225],
 gMid:[3,6,7],gSpin:[3,18,7],gHalf:[18,81,42],gLadder:[3,6,7],gFeet:[6,3,14],
 gScale:[6,9,14],gTrace:[3,12,7],gEqual:[30,12,70],gFermat:[9,8,21],gHidden:[6,12,14],
 gRatio:[6,12,14],gBeam:[3,3,7],gCyclic:[142,142,130],gChord:[24,15,56],gCompass:[24,18,56],
 gWeight:[3,6,7],gProduct:[3,6,7],gVertex:[3,-6,7],gIsos:[9,27,49],gPara:[9,27,49],
 gRhombus:[18,3,42],gSlope:[3,9,7],gSimilar:[9,27,49],gArea:[27,9,343],gCases:[24,-12,56]
})
Object.assign(solutions,{
 jHeat:[6,9,14],jWater:[63,35,147],jEngine:[15,30,35],jStatic:[4,6,12],jLoop:[6,3,14],
 jAmps:[90,440,170],jVolts:[3,9,7],jWire:[9,3,21],jOhm:[30,15,70],jNetwork:[3,9,7],
 jMeter:[180,750,420],jPower:[9,3,49],jJoule:[54,18,294],jHome:[6,5,10],jMagnet:[6,4,14],
 jCoil:[6,3,14],jMotor:[12,12,28],jInduce:[9,18,21],jWave:[150,6,50],jEnergy:[22,9,62]
})
export const expectedGroup=i=>Object.fromEntries(Object.entries(solutions).map(([k,v])=>[k,v[i]]))

