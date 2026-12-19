// UI phrases are separate from lesson content. Full phrases take priority over
// the shorter labels used in plots. Nothing here is used for grading.
const words=Object.create(null)
function lines(s){
 for(const line of s.trim().split("\n")){
  const [en,zh]=line.split("|")
  if(zh)words[en]=zh
 }
}
lines(`
Time|时间
Speed|速率
Width|宽
Step|步骤
Speed factor|速度倍数
Draining step|放水步骤
Garden width|花园宽度
Original|原题
杨杨老师 · Student edition|杨杨老师 · 学生版
* Orbit bonus for numbers skipped in the student edition.|* 学生版缺少这些题号，已补充 Orbit 原创题。
. Try this Orbit problem instead.|。试试 Orbit 补充题。
You said that was a guess. Want to try a new example?|刚才是猜出来的，要再试一道题吗？
Ready to revisit|可以复习了
Revisit tomorrow|明天复习
the first question|开场问题
the follow-up|追问
the visual problem|图示问题
using the idea in a new case|举一反三
a calculation|计算
a challenge|挑战
finding an error|找出错误
a quick check|小测
the prediction|预测
a new example|新例题
a request for help|提问
A spring compressed by a moving cart.|运动的小车压缩弹簧。
The remaining water and the amount lost on this step.|剩余水量和这一步流出的水量。
A garden with a fixed perimeter and the matching point on the area curve. Horizontal axis in meters and vertical axis in square meters.|周长固定的花园和面积曲线上对应的点。横轴表示米，纵轴表示平方米。
The ball follows a parabola. At the highest point velocity is horizontal while gravity points straight down.|小球沿抛物线运动。在最高点，速度水平，重力竖直向下。
My classes|我的课程
Settings|设置
Add materials|添加资料
Close courses|关闭课程
Choose course|选择课程
Choose lesson|选择课程内容
Course plan|课程大纲
Course materials|课程资料
Study progress|学习进度
Saved lessons|已收藏的课
Open course|进入课程
Materials|资料
Added materials|已添加的资料
Added courses|已添加的课程
Drop course materials|拖入课程资料
Saved|收藏
Progress|进度
Home|首页
I’ll save this for tomorrow when you open Orbit.|明天打开 Orbit 时，我会提醒你。
Mira reminders paused until tomorrow.|今天不再提醒你。
Mira’s suggestion cleared.|已清除这条建议。
Mira’s notes cleared. Your course progress is unchanged.|已清除 Mira 的记录，课程进度保留。
Units|单元
Lessons|课程
lessons|课
lesson|课
Last opened ·|上次学习 ·
Lesson|课次
of| / 
complete|已完成
solved|已解答
learned|已掌握
Learn|学习
Read lesson|阅读本课
Practice|练习
practice|练习
Flashcards|记忆卡
flashcards|记忆卡
Back to lesson|返回本课
Bookmark lesson|收藏本课
Remove bookmark|取消收藏
Start|开始
Continue|继续
Complete|已完成
Review|复习
Course complete|本课程已完成
Lesson complete|本课已完成
See the connection|看看它们的联系
See the reasoning|看看解题思路
See the derivation|展开推导
Try it yourself|自己试一试
Ask about this problem|问问这道题
Review the course|复习全课
Review this unit|复习本单元
Next in the outline ·|大纲下一课 ·
Try again|再试一次
More practice|更多练习
Previous lesson|上一课
Next lesson|下一课
Worked example|例题详解
Apply the idea|动手应用
Explore a new case|换个情境
Continue to|下一课 ·
Return to|回到
Lesson tools|学习工具
Which line needs a correction?|哪一步需要改正？
See the diagram|查看图示
Corrected line|已更正的步骤
That line works.|这一步是对的。
Try again.|再试一次。
Different problem|换一题
See solution|查看解法
This lesson|本课练习
Unit review|单元复习
Class review|全课复习
Every problem solved on the first try.|每道题都一次答对了。
New set|再来一组
Retry missed|重做错题
Return to lesson|返回本课
Hide hint|收起提示
Hint|提示
That’s right.|答对了。
The answer is|答案是
Check again|再次核对
Check answer|核对答案
Try the next question for a different problem.|下一题会换个情境。
Practice complete|练习完成
on the first try|题一次答对
Retry|重试
Practice set|练习范围
One idea needed another try.|有一道题值得再试一次。
problems needed another try.|道题需要再试一次。
See results|查看结果
Next question|下一题
Predict|预测
Explore|探索
Solve|解题
Challenge|挑战
Find the error|找出错误
Undo|撤销
Reset|重置
Decrease|减小
Increase|增大
Tap a row, then choose its partner.|先点一行，再选出与它匹配的项。
Choose a partner for the highlighted row.|为选中的一行配对。
Interactive practice|互动练习
filled|格已涂色
selected|项已选
muffins|个松饼
e.g. 2/3|例如 2/3
Quick check with Mira|和 Mira 做个小测
Later|稍后
I’m stuck|我卡住了
Ask Mira|问 Mira
What Mira noticed|Mira 的观察
Why this suggestion?|为什么推荐这道题？
Quick check|小测一下
Clear suggestion|清除建议
You chose|你选了
. Let’s check one part.|。先看其中一步。
Check|核对
Show me how|看看怎么做
I’m not sure|我不确定
Remind me tomorrow|明天提醒我
Pause here|先到这里
I guessed|我是猜的
Check an earlier idea ·|回顾前面的知识 ·
Back to|回到
Try a new example|换个例子
Done for today|今天就到这里
Pick a class. I’ll start with one question from your next lesson.|选一门课。我会从你接下来要学的内容里挑一道题。
Pause reminders for today|今天不再提醒
A suggestion from Mira|Mira 的建议
Not sure where to start?|不知道从哪里开始？
You asked me to save this. Ready for one small step?|上次这道题留给了今天。想再试一步吗？
Try one question with me. It won’t affect your score.|和我试一道题，不计分。
Help me start|带我开始
Mira’s suggestion|Mira 的建议
We can do just one question, or leave it for later.|只做一道题也可以，或者稍后再来。
Let’s find which step is getting in the way.|我们一起找找卡住的那一步。
Want to check just the tricky part?|只看最难的那一步吗？
Want to revisit this idea?|想回顾一下这个知识点吗？
One small step, at your pace.|按自己的节奏，一次一步。
Just one step|只试一步
Find the tricky step|找到难点
These are clues from your recent answers. You can clear a suggestion at any time.|以下建议来自最近的答题记录，随时可以清除。
Try a lesson or a quick check. A hint never counts as a wrong answer.|先上一课或做个小测。查看提示不算答错。
you guessed|猜对了
got the smaller step|部分步骤已掌握
review the smaller step|复习基础步骤
solved independently|独立答对
solved with support|提示后答对
needed another try|需要再试一次
asked for help|请求帮助
Let’s try one more way to check.|再换个方法试一下。
You used the clue.|你用到了提示。
You have the idea. Check the setup on the original problem.|思路掌握了。回到原题，检查一下怎么列式。
That works.|答对了。
Here’s the idea.|关键在这里。
Let’s look at this step.|一起看看这一步。
Here’s where we left off.|我们上次做到这里。
Let’s do just this one. You can stop after it.|只做这一题，做完就可以休息。
Let’s check the idea on a different example.|换个例子，看看你是否掌握了。
Let’s separate the idea from the calculation.|先看思路，再算数字。
No score. Take your time.|不计分，慢慢想。
Your answer|你的答案
Fraction or whole number|分数或整数
Back to my work|继续学习
Open lesson|进入本课
One small step|先试一步
This came up in your last practice. Want to try a different example?|上次练到这里了，想换个例子吗？
You got the smaller step. Want to put the whole idea together?|这一步做对了，试着串起来吗？
Let’s start with the one step that felt tricky.|先从最难的那一步开始。
You explained the idea. Let’s see which step is getting in the way.|原理清楚了，再找找是哪一步卡住了。
Two different questions needed another try. Let’s find the tricky part.|有两道题需要再试。我们找找难点。
One step was tricky. Let’s try it with a different example.|有一步不太顺利。我们换个例子。
We can start with one clue. No score.|从一条提示开始，不计分。
You got there with help. Try a new example on your own.|上次看提示后做对了。换个例子独立试试。
That worked on a new question. Let’s see if it sticks.|新题做对了，过一会儿再试试。
You did this on your own. Want to try it again from memory?|这道题你是独立做出来的。再凭记忆试一次吗？
Talk with Mira|和 Mira 对话
Try a problem|试一道题
Go again|再来一次
Open|打开
Download|下载
Working on your question…|正在思考你的问题…
Stop|停止
Chat history|对话记录
Study partner|学习伙伴
Type a response|输入回答
Listening|正在听
Thinking|正在思考
Speaking|正在朗读
Your turn|轮到你了
Mute Mira|静音
Unmute Mira|开启朗读
End conversation|结束对话
Pause|暂停
Reply to Mira|回复 Mira
Listening…|正在听…
Ask a follow-up…|继续提问…
Reply or ask a question…|输入回答或提出问题…
Send reply|发送回答
Pause Mira|暂停朗读
Resume Mira|继续朗读
Stop playback|停止播放
Replay Mira|再听一遍
Playback speed|播放速度
Clear this lesson’s conversation?|清除本课的对话记录吗？
Clear|清除
Local AI|本地 AI
Not in the mood|今天不想学
Clear conversation|清除对话
Close tutor|关闭导师
Reading your lesson…|正在阅读课程…
Where did I go wrong?|我错在哪一步？
Ask a follow-up question…|继续提问…
What would you like to understand?|你想弄懂什么？
Ask about this lesson|向 Mira 提问
On-device AI settings|本地 AI 设置
Loading…|加载中…
Study mode|学习模式
Stop generating|停止生成
Send message|发送消息
Enable a local Chinese voice in your device settings to listen.|请在设备设置中启用本地中文语音后再听。
Preparing audio…|正在准备音频…
Listen|听讲解
Question|问题
Review again|再复习一次
Got it|掌握了
Pause narration|暂停朗读
Resume narration|继续朗读
Stop narration|停止朗读
Show prompt|显示问题
Reveal answer|翻看答案
Answer|答案
Card|卡片
· Learned|· 已掌握
See front|查看正面
Previous card|上一张
Next card|下一张
Challenges|社区挑战
The uploaded review ends here. Printed page 16 was missing.|上传的复习资料到此结束，原资料缺少印刷页第 16 页。
This page could not load.|本页加载失败。
Previous|上一页
Next|下一页
Done|完成
Community challenge|社区练习
Why does that happen?|为什么会这样？
Your prediction|你的预测
Physics study guide|物理学习资料
Close physics guide|关闭物理资料
Page|页码
Zoom out|缩小
Zoom in|放大
Previously solved · Try again anytime|已答对过，随时可以再练
All|全部
Flagged|已标记
Unsolved|未解决
Problem|题目
Problem index|题目索引
Guided practice|配套练习
The book skips|原书跳过了
Model hint|模型提示
Full page|查看整页
My working|我的思路
Study ·|学习 ·
Storage unavailable. Changes will last until this reader closes.|无法保存。关闭阅读器后更改将丢失。
Index|索引
Problems|题目
Front matter|前言
Orbit bonus|Orbit 补充题
Find a problem|查找题目
Number, topic or keyword|题号、主题或关键词
Filter problems|筛选题目
Flag a problem to find it here.|标记后在这里查看。
No problems match that search.|没有符合条件的题目。
Geometry problem book|几何习题册
Back to problem|返回题目
Find problems|查找题目
Back|返回
Find|查找
Previous page|上一页
Previous problem|上一题
Choose a page|选择页码
Next page|下一页
Next problem|下一题
Close problem book|关闭习题册
· Saved|· 已保存
What have you tried? What still feels unclear?|你试过哪些方法？还有哪里没想通？
Notes on this problem|本题笔记
Flag for review|标记复习
Solved|已解决
Mark solved|标记为已解决
`)

