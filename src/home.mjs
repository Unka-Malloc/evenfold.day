import { config } from "./config.mjs";
import { bird, colophon, document, masthead, path } from "./shell.mjs";

const sources = {
  zh: ["Apple 邮件", "Gmail", "日历", "提醒事项", "GitHub", "Obsidian", "本地文件夹", "Safari 阅读列表", "订阅源", "天气", "汇率", "行情", "编程智能体的记录"],
  en: ["Apple Mail", "Gmail", "Calendar", "Reminders", "GitHub", "Obsidian", "Local folders", "Safari Reading List", "Feeds", "Weather", "Exchange rates", "Markets", "AI coding agents"]
};

// What the finder on the page looks through: the example edition and the things shown above it.
const found = {
  zh: [
    ["评审提前到明天 10:00，只看阅读体验", "会议室只保留到明早 8:00；如果 10:00 来不了，同一间会议室 16:30 也空着。", "晨报，今天"],
    ["车站旁边的旧书摊", "周六开门，地图都在最里面。", "图片，今天"],
    ["这个月的卡账单少了 212 元，20 日前还", "本期 34 笔消费。少花最多的是外出吃饭，唯一新增的是一笔存储套餐。", "晨报，今天"],
    ["港湾路 12 号的租约", "三月一日起租两年，退租要提前六十天书面通知。", "PDF，昨天"],
    ["分享开头的一个想法", "从那个没人打开的抽屉讲起。", "录音，昨天"],
    ["读过的东西，我们记得多少", "隔一天、三天、五天各看一次，比马上重读一遍记得牢。", "链接，三天前"],
    ["去苏州一小时四十分，座位靠窗", "返程票周日晚上前都能用。民宿的房间保留到 22:00。", "晨报，今天"],
    ["有位读者回信了", "“最好的部分，是它省略掉的那些东西。”", "晨报，今天"],
    ["值得花二十分钟读：一页纸为什么要留白", "拇指要有地方放，批注要有地方写，行短一些，眼睛也更容易找到下一行。", "晚报，上周二"],
    ["42 号合并请求，只差两处小改动", "空白页只留一句话和一个按钮。先说出了什么问题，再说怎么办。", "晨报，今天"],
    ["降落之前的云", "从舷窗拍的机翼，太阳快落下去了。", "图片，上个月"],
    ["好的工具会消失在工作里", "只有它不在的时候，你才发觉它一直都在。", "一段话，今天"]
  ],
  en: [
    ["The review moves up to 10:00 tomorrow, and covers reading only", "The room is held until 8:00 tomorrow; if you cannot make 10:00, the same room is free at 16:30.", "Morning, today"],
    ["The bookstall by the station", "Open on Saturdays. The maps are in the back.", "Picture, today"],
    ["This month’s card bill is ¥212 lower; pay it by the 20th", "34 purchases this cycle. Eating out fell the most; the only new line is a storage plan.", "Morning, today"],
    ["Lease for Harbour Street 12", "Two years from 1 March. Notice is given in writing, 60 days ahead.", "PDF, yesterday"],
    ["Idea for the opening of the talk", "Start with the drawer nobody opens.", "Recording, yesterday"],
    ["What we remember of what we read", "A second look after one, three and five days keeps more than reading the page again at once.", "Link, three days ago"],
    ["One hour forty to Suzhou, and the seat is by the window", "The return is open until Sunday night. The guesthouse holds the room until 22:00.", "Morning, today"],
    ["A reader wrote back", "“The best part is everything it leaves out.”", "Morning, today"],
    ["Worth twenty minutes: why a page needs its margins", "Thumbs need somewhere to rest, notes need somewhere to go, and an eye that travels a shorter line finds the next one more easily.", "Evening, last Tuesday"],
    ["Pull request 42 is two small edits from merging", "Give the empty page one sentence and one button. Say what went wrong before saying how to fix it.", "Morning, today"],
    ["Clouds before landing", "The wing from the window, with the sun nearly down.", "Picture, last month"],
    ["Good tools disappear into the work", "You only notice them when they are missing.", "Words, today"]
  ]
};

