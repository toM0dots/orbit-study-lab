import {test} from "node:test"
import assert from "node:assert/strict"
import {challengeSet,courseChallenges} from "../server/challenges.mjs"

const date = i => new Date(Date.UTC(2024, 0, 1+i)).toISOString().slice(0,10)
const numbers = s => s.match(/\d+(?:\.\d+)?/g)?.map(Number) ?? []

// Reconstruct answers from the actual prompt, independently of its generator.
function solve({title,question}) {
  const [a,b,c,d,e] = numbers(question)
  switch (title) {
    case "At the turn": return a * (b*b + (d-b)**2) / 2
    case "A growing torque": return a + b*c**3/3
    case "Already stretched": return a*(c*c-b*b)/20000
    case "Keep a gap": {
      let count = 0
      for (let x=0;x<a;x++) for (let y=x+2;y<a;y++) count++
      return count
    }
    case "Same leftovers":
      for (let x=b+1;x<=a*b+c;x++) if (x%a===c && x%b===c) return x
      throw Error("No solution")
    case "One club only": return 2*(a-d)-b-c
    case "Mix the colors": return c*a/(a+b)
    case "Last piece of ribbon": return Math.round(a*100)-b*c
    case "A fraction of the rest": {
      const after = a - a*b/c
      return after - after*d/e
    }
    case "A hidden triangle": return 2*Math.sqrt(a*a-b*b)
    case "Slice parallel to the base": return a*(b*b-c*c)/(b*b)
    case "Touch the river": return Math.round(Math.hypot(a+b,c))
    case "Where the voltage drops": return c*b/(a+b)
    case "How much heat?": return (d-c)*a/b
    case "Energy that leaves": return a*(100-b)/100
    case "A shared ride": return a*b/(a+c)
    case "A growing pull": return a*b + a*(c-b)/2
    case "A guaranteed match": return a*b-a+1
    case "Two steps north": {
      let count=0
      for(let first=0;first<=a;first++) count+=a-first+1
      return count
    }
    case "The sale tag": return a*(100-b)/100
    case "Packed pencils": return (c-b)/a
    case "From the rim": return a/2
    case "Midpoint of a diagonal": return Math.sqrt((a/2)**2+(b/2)**2)
    case "A lamp on a timer": return a*b*60
    case "Shorter, then side by side": return a/(b**2)
    default: throw Error("Missing independent solution for " + title)
  }
}

test("Daily challenges use a stable UTC calendar with real dates", () => {
  for (const invalid of ["2025-02-29","2026-02-31","2025-2-5","2027-13-01","2026-01-02T04:00:00Z", null]) {
    assert.throws(() => challengeSet(invalid), RangeError)
  }
  for (const day of ["1969-12-31","1970-01-01","2024-02-29","2026-12-19"]) {
    const first = challengeSet(day)
    const second = challengeSet(day)
    assert.deepEqual(first,second)
    first[0].choices.length = 0
    assert.equal(second[0].choices.length,4)
  }
})

test("Two years of English and Chinese challenges give the same four choices and correct value", () => {
  const observed = Array.from({length:5},()=>new Map())
  const names = ["AP Physics C: Mechanics","AMC 8","Fundamental Math","Geometry Models","Middle School Physics"]
  const chinese = ["AP 物理 C 力学","AMC 8 数学竞赛","基础数学","几何模型","初中物理"]
  for(let i=0;i<731;i++){
    const en = challengeSet(date(i)), zh = challengeSet(date(i),true)
    assert.deepEqual(en.map(c=>c.course),names)
    assert.deepEqual(zh.map(c=>c.course),chinese)
    en.forEach((item,j)=>{
      assert.equal(item.choices.length,4)
      assert.equal(new Set(item.choices.map(Number)).size,4)
      assert(item.choices.every(x=>typeof x==="string" && Number.isFinite(Number(x))))
      assert(Number.isInteger(item.correct) && item.correct>=0 && item.correct<4)
      assert.deepEqual(zh[j].choices,item.choices)
      assert.equal(zh[j].correct,item.correct)
      assert.equal(Number(item.choices[item.correct]),solve(item),item.question)
      for(const key of ["title","question","hint","explanation"]){
        assert(item[key].trim())
        assert.match(zh[j][key],/\p{Script=Han}/u)
        assert.deepEqual(numbers(item[key]),numbers(zh[j][key]),item[key])
      }
      if (!observed[j].has(item.title)) observed[j].set(item.title,{questions:new Set(),positions:new Set()})
      const seen = observed[j].get(item.title)
      seen.questions.add(item.question)
      seen.positions.add(item.correct)
    })
  }
  for (const course of observed){
    assert.equal(course.size,5)
    for(const {questions,positions} of course.values()){
      assert(questions.size>=15)
      assert.equal(positions.size,4)
    }
  }
})

test("Subject practice has five distinct challenges per course and starts with the mixed prompt", () => {
  assert.throws(()=>courseChallenges("2025-02-29"),RangeError)
  for (let i=0;i<366;i++){
    const day=date(i), en=courseChallenges(day), zh=courseChallenges(day,true)
    assert.deepEqual(en.map(set=>set[0]),challengeSet(day))
    assert.deepEqual(zh.map(set=>set[0]),challengeSet(day,true))
    for(const [j,set] of en.entries()){
      assert.equal(set.length,5)
      assert.equal(zh[j].length,5)
      assert.equal(new Set(set.map(p=>p.title)).size,5)
      assert.equal(new Set(set.map(p=>p.question)).size,5)
      assert.equal(new Set(zh[j].map(p=>p.question)).size,5)
      for(const [k,p] of set.entries()){
        const local=zh[j][k]
        assert.equal(p.course,set[0].course)
        assert.equal(local.course,zh[j][0].course)
        assert.equal(new Set(p.choices.map(Number)).size,4)
        assert.equal(Number(p.choices[p.correct]),solve(p),p.question)
        assert.deepEqual(local.choices,p.choices)
        assert.equal(local.correct,p.correct)
        for (const key of ["question","hint","explanation"]) {
          assert.deepEqual(numbers(p[key]),numbers(local[key]),p[key])
        }
      }
    }
  }
})
