import React,{useContext} from "react"
import {Locale} from "./zh/i18n.js"
import {challenges,license,changes} from "./junior/community.js"
import {publications} from "./junior/reading.js"
import {bookTitle} from "./geometry/outline.js"

const external={target:"_blank",rel:"noopener noreferrer",referrerPolicy:"no-referrer"}
export default function DeveloperNote(){
 const zh=useContext(Locale),t=(a,b)=>zh?b:a
 return <section className="pref"><details className="dev-note">
 <summary>{t("Developer’s Note","开发者说明")}</summary>
 <h3>{t("Course materials","课程资料")}</h3>
 <p>{bookTitle} · 杨杨老师{!zh&&" · Student edition"}</p>
 <p>人教版九上物理 · 期末复习重点梳理 · 好学熊资料库</p>
 <h3>{t("Physics challenges","物理挑战题")} · Physics Stack Exchange</h3>
 <p>{t(changes,"Orbit 将原题改编并翻译为适合九年级的题目，增加了预测、选项、提示与分步讲解。")} {t("These adaptations are shared under","这些改编题均采用")} <a {...external} href={license("4.0")}>CC BY-SA 4.0</a>{t("."," 许可。")}</p>
 <ol>{challenges.map(({source:s,en,zh:cn})=><li key={s.id}>
 <strong>{zh?cn[0]:en[0]}</strong> · {s.author}<br/>
 <a {...external} href={s.link} lang="en">{s.title}</a><br/>
 {s.versions.map((version,i)=><React.Fragment key={version}>{i?t(" · Edits "," · 修订 "):t("Original ","原作 ")}<a {...external} href={license(version)}>CC BY-SA {version}</a></React.Fragment>)}
 </li>)}</ol>
 <h3>{t("Further practice","拓展练习")}</h3>
 <p>{t("The Chinese practice set was written for Orbit. External links open the original papers. Downloads may require sign-in.","中文题库为 Orbit 原创。拓展链接指向站外原题，下载可能需要登录。")}</p>
 {publications.map(([name,site,url])=><p key={url}><a {...external} href={url}>{name}</a> · {site}</p>)}
 <a {...external} href="./notices.txt">{t("Third-party notices","第三方声明")}</a>
 </details></section>
}