export function homePage(lang) {
  const t = (zh, en) => (lang === "zh" ? zh : en);
  const shot = (name, alt, eager) => `<picture class="window"><source media="(prefers-color-scheme: dark)" srcset="/assets/img/app/${name}-${lang}-dark.webp"><img src="/assets/img/app/${name}-${lang}-light.webp" width="2360" height="1520" alt="${alt}"${eager ? "" : ' loading="lazy"'}></picture>`;
  const get = `<p class="get">${config.macDownload
    ? `<a class="pill" href="${config.macDownload}">${t("下载 Mac 版", "Download for Mac")}</a>`
    : `<span class="pill waiting">${t("Mac 版即将发布", "Coming soon for Mac")}</span>`}<span>${t("免费，macOS 14 或更新", "Free, for macOS 14 or later")}</span></p>`;

  const body = `${masthead(lang)}
<main id="main">

<section class="paper petrol front">
  <div class="in">
    ${bird}
    <p class="folio"><b>${t("晨报", "Morning")}</b><time data-today></time></p>
    <h1 class="banner">${t("把你的一天，<br>编成一份报纸", "Your day,<br>edited into<br>a newspaper")}</h1>
    <div class="under">
      <p class="lead">${t("晨昏报读你的邮件、日历、提醒和订阅，每天早晚各写一份。要你处理的排在最前面，其余的有空再读。", "EvenFold reads your mail, calendar, reminders and feeds, and writes you a paper every morning and evening. What needs you comes first. The rest can wait.")}</p>
      ${get}
    </div>
  </div>
</section>

<section class="paper cream shown">
  <div class="in">
    ${shot("morning", t("晨昏报的窗口。头条是“评审提前到明天 10:00，只看阅读体验”，下面是这个月的卡账单。", "The EvenFold window. The top story says that the review moves up to 10:00 tomorrow; below it is this month’s card bill."), true)}
    <div class="hours">
      <h2>${t("早晨六点一份，<br>傍晚六点一份", "Six in the morning,<br>six in the evening")}</h2>
      <p>${t("只要晨昏报开着，到点它就写好了。想早点看，随时按一下刷新。读完今天的，再往下翻就是昨天的。", "While EvenFold is open, the paper is written by then. Press Refresh if you want it sooner. After today’s paper comes yesterday’s, and the ones before it.")}</p>
    </div>
  </div>
</section>

<section class="paper coral">
  <div class="in split">
    <div>
      <h2>${t("等你回话的事，<br>排在头条", "What waits for you<br>is the top story")}</h2>
      <p class="moved" aria-label="${t("从 15:00 改到明天 10:00", "Moved from 15:00 to 10:00 tomorrow")}"><s>15:00</s> <b>10:00</b></p>
      <p>${t("林岚把评审提前了五个小时，会议室只留到明早八点，她还在等你一句话。这样的事会排到最前面，回信也先替你起草好。改一改，寄不寄由你。", "Lin Lan moved the review up by five hours, the room is held until eight, and she is waiting for a yes. That goes to the top, with a reply already drafted. You change what you like, and nothing is sent unless you send it.")}</p>
    </div>
    <figure class="letter">
      <figcaption>${t("给林岚的回信，草稿", "Draft reply to Lin Lan")}</figcaption>
      <p>${t("林岚：", "Hi Lin Lan,")}</p>
      <p>${t("10:00 可以，会议室请保留。我今晚先看完议程，带两个关于两期衔接的问题过来。", "10:00 works for me, please keep the room. I will read the agenda tonight and bring two questions about how one edition leads to the next.")}</p>
      <p>${t("谢谢！", "Thank you!")}</p>
    </figure>
  </div>
</section>

<section class="paper mist">
  <div class="in beside">
    <h2>${t("每条报道，<br>都翻得到原文", "Every story opens<br>to its original")}</h2>
    <p>${t("报道是模型写的，可能出错，所以原文就折在它下面。翻开对一对，还可以接着问。下面这条可以点。", "A model writes the stories and can be wrong, so the original is folded in underneath. Open it, compare, and ask about it. You can open the one below.")}</p>
  </div>
</section>

<section class="paper cream story">
  <details>
    <summary>
      <span class="in bill">
        <span>
          <strong class="h3">${t("这个月的卡账单<wbr>少了 212 元，<wbr>20 日前还", "This month’s card bill is ¥212&nbsp;lower; pay it by the 20th")}</strong>
          <span class="note">${t("本期 34 笔消费。少花最多的是外出吃饭，唯一新增的是一笔存储套餐。", "34 purchases this cycle. Eating out fell the most; the only new line is a storage plan.")}</span>
        </span>
        <span class="sum">
          <span class="figure">¥1,286.40</span>
          <span class="pill"><span class="shut">${t("翻开原文", "Open the original")}</span><span class="open">${t("折回去", "Fold it back")}</span></span>
        </span>
      </span>
    </summary>
    <div class="fold"><div class="sheet"><div class="in original">
      <div>
        <p class="kind">${t("示例银行的来信", "From Example Bank")}</p>
        ${(lang === "zh"
    ? ["您好，您尾号 4021 的信用卡本期账单已出。", "本期应还：¥1,286.40<br>最低还款：¥128.64<br>到期还款日：20 日<br>本期消费：34 笔<br>上期应还：¥1,498.40", "本期新增一项按月续费：云存储套餐，每月 ¥21.00。"]
    : ["Hello, the statement for your card ending in 4021 is ready.", "Amount due: ¥1,286.40<br>Minimum payment: ¥128.64<br>Due date: the 20th<br>Purchases this cycle: 34<br>Previous statement: ¥1,498.40", "One new monthly renewal this cycle: cloud storage plan, ¥21.00 a month."]).map((p) => `<p>${p}</p>`).join("\n        ")}
      </div>
      <div class="check">
        <p class="kind">${t("少的 212 元是这么来的", "Where the 212 comes from")}</p>
        <table>
          <tr><th scope="row">${t("上期应还", "Previous statement")}</th><td>1,498.40</td></tr>
          <tr><th scope="row">${t("本期应还", "This statement")}</th><td>1,286.40</td></tr>
          <tr><th scope="row">${t("少了", "Lower by")}</th><td>212.00</td></tr>
        </table>
      </div>
    </div></div></div>
  </details>
</section>

<section class="paper coral ticket">
  <div class="in">
    <div class="beside">
      <h2>${t("是车票，就排成车票", "A ticket looks like a ticket")}</h2>
      <p>${t("出门前要看的是几点、几号座。它们不会埋在一段话里。", "Before you leave you need the time and the seat. They are not buried in a paragraph.")}</p>
    </div>
    <div class="route"><div><b>${t("杭州东", "Hangzhou")}</b><span>17:12</span></div><svg viewBox="0 0 60 24" aria-hidden="true"><path d="M2 12h54M46 3l10 9-10 9" fill="none" stroke="currentColor" stroke-width="2.4"/></svg><div><b>${t("苏州北", "Suzhou")}</b><span>18:52</span></div></div>
    <dl>
      <div><dt>${t("日期", "Date")}</dt><dd>${t("明天", "Tomorrow")}</dd></div>
      <div><dt>${t("车次", "Train")}</dt><dd>EX 7126</dd></div>
      <div><dt>${t("座位", "Seat")}</dt><dd>06F</dd></div>
      <div><dt>${t("订单号", "Booking")}</dt><dd>K7Q2</dd></div>
    </dl>
  </div>
</section>

<section class="paper mist weather">
  <i class="rain" aria-hidden="true"></i>
  <div class="in beside">
    <p class="figure">12–17°</p>
    <p>${t("杭州，明天。中午起有雨，去车站的路上带把伞。", "Hangzhou, tomorrow. Rain from noon; take an umbrella for the walk to the station.")}</p>
  </div>
</section>

<section class="paper deep">
  <div class="in">
    <div class="beside">
      <h2>${t("你打开哪些来源，<br>它就读哪些", "It reads only<br>what you turn on")}</h2>
      <p>${t("来源一开始全是关着的，邮件只读不动。不想给了，随时在系统设置里收回。", "Every source starts off, and mail is only ever read. You can withdraw any permission in System Settings.")}</p>
    </div>
    <ul class="sources">${sources[lang].map((name) => `<li>${name}</li>`).join("")}</ul>
  </div>
</section>

<div class="dusk">

<section class="paper petrol front">
  <div class="in">
    <p class="folio"><b>${t("晚报", "Evening")}</b><time data-today></time></p>
    <h2 class="banner">${t("白天有了下文，<br>傍晚接着讲", "The evening<br>picks up where<br>the day left off")}</h2>
    <div class="under">
      <p class="lead">${t("晚报记得早晨写过什么。改了的时间、收到的回信、还没办完的事，都从上次讲到的地方接下去。", "The evening paper remembers what the morning one said. A time that moved, a reply that came, a thing still open: each goes on from where it stopped.")}</p>
    </div>
  </div>
</section>

<section class="paper cream lifted">
  <div class="in">
    ${shot("evening", t("晚报的窗口：明天的安排有两处变化，下面是今天收进来的照片、文字、录音和文件。", "The evening window: tomorrow’s schedule with two changes, and below it the picture, words, recording and file kept today."))}
    <div class="beside">
      <h2>${t("顺手放进来，<br>它自己归好", "Put things in.<br>They file themselves")}</h2>
      <p>${t("网页、图片、文件、录音、抄下的一句话，拖进来，或者从分享菜单放进来。标题、摘要和主题都由它来写，不用你建文件夹。", "Pages, pictures, files, recordings or a line you copied: drag them in or use the Share menu. EvenFold writes the title, the summary and the subject, so there are no folders to make.")}</p>
    </div>
    <ul class="kept">
      <li><img src="/assets/img/bookstall.webp" width="1600" height="1067" loading="lazy" alt="${t("书一直堆到门口的小书摊", "A small bookstall with books stacked to the door")}"><b>${t("车站旁边的旧书摊", "The bookstall by the station")}</b><span>${t("周六开门，地图都在最里面。", "Open on Saturdays. The maps are in the back.")}</span><small>${t("旅行", "Travel")}</small></li>
      <li class="voice"><p><svg viewBox="0 0 40 32" aria-hidden="true"><path d="M3 13v6M10 7v18M17 2v28M24 9v14M31 5v22M38 13v6" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>0:42</p><b>${t("分享开头的一个想法", "Idea for the opening of the talk")}</b><span>${t("从那个没人打开的抽屉讲起。", "Start with the drawer nobody opens.")}</span><small>${t("工作", "Work")}</small></li>
      <li><div class="page" aria-hidden="true"><strong>${t("港湾路 12 号租约", "Lease, Harbour Street 12")}</strong>${t("出租人把二楼的住房租给承租人，租期两年，自三月一日起算。房租在每月第一个工作日支付，押金为两个月房租，租期结束后三十天内退还。退租须提前六十天书面通知。", "The landlord lets the flat on the second floor to the tenant for two years from 1 March. Rent is paid on the first working day of each month. The deposit is two months’ rent and is returned within thirty days of the end of the lease. Notice is given in writing, sixty days ahead.")}</div><b>${t("港湾路 12 号的租约", "Lease for Harbour Street 12")}</b><span>${t("租期两年，退租要提前六十天书面通知。", "Two years. Notice in writing, 60 days ahead.")}</span><small>${t("家里", "Home")}</small></li>
    </ul>
  </div>
</section>

<section class="paper coral again">
  <div class="in">
    <p class="kind">${t("三天前收的，再看一眼", "Kept three days ago. Another look")}</p>
    <blockquote>${t("“好的工具会消失在工作里。<br>只有它不在的时候，<br>你才发觉它一直都在。”", "“Good tools disappear into the work. You only notice them when they are missing.”")}</blockquote>
    <p class="lead">${t("收进来却一直没看的，隔一天、三天、五天，会重新出现在报纸里。看过了，它就不再打扰你。", "What you kept and never looked at comes back into the paper after one, three and five days. Once you have looked, it leaves you alone.")}</p>
  </div>
</section>

<section class="paper mist finder">
  <div class="in">
    <div class="beside">
      <h2>${t("记得一个词，<br>就找得到", "Remember one word<br>and you have it")}</h2>
      <p>${t("每一期报纸都留着，和你收进来的东西一起找。搜索就在你的 Mac 上完成。", "Every edition is kept and searched together with what you put in. Searching happens on your Mac.")}</p>
    </div>
    <form role="search" data-finder hidden>
      <label><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg><input type="search" autocomplete="off" spellcheck="false" aria-label="${t("在示例里找", "Search the example")}" placeholder="${t("试试：会议室", "Try: room")}"></label>
      <p class="tries">${(lang === "zh" ? ["会议室", "六十天", "苏州", "抽屉"] : ["sixty", "window", "drawer", "margins"]).map((word) => `<button type="button">${word}</button>`).join("")}</p>
      <p class="count" role="status" data-none="${t("示例里没有这个词。", "The example does not have that word.")}" data-some="${t("找到 # 条", "# found")}"></p>
    </form>
    <ol class="found">
${found[lang].map(([title, line, where], index) => `      <li${index > 4 ? " hidden" : ""}><b>${title}</b><span>${line}</span><small>${where}</small></li>`).join("\n")}
    </ol>
  </div>
</section>

<section class="paper white">
  <div class="in">
    <h2>${t("材料只发给<br>你选的那一家", "Your material goes only<br>to the provider you choose")}</h2>
    <div class="terms">
      <p><b>${t("用你自己的模型", "You bring the model")}</b>${t("你选一家模型服务商，填入自己的密钥。写报纸时，你打开的来源里的材料会完整地发给这一家。第一次发送之前，晨昏报会写明是谁，并征得你同意。", "You choose a model provider and enter your own key. To write the paper, the material from the sources you turned on is sent to that provider in full. Before the first time, EvenFold names the provider and asks you.")}</p>
      <p><b>${t("中间没有我们", "We are not in between")}</b>${t("请求从你的 Mac 直接发出。晨昏报没有账号，也没有自己的服务器，我们看不到你的报纸。", "Requests go straight from your Mac. EvenFold has no account and no server of its own, and we cannot see your papers.")}</p>
      <p><b>${t("其余留在本机", "The rest stays with you")}</b>${t("报纸、批注和收进来的东西存在你的设备上。没有广告，没有统计。", "Papers, notes and what you put in are stored on your device. There is no advertising and no tracking.")}</p>
    </div>
    <p><a class="more" href="${path(lang, "privacy")}">${t("读完整的隐私说明", "Read the whole privacy notice")}</a></p>
  </div>
</section>

<section class="paper deep last" id="download">
  <div class="in">
    <h2 class="banner">${t("今晚装好，<br>明早就有报纸", "Set it up tonight,<br>read it tomorrow")}</h2>
    <ol class="steps">
      <li>${t("把晨昏报拖进“应用程序”。", "Drag EvenFold into Applications.")}</li>
      <li>${t("选一家模型服务商，填入你的密钥。", "Choose a model provider and enter your key.")}</li>
      <li>${t("打开你想读的来源。", "Turn on the sources you want read.")}</li>
    </ol>
    ${get}
    <p class="note">${t("晨昏报不收钱。模型用了多少，由你直接付给服务商。", "EvenFold costs nothing. What the model uses, you pay to its provider directly.")}</p>
    ${colophon(lang, t("这一页上的报道和收藏都是示例。照片：Niccolo' Candelise、Ross Parmly，来自 Unsplash。", "The stories and kept things on this page are examples. Photographs by Niccolo' Candelise and Ross Parmly, from Unsplash."))}
  </div>
</section>

</div>
</main>`;

  return document({
    lang,
    title: t("晨昏报：把你的一天，编成一份报纸", "EvenFold: your day, edited into a newspaper"),
    description: t("晨昏报读你的邮件、日历、提醒和订阅，每天早晚各写一份报纸，要你处理的排在最前面。Mac 应用，免费，用你自己的模型。", "EvenFold reads your mail, calendar, reminders and feeds, and writes you a paper every morning and evening. A free Mac app that uses your own AI model."),
    body
  });
}
