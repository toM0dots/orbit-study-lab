// Each lesson keeps its explanation, worked lines, plausible error, tutor
// turns and ungraded diagnostic together, with a pointer into the private plan.
function turn(row){
 const [prompt,correct,other,hint,explain]=row.split("|")
 if(!explain||correct===other)throw Error(prompt)
 return {prompt,correct,other,hint,explain}
}
export function lesson(title,ref,prereq,hook,insight,tex,work,first,second,apply,check,smaller,bridge){
 const [a,b,c,i,error,reason]=work.split("|")
 const [question,right,misread,alternative,misconception,why]=check.split("|")
 const tiny=smaller.split("|")
 if(!reason||tiny.length!==4||!why)throw Error(title)
 const [primary,...more]=ref.split(" ")
 const checks=[turn(first),turn(second)]
 return {title,ref:primary,more,anchor:title,summary:insight,idea:checks[0].explain+" "+checks[1].explain,
  tex,example:a+". "+b+". "+c+".",checks,apply:apply.split("|"),moves:[a,b,c,+i,error,reason],
  story:{hook,insight,bridge},probe:{skill:title,prereq,question,choices:[right,misread,alternative],
   misconception,hint:tiny[0],why},smaller:tiny}
}