lines(`
Choose files or drop them here|选择文件或拖到这里
PDF, PPTX, DOCX, TXT, Markdown or images|PDF、PPTX、DOCX、TXT、Markdown 或图片
Up to 32 MB each · English scan recognition|每个文件最多 32 MB · 扫描识别支持英文
Add to|添加到
New course|新建课程
Course name|课程名称
Text, figure previews and progress stay in this browser. Save a copy of your original files.|文字、图片预览和进度保存在此浏览器中。请保留原始文件。
Saving rebuilds this lesson and clears its old questions, conversation and scores. Your original file stays unchanged.|保存后将重建本课，清除旧题目、对话和分数。原始文件保持不变。
Cancel|取消
Rebuild lesson|重建本课
View PDF|查看 PDF
Save excerpt|保存节选
Edit text|编辑文字
All materials|全部资料
Rename|重命名
Files you add here stay in this browser. Open the course plan to continue the built-in lessons.|添加的文件保存在这个浏览器中。在课程大纲中可以继续学习内置课程。
Delete course|删除课程
Delete|删除
Completed|完成
Correct|答对
Cards learned|已掌握卡片
Keep a lesson nearby|收藏常看的课
Tap the bookmark above a lesson to find it here.|轻点课程上方的书签，就能在这里找到它。
Appearance|外观
System|跟随系统
Light|浅色
Dark|深色
Mira’s voice|Mira 的声音
Automatic|自动
Mira uses local voices. English microphone input uses an optional Whisper download. Audio stays on this device.|Mira 使用本机语音。中文支持朗读和文字回答。英语语音输入可选下载 Whisper。音频留在本机。
Mira reminders|Mira 提醒
In Orbit|在 Orbit 内提醒
Only when asked|仅在询问时
Pause learning notes|暂停学习记录
Resume reminders today|今天恢复提醒
Forget Mira’s suggestions and recent learning notes? Scores and conversations will stay.|清除 Mira 的建议和近期学习记录吗？分数和对话将保留。
Forget notes|清除记录
Clear learning notes|清除学习记录
On-device tutor|本地导师
Study mode searches your material, explains supported concepts and checks practice answers. It works without downloading a language model.|学习模式可检索课程资料、解释课程概念并核对答案，无需下载语言模型。
Optional models help with open questions. They run on this device. Check their explanations against your material.|英语开放式问答可选用本地模型。请对照课程资料核实回答。中文课程使用本地课程内容回答。
Downloads use Hugging Face and WebLLM. Your questions and class materials stay on your device.|通过 Hugging Face 与 WebLLM 下载模型。问题和课程资料保留在本机。
Large local model for open questions. Downloads several GB and needs WebGPU with roughly 6 GB of available graphics memory. It can be slow. Quick checks and reminders already work in Study mode.|大型本地问答模型。需要下载数 GB，设备需支持 WebGPU 并有约 6 GB 可用显存。运行可能较慢。学习模式已支持小测和提醒。
Download DeepSeek on this device|在本机下载 DeepSeek
Use a downloaded model|使用已下载的模型
Choose the|选择本机上的
on this device. Select it again when you reopen the app.|，每次重新打开应用时需再次选择。
Your data|你的数据
Lessons, learning notes, tutor conversations and scores are saved in this browser. Clearing site data removes them. Removing your workspace keeps any downloaded model in your browser cache.|课程、学习记录、导师对话和分数保存在本浏览器中。清除网站数据会删除这些记录。重置学习空间后，已下载的模型仍会保存在浏览器缓存中。
Erase all imported text, chats, bookmarks and scores?|要清除所有导入的文字、对话、书签和成绩吗？
Erase data|清除数据
Reset workspace|重置学习空间
Try a sample file|试用示例文件
Motion.pptx · Two slides|Motion.pptx · 两页幻灯片
Third-party notices|第三方声明
Close dialog|关闭对话框
Add to course|添加到课程
Choose course files|选择课程文件
Remove|移除
Notes|笔记
Paste notes or homework|粘贴笔记或作业
Notes or homework|笔记或作业
Destination|添加到
Importing…|正在导入…
Create lessons|创建课程
Edit source text|编辑原文
Extracted text|提取的文字
Lesson source|课程来源
· Scanned text, check for errors|· 扫描结果，请核对
this course|本课程
Preview voice|试听
Quick checks still work. No new learning notes or reminders.|仍可小测。暂停新增学习记录和提醒。
Mira uses recent attempts and requests for help. Reminders appear only inside Orbit. Quick checks never change your score.|Mira 根据最近的作答和求助提供建议。提醒只在 Orbit 内出现。小测不影响分数。
Open Qwen GGUF|打开 Qwen GGUF
Return to Study mode|返回学习模式
Cancel download|取消下载
Course renamed.|已重命名课程。
Workspace reset.|已重置学习空间。
One item|单点
A full lunch|套餐
What counts as one choice?|怎样算一种选法？
Each of three sandwiches can be paired with either drink.|每一种三明治都可以搭配两种饮料中的一种。
Three types of sandwich and two drinks are sold individually.|三种三明治和两种饮料可以单点。
Blueberry|蓝莓
Mint|薄荷
Veggie|蔬菜
Tomato|番茄
Fig|无花果
Sandwiches|三明治
Drinks|饮料
Moving right|向右运动
Moving left|向左运动
At rest|静止
at rest|静止
Door|门
Split after|按行分组
Rub hands|搓手
Hold a hot cup|捧热杯
Reverse current|电流反向
A hotter cup transfers heat to the cooler hand.|温度较高的杯子向手传热。
Moving palms rub together. Work raises the internal energy of the hands.|双手摩擦做功，使手的内能增加。
Heating|热传递
Faster motion|运动加快
Compare ways of warming|比较变暖的方式
Move away|移远
Hold still|静止
Move closer|靠近
Motion of the magnet|磁铁的运动
Stopped|静止
Coil|线圈
Magnetic field →|磁场 →
⊙ current out     ⊗ current in|⊙ 电流向外     ⊗ 电流向里
Direction of current|电流方向
The left side is pushed down and the right side up.|左侧受力向下，右侧受力向上。
The left side is pushed up and the right side down.|左侧受力向上，右侧受力向下。
See the connection|看看它们的联系
Doubling the cart’s speed gives it four times the kinetic energy. Since the spring stores energy in proportion to compression squared, it needs twice as much travel.|速度加倍，动能变为四倍。弹簧储存的能量与压缩量的平方成正比，因此要压缩到原来的两倍。
At step k the tank loses 100 × (1/k − 1/(k + 1)) liters. Add those losses or multiply the surviving fractions. Either way, one liter remains after 99 steps.|第 k 步流出 100 × (1/k − 1/(k + 1)) 升。可以把流出的水加起来，也可以把剩下的比例连乘。99 步后都剩 1 升。
With eight meters of fencing, the two side lengths add to four. The roots of the area curve are zero and four. Its peak lies halfway between them. A two-meter square encloses four square meters.|围栏长 8 米，长和宽之和为 4 米。面积曲线的两个零点是 0 和 4，最高点在它们正中间。边长 2 米的正方形面积最大，为 4 平方米。
`)
const components=`Center of mass|质心
friction|摩擦力
Friction|摩擦力
Drive|推力
Drag|阻力
speed|速率
constant|恒定
Earth|地球
increase|增大
After|之后
middle|中间
support|支点
Burst|分开
Center|中心
pivot|转轴
Hinge|铰链
Target|目标
Rim|边缘
Turn|转向
seconds|秒
Gravity|重力
Dropped|自由落下
Launched sideways|水平抛出
drop|下降
limit|上限
catch|追上
lead|领先
parts|份
per hour|每小时
survives|剩余
steps|步
last digit|个位
hats|顶帽子
scarves|条围巾
two digits|两位数
three digits|三位数
order|顺序
fixed|固定
One A|一个 A
More than one|多个
o’clock|点
Hours|小时
Minutes|分钟
small|小
area|面积
equally likely choices|种等可能结果
neither|都没有
in both|两项都参加
lists|份名单
overlaps|处重叠
after|之后
pairs|对
first numerator|首个分子
last denominator|末个分母
Lost|流出
loose|散装
packs of|包，每包
ones|个位
halfway|中点
Halfway|中点
tenths|十分位
bottles|瓶
per cup|每杯
pieces|份
one group|一组
cup|杯
equal batches|等份
cost|费用
wedges|个扇形
crease|折痕
normal|法线
slope|斜率
work|做功
fuel|燃料
out|移出
branches|支路
closed|闭合
lamps/branch|盏灯每支路
parallel|并联
flashes|次闪烁
total|合计
cuts|次切割
mechanical|机械能
turn|圈
meters in|米，用时
Increase|增长率
too many|人超出
Time walking west|向西走的时间
Elapsed time|经过时间
Horizontal speed|水平速度
Slope|坡度
Still|静止
friction|摩擦力
Sliding|滑动
Right mass|右侧物体
down|向下
up|向上
Net force|合力
Orbital radius|轨道半径
Circular speed|环绕速率
Kinetic energy|动能
Beyond the energy limit|超出能量上限
Charging time|充电时间
Contact time|接触时间
Peak force|峰值力
Incoming speed|碰前速度
After contact|碰后速度
Support from left|支点距左端
Left moment|左侧质量矩
Right moment|右侧质量矩
Distance to hinge|距铰链
Torque magnitude|力矩大小
Offset|偏移量
Inertia|转动惯量
Travel|平动
Spin|转动
Angular speed|角速度
Landing radius|落点半径
Final speed|末角速度
Stored|储能
Motion|运动
Velocity|速度
Time|时间
Distance|距离
Area|面积
Position|位置
Speed|速率
Landing|落点
Flag|旗
Displacement|位移
Push|推力
Downhill|下坡
Radius|半径
Length|长度
Period|周期
Tens|十位
Ones|个位
Sum|和
Change|变化
Runner|前者
You|你
Drain|排出
supplied|净注入
Capacity|容量
drinks|种饮料
lunches|种套餐
Add both route counts|把两种路线的走法相加
Minutes past the hour|整点后经过的分钟
Angle|角度
Peak angle|顶角
Peak y|顶点 y
Notch depth|缺口深度
units|单位
Perimeter|周长
Left base|左侧底边
Left area|左侧面积
Right area|右侧面积
Height from tip|距顶点的高度
Top area|上方面积
Thirds from tip|距顶点的格数
Above|上方
Below|下方
Height|高
Width|宽
Four cuts|四角
Inside|内部
Covered|已覆盖
Square|正方形
Side length|边长
Two sectors|两扇形
Lawn|草地
Base ratio|底边比
Side|侧面
Bottom|底部
In both|两项都参加
Distinct students|总人数
students in the groups|人参加
students|人
outside|人在外
Art & drama only|仅美术与戏剧
Art & music only|仅美术与音乐
shared|人重叠
All three|三项都参加
Beads per bag|每袋珠子数
beads|颗
Packed|已装
left|剩余
extra|多出
Check the total against|核对总数
to the product|加到乘积上
Marker|标记
thousandths|个千分之一
hundredths|个百分之一
Tenths|十分位
Hundredths|百分位
Width in tenths|宽（十分之一）
Height in tenths|高（十分之一）
Cups|杯数
cups juice|杯果汁
cups water|杯水
cups|杯
poured|已倒入
needed|目标
Scoops|勺数
scoops|勺
Goal|目标
People per part|每份人数
people|人
Teams|两队
Total|共
New score|新分数
points|分
Each box|每盒
Left|左边
Right|右边
Divide by|除以
Multiply by|乘以
Multiply|计算
Subtract|减去
Write|写出
Divide|计算
Add|加上
Check|检验
Remove|减去
Position of M|M 的位置
Short turn|较小角
Short|较短
Reflex turn|优角
Reflex|优角
Blue angle|蓝色角
Blue|蓝色
Orange|橙色
Right corner|右侧角
Top angle|顶角
Top|顶部
Three corners|三个内角之和
Peak|顶角
Each base|每个底角
Floor|地面
Trim|围边
Rectangle|长方形
Vertical height|垂直高度
Sloping side|斜边
Top base|上底
Mean width|平均宽
Depth|深度
Roof rise|屋顶高度
Roof|屋顶
Paint|粉刷
Diameter|直径
Straight edges|直边
Curved edge|弧长
Reach|高度
Rise|上升
Tangent|正切
Input|输入
rows|行
row|行
Line|直线
Ray|射线
Segment|线段
Fee|固定费用
Ticket|票
Room|房间
Meals|餐费
Day|天
Chess|下棋
terminal speed|终端速率
Work|功
Impulse|冲量
Deputy|副队长
Captain|队长
One sport|一项
Both|两项
Neither|都不参加
Football|足球
Basketball|篮球
First right angle|首次垂直
steady output|稳定输出
same angle|相同角度
End pivot|端点轴
Center pivot|中心轴
Long|长
Spring|弹簧
remove codes with no A|去掉不含 A 的编码
Least overlap|最小重叠
Most overlap|最大重叠
Apples|苹果
Bananas|香蕉
Art|美术
Music|音乐
Drama|戏剧
Forward|正向
Internal energy|内能
Compression|压缩
Rubbing|摩擦
To air|散失
Gain|净增
Water|水
Heat|热量
Final|最终
Electricity|电能
Fuel energy|燃料能量
useful|有用
lost|损失
heat|热量
Heat lost|散失热量
efficient|效率
Toy motor|玩具电机
Engine|热机
Excess|多余
extra electrons in all|个多余电子
Wall|墙
lamps on|盏亮灯
one break|有一处断路
Lamp|灯泡
Same R|电阻相同
Same length and material|长度与材料相同
per centimeter|每厘米
Active wire|接入的导线
Two paths|两条支路
winding|线圈
resistor|电阻
turns at|匝，电流
How many turns at|多少匝，电流
Field inside the coil|线圈内部磁场
cycles|个周期
Find the full span|求总长度
One wavelength between crests|相邻两波峰相距一个波长
usable|可用
Output|输出
radio|收音机
used|已用
turns|匝
initially|起初
per turn|每匝
Energy|能量
Step|步骤
Speed factor|速率倍数
Draining step|排水步骤
Garden width|花园宽度
`
const plot=Object.fromEntries(components.trim().split("\n").map(s=>s.split("|")))
const pattern=new RegExp("\\b("+Object.keys(plot).sort((a,b)=>b.length-a.length).join("|")+")\\b","g")
export function chart(text){
 if(typeof text!=="string")return text
 return text.replace("Center of mass","质心").replace("packs of","包，每包").replace("reflex turn","优角").replace(" A for "," A，持续 ").replace(/^In (\d+) min/,"$1 分钟内").replace(/^Count (.+) through (.)$/,"经 $2，计算 $1")
 .replace(/^Record (.+) trips$/,"得到 $1 种走法").replace("Add both route counts","把两种路线的走法相加")
 .replace(" by ",text.startsWith("Divide $")?" ÷ ":/^\d/.test(text)?" × ":" by ").replace(/ (and|or|of) /g,(_,k)=>({and:" 和 ",or:" 或 ",of:" / "})[k])
 .replace(pattern,m=>plot[m])
}
export function translate(raw){
 const s=raw.trim()
 if(/^p\. \d/.test(s))return "第 "+s.slice(3)+" 页"
 if(!/[a-zA-Z]{2}/.test(s))return raw
 if(words[s])return raw.replace(s,words[s])
 if(/^(?:[\d\s]+(?:lessons|of)|Card |Narration, part )/.test(s))return raw.replace("lessons","课").replace("Card ","卡片 ").replace("Narration, part ","播放段落 ").replace(" of "," / ").replace(" complete"," 已完成").replace(" · 517 problems"," · 517 道题")
 if(s.startsWith("Revisit in "))return s.replace(/Revisit in (\d+) days/,"$1 天后复习")
 if(s.startsWith("Energy ×"))return s.replace("Energy","动能").replace("Compression","压缩量")
 if(s.startsWith("Area ·"))return s.replace("Area","面积")
 if(s.startsWith("After "))return s.replace(/After (\d+) steps?, (.*) of the water remains\./,"第 $1 步后还剩 $2 的水。")
 if(s.startsWith("At ")&&s.includes("the cart is at"))return s.replace(/At (.+) seconds the cart is at (.+) m and its velocity is (.+) m\/s\./,"$1 秒时小车位于 $2 米处，速度为 $3 米每秒。")
 if(s.startsWith("Six rows of seven beads."))return s.replace(/Six rows of seven beads. The first (\d+) rows are blue./,"六行珠子，每行七颗。前 $1 行是蓝色。")
 if(/^\d+ rows?$/.test(s))return chart(s)
 if(s.startsWith("Front matter "))return s.replace("Front matter ","前言 ")
 if(s.startsWith("Page "))return s.replace("Page ","页码 ")
 if(/^Problem \d/.test(s))return s.replace("Problem ","题目 ").replace(", choose a problem","，选择题目").replace(", solved","，已解决").replace(", flagged","，已标记")
 if(s.startsWith("The answer is "))return raw.replace("The answer is ","答案是 ").replace(/\.$/,"。")
 if(s.startsWith("You’ve got that part. "))return raw.replace("You’ve got that part. ","这一步做对了。")
 if(s.startsWith("A building block for "))return "先回顾「"+s.slice(21,-1)+"」的基础。"
 if(s.endsWith(" complete"))return raw.replace(" complete"," 已完成")
 if(s.includes(" on the first try"))return raw.replace(" of "," / ").replace(" on the first try"," 题一次答对")
 if(s.includes(" problems needed another try."))return raw.replace(" problems needed another try."," 道题需要再试一次。")
 if(s.match(/^(Retry|Solve|Challenge|Predict|Explore|Find the error) · /))return raw.replace(/^[^·]+/,m=>words[m.trim()]+" ").replace(" of "," / ")
 if(s.startsWith("Increase ")||s.startsWith("Decrease "))return raw.replace("Increase ","增大").replace("Decrease ","减小")
 if(s.startsWith("Tray "))return s.replace(/Tray (\d+), (\d+) muffins/,"第 $1 盘，$2 个松饼")
 if(s.startsWith("Row "))return s.replace(/Row (\d+), column (\d+)/,"第 $1 行，第 $2 列")
 return raw
}
