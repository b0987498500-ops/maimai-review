window.LESSONS = window.LESSONS || {};

// 12/28 (一) 數學 第 1～5 單元（6,000+ 字課內深度精講版）
window.LESSONS["12-28"] = {
  date: "12/28 (一)",
  subj: "數學",
  unit: "第 1～5 單元",
  intro: "國一數學最容易失分的「基礎計算與代數入門」一次打通！本單元涵蓋數線與絕對值、整數四則與指數律、科學記號、質因數分解與最大公因數／最小公倍數、分數運算、一元一次與二元一次聯立方程式，以及直角坐標平面與直線方程式圖形。每個觀念都附上課內經典例題步驟拆解與模考陷阱提醒，會的可以直接略過，專攻容易算錯的細節！",
  sections: [
    {
      id: "m1",
      badge: "單元 1",
      title: "數線與絕對值、整數加減、指數律與科學記號",
      boxes: [
        {
          title: "1-1 數線三要素、相反數與絕對值核心觀念",
          lines: [
            "<strong>數線三要素</strong>：必須同時具備 <span class='cloze' onclick='reveal(this)'>原點</span>（代表 0）、<span class='cloze' onclick='reveal(this)'>正向</span>（通常向右為正，畫箭頭表示）、與 <span class='cloze' onclick='reveal(this)'>單位長</span>（每格固定長度）。缺一不可，畫數線漏畫箭頭或原點在計算題中會被扣分。",
            "<strong>正負數與大小比較</strong>：在數線上，越往右邊的數越大，越往左邊的數越小。兩個負數比較大小時，絕對值越大的負數反而越 <span class='cloze' onclick='reveal(this)'>小</span>（例如：因為 |-8| > |-3|，所以 -8 < -3）。",
            "<strong>相反數性質</strong>：在數線上與原點距離相等、但方向相反的兩個數互為相反數。a 的相反數是 -a；特別注意 <span class='cloze' onclick='reveal(this)'>0</span> 的相反數還是 0。若 a 與 b 互為相反數，則必滿足 <span class='cloze' onclick='reveal(this)'>a + b = 0</span>（例題：若 2x - 3 與 7 互為相反數，則 2x - 3 + 7 = 0，解得 2x = -4，x = -2）。",
            "<strong>絕對值的幾何意義</strong>：|a| 代表數線上「點 a 到原點 0 的距離」，因此任何數的絕對值必 <span class='cloze' onclick='reveal(this)'>大於或等於 0</span>（非負數，最小為 0）。若題目給定 |x - 2| + |y + 5| = 0，因為兩個非負數相加為 0，只可能各自為 0，故 x = 2、y = -5。",
            "<strong>去絕對值的雙解與討論</strong>：若 |a| = 5，則 a = ±5；若 |x - 3| = 4，表示數線上 x 到 3 的距離是 4，因此 x = 3 + 4 = 7 或 x = 3 - 4 = -1。若已知 a < 0，則 |a| = <span class='cloze' onclick='reveal(this)'>-a</span>（注意：負數加負號才會變成正數！例如 a = -3 時，|a| = -(-3) = 3）。"
          ]
        },
        {
          title: "1-2 數線上兩點距離、中點坐標與整數四則運算",
          lines: [
            "<strong>數線上兩點距離公式</strong>：若數線上兩點 A(a)、B(b)，則 A、B 兩點的距離為 <span class='cloze' onclick='reveal(this)'>|a - b|</span>（或記為「大數減小數」）。距離永遠是非負數，與兩點誰左誰右無關（例題：A(-7) 與 B(4) 的距離 = |-7 - 4| = |-11| = 11）。",
            "<strong>數線上兩點的中點坐標</strong>：A(a) 與 B(b) 的中點坐標 M = <span class='cloze' onclick='reveal(this)'>(a + b) / 2</span>。例題：若 A(-9)、B(5)，中點 M = (-9 + 5) / 2 = -4 / 2 = -2；驗算：M 到 A 的距離為 |-2 - (-9)| = 7，M 到 B 的距離為 |5 - (-2)| = 7，兩邊相等！",
            "<strong>整數加減與去括號法則</strong>：括號前面是「+」號，去括號後裡面各項不變號；括號前面是「-」號，去括號後裡面每一項都要變號！例如：15 - (8 - 12) = 15 - 8 + 12 = 19；切忌只變第一項忘記變第二項。",
            "<strong>乘法分配律與簡算技巧</strong>：a × (b + c) = a × b + a × c；反過來提出公因數也很重要，例如：37 × (-18) + 37 × (-82) = 37 × (-18 - 82) = 37 × (-100) = -3700。遇到 999 × 45 可改寫為 (1000 - 1) × 45 = 45000 - 45 = 44955。",
            "<strong>四則運算順序與正負號判斷</strong>：先乘方、再乘除、後加減，有括號先算小括號再算中括號。連乘時「奇數個負號結果為負，偶數個負號結果為正」；注意：負數除以負數得正數，且 <span class='cloze' onclick='reveal(this)'>0 不能當除數</span>（無意義）。"
          ]
        },
        {
          title: "1-3 指數律五大公式與負底數括號陷阱",
          lines: [
            "<strong>乘方意義與底數括號超級陷阱</strong>：(-2)⁴ 與 -2⁴ 意義完全不同！<span class='cloze' onclick='reveal(this)'>(-2)⁴</span> = (-2)×(-2)×(-2)×(-2) = +16（負號一起 4 次方）；而 <span class='cloze' onclick='reveal(this)'>-2⁴</span> = -(2×2×2×2) = -16（先算 2⁴ 再加負號）。只有當指數為奇數時，(-2)³ = -8 且 -2³ = -8 才剛好相等。",
            "<strong>指數律（一）同底相乘</strong>：aᵐ × aⁿ = <span class='cloze' onclick='reveal(this)'>aᵐ⁺ⁿ</span>（底數相同相乘，指數相加）。例題：3⁴ × 3⁵ = 3⁹；注意 3⁴ + 3⁴ 不能用指數相加，而是 2 × 3⁴！若是 2⁵ + 2⁵ = 2 × 2⁵ = 2⁶（常考題型！）。",
            "<strong>指數律（二）同底相除</strong>：aᵐ ÷ aⁿ = <span class='cloze' onclick='reveal(this)'>aᵐ⁻ⁿ</span>（a ≠ 0，底數相同相除，指數相減）。當 m = n 時，推導出任何非零數的 0 次方等於 <span class='cloze' onclick='reveal(this)'>1</span>（即 a⁰ = 1，但 0⁰ 無意義）。",
            "<strong>指數律（三）次方的次方</strong>：(aᵐ)ⁿ = <span class='cloze' onclick='reveal(this)'>aᵐˣⁿ</span>（指數相乘）。例題：比較 2³⁰ 與 3²⁰ 的大小，可將指數都化成 10 的倍數：2³⁰ = (2³)¹⁰ = 8¹⁰，3²⁰ = (3²)¹⁰ = 9¹⁰，因為 9 > 8，所以 3²⁰ > 2³⁰。",
            "<strong>指數律（四、五）積與商的次方</strong>：(a × b)ⁿ = aⁿ × bⁿ、(a / b)ⁿ = aⁿ / bⁿ（b ≠ 0）。反用技巧超好用：2⁵ × 5⁵ = (2 × 5)⁵ = 10⁵ = 100000；若題目問 2⁷ × 5⁵ 是幾位數，改寫為 2² × (2⁵ × 5⁵) = 4 × 10⁵ = 400000（共 6 位數）。"
          ]
        },
        {
          title: "1-4 科學記號表示法、單位換算與位數判讀",
          lines: [
            "<strong>科學記號標準格式</strong>：記為 <span class='cloze' onclick='reveal(this)'>a × 10ⁿ</span>，其中 <span class='cloze' onclick='reveal(this)'>1 ≤ a < 10</span>（a 的整數部分只能是一位數 1～9，不能是 0 也不能是 10 以上），且 n 必須為整數（可正、可負、可為 0）。",
            "<strong>大數與小數轉換法則</strong>：大於 10 的數，小數點往左移幾位，n 就是正幾（例如：3500000 = 3.5 × 10⁶）。介於 0 與 1 之間的小數，小數點往右移幾位到第一個非零數字後面，n 就是負幾（例如：0.00042 = 4.2 × 10⁻⁴）。",
            "<strong>位數與小數點後第幾位判讀（必考！）</strong>：若某正數寫成 a × 10ⁿ（1 ≤ a < 10）：當 n > 0 時，整數部分共有 <span class='cloze' onclick='reveal(this)'>n + 1</span> 位數（例：5.6 × 10⁴ = 56000，4 + 1 = 5 位數）。當 n < 0 時（設 n = -k，k > 0），此數從小數點後第 <span class='cloze' onclick='reveal(this)'>k</span> 位開始出現第一個非零數字（例：3.8 × 10⁻⁵ = 0.000038，小數點後第 5 位開始出現 3）。",
            "<strong>常見單位科學記號換算</strong>：1 公里(km) = 10³ 公尺(m) = 10⁵ 公分(cm) = 10⁶ 毫米(mm)；1 奈米(nm) = <span class='cloze' onclick='reveal(this)'>10⁻⁹</span> 公尺；1 微米(μm) = <span class='cloze' onclick='reveal(this)'>10⁻⁶</span> 公尺。例題：病毒直徑 80 奈米 = 80 × 10⁻⁹ m = 8 × 10⁻⁸ m。",
            "<strong>科學記號四則運算步驟</strong>：乘除法將「數字部分」與「10 的次方」分開算，最後記得調整成 1 ≤ a < 10（例：(4 × 10⁵) × (3 × 10²) = 12 × 10⁷ = 1.2 × 10⁸）。加減法則必須先將 10 的次方化成 <span class='cloze' onclick='reveal(this)'>相同次方</span> 再合併係數（例：3.2 × 10⁵ + 4 × 10⁴ = 3.2 × 10⁵ + 0.4 × 10⁵ = 3.6 × 10⁵）。"
          ]
        }
      ],
      diagrams: [
        {
          title: "數線與絕對值距離＋負底數陷阱卡通插圖",
          caption: "記憶重點：|a - b| 永遠代表距離（正值）；(-2)⁴ = +16，但 -2⁴ = -16，括號位置決定負號有沒有一起乘方！",
          img: "./assets/math-numline.jpg"
        },
        {
          title: "科學記號「小數點搬家」卡通插圖",
          caption: "記憶口訣：a 必須卡在 1 到 10 之間；左移（變大數）指數加、右移（變小數）指數減，整數位數看「n + 1」。",
          img: "./assets/math-sci.jpg"
        },
        {
          title: "相反數與絕對值的距離意義卡通插圖",
          caption: "|a| 永遠 ≥ 0，代表點到原點的距離；當 a < 0 時，|a| = -a（負數加負號變正數）。",
          img: "./assets/math-1228-abs.jpg"
        },
        {
          title: "指數律與負底數括號陷阱卡通插圖",
          caption: "括號就是保護傘！(-2)⁴ = +16（負號一起乘方），但 -2⁴ = -16（負號留在外面）。",
          img: "./assets/math-1228-exp.jpg"
        }
      ],
      tables: [
        {
          title: "指數律與科學記號核心公式比較表",
          headers: ["公式／觀念名稱", "數學表示法", "課內經典易錯舉例"],
          rows: [
            ["負底數括號差別", "(-a)ⁿ vs. -aⁿ", "(-3)² = 9，但 -3² = -9"],
            ["同底相乘與相除", "aᵐ × aⁿ = aᵐ⁺ⁿ；aᵐ ÷ aⁿ = aᵐ⁻ⁿ", "2³ × 2⁵ = 2⁸；2⁵ + 2⁵ = 2 × 2⁵ = 2⁶"],
            ["零次方與次方的次方", "a⁰ = 1 (a ≠ 0)；(aᵐ)ⁿ = aᵐⁿ", "(2³)⁴ = 2¹²；(-5)⁰ = 1；-5⁰ = -1"],
            ["科學記號位數判讀", "a × 10ⁿ (1 ≤ a < 10)", "n > 0 為 n+1 位數；n = -k 從小數點後第 k 位非零"]
          ]
        }
      ]
    },
    {
      id: "m2",
      badge: "單元 2",
      title: "因數倍數、質因數分解、最大公因數與最小公倍數、分數運算",
      boxes: [
        {
          title: "2-1 倍數判別法、質數、合數與標準分解式",
          lines: [
            "<strong>常見倍數判別法則</strong>：2 的倍數看末位為偶數；5 的倍數看末位為 0 或 5；4 的倍數看末兩位可被 4 整除；3 的倍數看「<span class='cloze' onclick='reveal(this)'>各位數字和</span>」為 3 的倍數；9 的倍數看「各位數字和」為 9 的倍數；11 的倍數看「<span class='cloze' onclick='reveal(this)'>奇數位數字和與偶數位數字和的差</span>」為 0 或 11 的倍數（例：判斷 3□45 為 11 的倍數，奇數位和 5 + □，偶數位和 4 + 3 = 7，兩者差為 0 時，□ = 2）。",
            "<strong>質數與合數特殊考點</strong>：質數是指大於 1 的整數中，除了 1 和自己本身外沒有其他正因數的數。<span class='cloze' onclick='reveal(this)'>1</span> 既不是質數也不是合數！<span class='cloze' onclick='reveal(this)'>2</span> 是最小的質數，也是唯一一個偶數質數。100 以內共有 25 個質數，前幾個務必熟記：2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47。",
            "<strong>判斷一個數是不是質數的方法</strong>：檢查從 2 開始的質數，依序試除到「質數的平方 ≤ 該數」即可。例如判斷 97 是否為質數：因為 11² = 121 > 97，所以只需試除 2、3、5、7，皆無法整除，故 97 為質數。",
            "<strong>標準分解式格式</strong>：將一個大於 1 的合數寫成質因數的連乘積，且質因數由小到大排列、相同質因數寫成次方形式。例題：360 = 2³ × 3² × 5（質因數有 2、3、5 共 3 個；正因數個數為 (3+1)×(2+1)×(1+1) = 24 個）。"
          ]
        },
        {
          title: "2-2 最大公因數 (a, b) 與最小公倍數 [a, b]",
          lines: [
            "<strong>用標準分解式求 GCD 與 LCM（必考！）</strong>：最大公因數 (a, b) 取「<span class='cloze' onclick='reveal(this)'>共同質因數的最小次方</span>」相乘；最小公倍數 [a, b] 取「<span class='cloze' onclick='reveal(this)'>所有質因數的最大次方</span>」相乘。例題：若 A = 2³ × 3² × 5，B = 2² × 3⁴ × 7，則 (A, B) = 2² × 3² = 36；[A, B] = 2³ × 3⁴ × 5 × 7。",
            "<strong>互質的定義與性質</strong>：若兩個整數的最大公因數等於 <span class='cloze' onclick='reveal(this)'>1</span>，則稱這兩數「互質」（例如 8 和 15 雖然都是合數，但它們沒有共同質因數，所以互質！）。相鄰兩個正整數（如 14 與 15）必定互質；相異兩質數也必定互質。",
            "<strong>最大公因數應用題關鍵字</strong>：遇到「平分、裝袋、剪成最大正方形、最大間隔種樹（頂點都要種）」→ 求 <span class='cloze' onclick='reveal(this)'>最大公因數</span>。例題：長 84 公分、寬 60 公分的長方形紙張，剪成數個大小相同的最大正方形且無剩餘，邊長為 (84, 60) = 12 公分，可剪 (84÷12)×(60÷12) = 7 × 5 = 35 個。",
            "<strong>最小公倍數應用題關鍵字</strong>：遇到「同時出發何時再相遇、拼成最小正方形、公車同時發車、分組餘數相同」→ 求 <span class='cloze' onclick='reveal(this)'>最小公倍數</span>。注意餘數/不足數問題：若除以 6、8 皆餘 3，則為 [6, 8]k + 3；若除以 6 餘 4、除以 8 餘 6（都是「不足 2」），則為 [6, 8]k - 2。",
            "<strong>重要公式補充</strong>：對任意兩正整數 a, b，恆有 a × b = (a, b) × [a, b]（兩數乘積等於最大公因數乘以最小公倍數）。"
          ]
        },
        {
          title: "2-3 正負分數的四則運算與去括號技巧",
          lines: [
            "<strong>帶分數負號超級陷阱</strong>：-2 又 3/4 等於 <span class='cloze' onclick='reveal(this)'>-(2 + 3/4)</span> = -2 - 3/4，絕對不是 -2 + 3/4！在做帶分數加減拆解時，「整數部分」與「分數部分」必須帶著同一個負號。",
            "<strong>分數加減與通分簡算</strong>：算式中若出現相同分母或可湊成整數的分數，可先運用交換律與結合律分組計算。例題：(-3 又 5/7) + 4 又 2/9 - 1 又 2/7 = (-3 又 5/7 - 1 又 2/7) + 4 又 2/9 = -5 + 4 又 2/9 = -7/9，比全部通分快又準。",
            "<strong>分數乘除與約分</strong>：帶分數乘除時，一定要先化成 <span class='cloze' onclick='reveal(this)'>假分數</span> 再計算！「除以一個不為 0 的數，等於乘以它的 <span class='cloze' onclick='reveal(this)'>倒數</span>」（例：-3/4 的倒數是 -4/3，注意倒數不會改變正負號；相反數才變號）。",
            "<strong>分數指數與拆項</strong>：(-2/3)² = 4/9，而 -(2/3)² = -4/9；遇到複雜括號時，可先判斷整體正負號，再全部化為正數做約分，最不容易出錯。"
          ]
        }
      ],
      diagrams: [
        {
          title: "最大公因數（平分切塊）vs. 最小公倍數（拼大正方形）卡通插圖",
          caption: "記憶口訣：往內切小塊（平分、最寬間隔）用 GCD；往外拼大塊（同時相遇、重疊）用 LCM！",
          img: "./assets/math-gcdlcm.jpg"
        },
        {
          title: "質因數分解與標準分解式卡通插圖",
          caption: "1 不是質數也不是合數；2 是最小的質數，也是唯一一個偶數質數。",
          img: "./assets/math-1228-prime.jpg"
        },
        {
          title: "倍數判別法速記卡通插圖",
          caption: "3/9 看各位數字和；4 看末兩位；11 看奇數位與偶數位數字和的差是否為 0 或 11 的倍數。",
          img: "./assets/math-1228-div.jpg"
        },
        {
          title: "帶分數負號拆解與倒數不變號陷阱卡通插圖",
          caption: "-2 又 3/4 = -(2 + 3/4) = -2 - 3/4，整數與分數都要帶負號；倒數不變號（-3/4 的倒數為 -4/3）。",
          img: "./assets/math-1228-frac.jpg"
        }
      ],
      tables: [
        {
          title: "最大公因數 vs. 最小公倍數題型辨識對照表",
          headers: ["比較項目", "最大公因數 (a, b)", "最小公倍數 [a, b]"],
          rows: [
            ["標準分解式取法", "共同質因數取「最小次方」", "所有質因數取「最大次方」"],
            ["數值大小關係", "小於或等於兩數", "大於或等於兩數"],
            ["常見應用題關鍵字", "平分、裝袋、切最大正方形、最大間距", "同時相遇、輪班休假、拼最小正方形"],
            ["餘數／不足數口訣", "先扣餘數（或加不足數），再求 GCD", "先求 LCM 的倍數，最後再加餘數（或減不足數）"]
          ]
        }
      ]
    },
    {
      id: "m3",
      badge: "單元 3",
      title: "一元一次式化簡、解一元一次方程式與應用問題",
      boxes: [
        {
          title: "3-1 一元一次式的列式與化簡細節",
          lines: [
            "<strong>省略乘號與係數規範</strong>：數字寫在文字前面（3 × x 寫成 3x）；係數為 1 或 -1 時「1」省略（1x 寫成 x，-1x 寫成 -x）；帶分數乘以未知數要先化成假分數（1 又 1/2 × x 寫成 (3/2)x）。",
            "<strong>同類項合併</strong>：只有文字與次方完全相同的項才能合併加減，常數項只能和常數項合併（例如：3x + 5 - 7x + 2 = -4x + 7，不可再合併成 3x）。",
            "<strong>分數型一次式化簡（極高頻錯題！）</strong>：化簡 (2x - 1)/3 - (x + 2)/4 時，因為「沒有等號」，絕對 <span class='cloze' onclick='reveal(this)'>不能同乘 12</span> 把分母消掉！只能「通分」成同分母 12：= [4(2x - 1) - 3(x + 2)] / 12 = (8x - 4 - 3x - 6) / 12 = (5x - 10) / 12。特別注意減號分配進去的變號（-3 × 2 = -6）！",
            "<strong>常見列式技巧</strong>：打折與加價（定價 x 元打八折為 0.8x；成本 x 元加三成為 1.3x）；連續整數（設中間數為 x，則三數為 x-1, x, x+1；若是連續偶數或奇數則公差為 2，設為 x-2, x, x+2）；二位數表示法（十位數為 a、個位數為 b，此數的值為 <span class='cloze' onclick='reveal(this)'>10a + b</span>）。"
          ]
        },
        {
          title: "3-2 等量公理與解一元一次方程式",
          lines: [
            "<strong>方程式的解（根）</strong>：使等號左右兩邊相等的未知數值，稱為方程式的解。題目若說「x = 3 是方程式 ax - 5 = 4 的解」，直接將 x = 3 <span class='cloze' onclick='reveal(this)'>代入</span> 方程式，得 3a - 5 = 4，立刻解出 a = 3。",
            "<strong>解一元一次方程式四步驟</strong>：① 去分母（等號兩邊同乘各分母的最小公倍數，記得常數項也要乘！）；② 去括號（注意負號變號）；③ 移項（過等號要變號，含未知數移左邊、常數移右邊）；④ 化簡求值（ax = b → x = b/a）。",
            "<strong>去分母經典陷阱</strong>：解 (x - 1)/2 - 1 = (x + 2)/3，兩邊同乘 6 時，左邊的「- 1」常常被漏乘！正確應寫成 3(x - 1) - 6 = 2(x + 2)，得 3x - 3 - 6 = 2x + 4，解得 x = 13。",
            "<strong>無解與無限多組解（延伸觀念）</strong>：化簡後若變成 0x = 0，代表任何數代入都成立（<span class='cloze' onclick='reveal(this)'>無限多組解</span>）；若變成 0x = 5（非零常數），代表無解。"
          ]
        },
        {
          title: "3-3 一元一次方程式經典應用題型拆解",
          lines: [
            "<strong>利潤與打折問題（模考必考）</strong>：先設「成本」為 x 元，若定價依成本加四成，則定價 = 1.4x；若再按定價打八折賣出，售價 = 1.4x × 0.8 = 1.12x；獲利 = 售價 - 成本 = 0.12x（即賺了成本的 12%）。",
            "<strong>過剩與不足問題（分東西／住帳篷）</strong>：若設帳篷有 x 頂，每頂住 5 人多出 4 人（總人數 = 5x + 4），每頂住 6 人則空出 1 頂且最後一頂只住 2 人（共住滿 x-2 頂，總人數 = 6(x - 2) + 2）。利用總人數相等列式：5x + 4 = 6x - 10，解得 x = 14 頂。",
            "<strong>追趕與相遇問題</strong>：距離 ＝ 速率 × 時間。相向而行（面對面走）相遇時，兩人所走距離「相加」等於總距離；同向追趕時，快者所走距離「減去」慢者所走距離等於原本落後的距離（例：甲分速 80 公尺，乙分速 60 公尺，乙先走 5 分鐘（300 公尺）後甲才追，設 t 分鐘追上：80t - 60t = 300，t = 15 分鐘）。",
            "<strong>年齡問題關鍵</strong>：兩人的「<span class='cloze' onclick='reveal(this)'>年齡差永遠不變</span>」！設今年小美 x 歲、媽媽 3x 歲，6 年後兩人各加 6 歲，依題意列式即可。"
          ]
        }
      ],
      diagrams: [
        {
          title: "化簡一次式（只能通分）vs. 解方程式（同乘消分母）卡通插圖",
          caption: "最高頻失分點：沒有等號只能「通分」，有等號才能「同乘最小公倍數消分母」，而且常數項千萬不能漏乘！",
          img: "./assets/math-linear.jpg"
        },
        {
          title: "一元一次方程式生活應用：打折利潤與帳篷過剩不足卡通插圖",
          caption: "打折先設成本 x；過剩與不足問題抓住「總人數不變」列等式！",
          img: "./assets/math-1228-word.jpg"
        }
      ],
      tables: [
        {
          title: "一次式化簡 vs. 解一次方程式對照表",
          headers: ["比較項目", "一次式化簡 (無等號)", "一元一次方程式 (有等號)"],
          rows: [
            ["遇見分母時", "只能通分（保留分母）", "等號兩邊同乘最小公倍數（消去分母）"],
            ["最後結果形式", "化簡成 ax + b 的算式", "求出未知數的值 x = k"],
            ["最常見錯誤", "自己亂乘分母把它消掉", "去分母時忘記乘常數項；去括號忘記變號"]
          ]
        }
      ]
    },
    {
      id: "m4",
      badge: "單元 4",
      title: "二元一次方程式與二元一次聯立方程式及其應用",
      boxes: [
        {
          title: "4-1 二元一次方程式的解與整數解個數",
          lines: [
            "<strong>二元一次方程式定義</strong>：含有兩種未知數（如 x, y），且未知數的最高次數都是 1 次的等式（注意：不可含有 xy 相乘項，且未知數不可在分母）。",
            "<strong>解的數量</strong>：單一個二元一次方程式有 <span class='cloze' onclick='reveal(this)'>無限多組解</span>；但若限制 x、y 必須為「正整數」或「非負整數」，則解的組數為有限個，考試時需逐一列舉檢查。",
            "<strong>正整數解列表技巧</strong>：求 2x + 3y = 24 的正整數解有幾組？口訣：「<span class='cloze' onclick='reveal(this)'>從係數大的未知數開始代</span>」（這裡 y 的係數 3 較大，且 24 與 3y 都是 3 的倍數，故 x 必為 3 的倍數）。試代 y = 2 → x = 9；y = 4 → x = 6；y = 6 → x = 3；y = 8 → x = 0（不合，0 不是正整數！）。故正整數解共有 3 組。",
            "<strong>同類項合併與化簡</strong>：若式子寫成 (3x - 2y + 1) - 2(x - 3y + 4) = 0，先展開整理成 ax + by = c 的標準形式，再進行後續求解。"
          ]
        },
        {
          title: "4-2 代入消去法、加減消去法與特殊聯立方程組",
          lines: [
            "<strong>代入消去法適用時機</strong>：當其中一式已經寫成「y = ...」或「x = ...」，或某個未知數係數為 1 或 -1 時最方便。例：{ y = 2x - 1, 3x + 2y = 12 }，將 y = 2x - 1 整個用括號代入第二式：3x + 2(2x - 1) = 12 → 7x = 14 → x = 2，再代回得 y = 3。",
            "<strong>加減消去法適用時機</strong>：當兩式已經排成對齊的標準式，可將兩式分別乘以適當倍數，使 x 或 y 的係數「相等」或「互為相反數」。口訣：「<span class='cloze' onclick='reveal(this)'>同號相減、異號相加</span>」。",
            "<strong>係數對稱型聯立方程組（模考速解法！）</strong>：遇到像 { 19x + 21y = 61, 21x + 19y = 59 } 係數很大且交叉對調的題目，千萬不要硬乘！步驟一：兩式相加 → 40x + 40y = 120 → <span class='cloze' onclick='reveal(this)'>x + y = 3</span>；步驟二：兩式相減 → -2x + 2y = 2 → <span class='cloze' onclick='reveal(this)'>-x + y = 1</span>；瞬間秒解 x = 1、y = 2！",
            "<strong>聯立方程組解的三種情況</strong>：一般恰有「一組解」；若化簡後出現 0x + 0y = 0（兩式完全成比例，如 x+y=2 與 2x+2y=4），代表「無限多組解」（幾何上兩直線重合）；若出現 0x + 0y = 非零數（係數成比例但常數不成比例，如 x+y=2 與 2x+2y=5），代表「無解」（幾何上兩直線平行）。"
          ]
        },
        {
          title: "4-3 二元一次聯立方程式經典應用問題",
          lines: [
            "<strong>雞兔同籠與票價問題</strong>：設兩個未知數（如大人 x 人、小孩 y 人）比一元一次更好列式。例：共買 12 張票，全票 150 元、半票 80 元，共花 1380 元 → 列式 { x + y = 12, 150x + 80y = 1380 }，解得 x = 6, y = 6。",
            "<strong>數字對調問題</strong>：設原二位數十位數字為 x、個位數字為 y，則原數為 10x + y；對調後的新數為 <span class='cloze' onclick='reveal(this)'>10y + x</span>。若題目說兩位數字和為 11，且新數比原數大 27 → { x + y = 11, (10y + x) - (10x + y) = 27 }，整理第二式得 9y - 9x = 27 → y - x = 3，立刻解出 x = 4, y = 7（原數為 47）。",
            "<strong>濃度與混合問題</strong>：溶質重 ＝ 溶液總重 × 百分濃度。例如 10% 食鹽水 x 克與 25% 食鹽水 y 克混合成 15% 食鹽水 300 克 → { x + y = 300, 0.1x + 0.25y = 300 × 0.15 = 45 }，第二式同乘 100 得 10x + 25y = 4500，解出 x = 200, y = 100。",
            "<strong>看錯係數問題（常考！）</strong>：甲看錯 a，表示他算出來的解「依然滿足沒看錯的那一式」！乙看錯 b，則乙的解「依然滿足沒看錯的另一式」。分別將甲、乙的解代回各自沒看錯的方程式，就能求出正確的未知係數。"
          ]
        }
      ],
      diagrams: [
        {
          title: "二元一次聯立方程式天平概念卡通插圖",
          caption: "兩個未知數需要兩條獨立條件（兩座平衡天平）才能唯一解出蘋果 x 與橘子 y 的數值！",
          img: "./assets/math-sys-eq.jpg"
        },
        {
          title: "係數對稱型聯立方程組速解法卡通插圖",
          caption: "看到係數交叉對調的大數字，先「兩式相加」再「兩式相減」，兩步瞬間秒殺！",
          img: "./assets/math-1228-sym.jpg"
        }
      ],
      tables: [
        {
          title: "二元一次聯立方程式解的種類與條件對照表",
          headers: ["解的情況", "係數關係 (a₁x+b₁y=c₁ 與 a₂x+b₂y=c₂)", "幾何圖形意義"],
          rows: [
            ["恰有一組解", "a₁/a₂ ≠ b₁/b₂（x, y 係數不成比例）", "兩直線交於一點"],
            ["無限多組解", "a₁/a₂ = b₁/b₂ = c₁/c₂（全部成比例）", "兩直線重合（同一條線）"],
            ["無解", "a₁/a₂ = b₁/b₂ ≠ c₁/c₂（前面成比例，常數不同）", "兩直線平行（永不相交）"]
          ]
        }
      ]
    },
    {
      id: "m5",
      badge: "單元 5",
      title: "直角坐標平面與二元一次方程式的圖形",
      boxes: [
        {
          title: "5-1 直角坐標平面、四個象限與點到坐標軸距離",
          lines: [
            "<strong>有序數對與象限符號</strong>：坐標記為 (x, y)，先看左右（x 坐標），再看上下（y 坐標）。第一象限 (+, +)、第二象限 (-, +)、第三象限 (-, -)、第四象限 (+, -)。",
            "<strong>坐標軸上的點不屬於任何象限！</strong>：若點在 <span class='cloze' onclick='reveal(this)'>x 軸</span> 上，則其 <span class='cloze' onclick='reveal(this)'>y 坐標 = 0</span>（記為 (a, 0)）；若點在 <span class='cloze' onclick='reveal(this)'>y 軸</span> 上，則其 <span class='cloze' onclick='reveal(this)'>x 坐標 = 0</span>（記為 (0, b)）。原點為 (0, 0)。",
            "<strong>點到坐標軸的距離（絕對值陷阱！）</strong>：點 P(x, y) 到 <span class='cloze' onclick='reveal(this)'>x 軸</span> 的距離是 <span class='cloze' onclick='reveal(this)'>|y|</span>；到 <span class='cloze' onclick='reveal(this)'>y 軸</span> 的距離是 <span class='cloze' onclick='reveal(this)'>|x|</span>（常常考相反！記法：看上下距離就是 y 坐標的絕對值，所以是到 x 軸的距離）。例題：點 (-3, 5) 到 x 軸距離為 5，到 y 軸距離為 3。",
            "<strong>點的平移與對稱</strong>：向右移 h、向上移 k → 坐標變成 (x + h, y + k)；向左減 x、向下減 y。點 (a, b) 關於 x 軸對稱點為 <span class='cloze' onclick='reveal(this)'>(a, -b)</span>；關於 y 軸對稱點為 <span class='cloze' onclick='reveal(this)'>(-a, b)</span>；關於原點對稱點為 <span class='cloze' onclick='reveal(this)'>(-a, -b)</span>。"
          ]
        },
        {
          title: "5-2 二元一次方程式的圖形與兩軸圍成三角形面積",
          lines: [
            "<strong>直線畫法（兩點定一直線）</strong>：任何二元一次方程式 ax + by = c（a, b 不全為 0）的圖形都是一條直線。畫圖最快的兩點就是找「與 x 軸交點（令 y = 0）」與「與 y 軸交點（令 x = 0）」。",
            "<strong>鉛垂線與水平線特殊方程式</strong>：通過 (a, b) 且平行 y 軸（垂直 x 軸）的「鉛垂線」方程式為 <span class='cloze' onclick='reveal(this)'>x = a</span>（上面所有點的 x 坐標都是 a）；通過 (a, b) 且平行 x 軸（垂直 y 軸）的「水平線」方程式為 <span class='cloze' onclick='reveal(this)'>y = b</span>（上面所有點的 y 坐標都是 b）。",
            "<strong>通過原點的直線特徵</strong>：若直線 ax + by = c 通過原點 (0, 0)，代入得 0 + 0 = c，因此常數項 <span class='cloze' onclick='reveal(this)'>c 必為 0</span>（即型如 y = mx 或 ax + by = 0 的直線必過原點）。",
            "<strong>求直線方程式（待定係數法）</strong>：已知直線通過兩點 A(1, 3) 與 B(-1, -1)，設直線為 y = ax + b，將兩點代入解聯立：{ 3 = a + b, -1 = -a + b }，兩式相加得 2 = 2b → b = 1、a = 2，故直線方程式為 y = 2x + 1。",
            "<strong>直線與兩坐標軸圍成的三角形面積（必考！）</strong>：先令 x = 0 求與 y 軸交點 (0, q)，再令 y = 0 求與 x 軸交點 (p, 0)，則此直角三角形的面積 = <span class='cloze' onclick='reveal(this)'>|p| × |q| ÷ 2</span>（記得加絕對值，因為邊長必須為正！）。例題：3x - 4y = 12 與兩軸交於 (4, 0) 與 (0, -3)，三角形面積 = 4 × 3 ÷ 2 = 6。"
          ]
        },
        {
          title: "5-3 二元一次聯立方程式的幾何意義（兩直線交點）",
          lines: [
            "<strong>聯立解＝交點坐標</strong>：兩條直線 L₁ 與 L₂ 的交點坐標，就是這兩個方程式所組成聯立方程組的解！若題目說兩直線交於點 (2, -1)，代表把 x = 2, y = -1 代入兩條直線方程式都會成立。",
            "<strong>三線共點問題</strong>：若三條直線相交於同一點，先拿「沒有未知係數」的兩條直線解聯立求出交點坐標，再把交點代入第三條直線，即可求出未知係數。",
            "<strong>直線不通過第幾象限的判斷</strong>：利用與兩軸的交點位置畫出草圖！例如 2x - 3y = 6，交 x 軸於 (3, 0)、交 y 軸於 (0, -2)，連線經過第一、三、四象限，故「不通過第二象限」。"
          ]
        }
      ],
      diagrams: [
        {
          title: "直角坐標平面象限與直線 y = 2x + 1 圖形示意圖",
          caption: "點 P(x, y) 到 x 軸距離 = |y|、到 y 軸距離 = |x|；直線與兩軸圍成面積 = |p| × |q| ÷ 2。",
          svg: `<svg viewBox="0 0 360 240" width="340" height="220" style="background:#f8fafc;border-radius:10px;border:1px solid #cbd5e1;">
            <defs><marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/></marker></defs>
            <line x1="20" y1="120" x2="340" y2="120" stroke="#334155" stroke-width="2" marker-end="url(#arr)"/>
            <line x1="180" y1="225" x2="180" y2="15" stroke="#334155" stroke-width="2" marker-end="url(#arr)"/>
            <text x="342" y="124" font-size="13" font-weight="bold" fill="#334155">x</text>
            <text x="186" y="20" font-size="13" font-weight="bold" fill="#334155">y</text>
            <text x="166" y="135" font-size="12" fill="#475569">O(0,0)</text>
            <text x="255" y="45" font-size="13" font-weight="bold" fill="#2563eb">第一象限 (+,+)</text>
            <text x="35" y="45" font-size="13" font-weight="bold" fill="#7c3aed">第二象限 (-,+)</text>
            <text x="35" y="200" font-size="13" font-weight="bold" fill="#dc2626">第三象限 (-,-)</text>
            <text x="255" y="200" font-size="13" font-weight="bold" fill="#059669">第四象限 (+,-)</text>
            <line x1="115" y1="210" x2="230" y2="25" stroke="#e11d48" stroke-width="2.5"/>
            <circle cx="180" cy="100" r="4" fill="#e11d48"/>
            <circle cx="167.5" cy="120" r="4" fill="#e11d48"/>
            <text x="187" y="98" font-size="11" font-weight="bold" fill="#be123c">(0, 1)</text>
            <text x="115" y="114" font-size="11" font-weight="bold" fill="#be123c">(-0.5, 0)</text>
            <text x="215" y="38" font-size="12" font-weight="bold" fill="#be123c">y = 2x + 1</text>
          </svg>`
        },
        {
          title: "直角坐標象限與點到兩軸距離卡通插圖",
          caption: "點 P(-3, 5) 到 x 軸距離看 |y| = 5，到 y 軸距離看 |x| = 3，距離永遠加絕對值！",
          img: "./assets/math-1228-quad.jpg"
        },
        {
          title: "鉛垂線、水平線與過原點直線卡通插圖",
          caption: "x = 3 為鉛垂線；y = 2 為水平線；常數項 c = 0（如 y = 2x）必通過原點 O(0, 0)！",
          img: "./assets/math-1228-hvline.jpg"
        },
        {
          title: "直線與兩坐標軸圍成三角形面積卡通插圖",
          caption: "先令 x=0、y=0 找出兩軸交點，面積 = |p| × |q| ÷ 2，記得邊長要加絕對值！",
          img: "./assets/math-1228-triarea.jpg"
        }
      ],
      tables: [
        {
          title: "直角坐標軸與特殊直線性質對照表",
          headers: ["項目／位置", "坐標或方程式特徵", "模考常見問題提醒"],
          rows: [
            ["x 軸上的點", "(a, 0)，即 y = 0", "不屬於任何象限；直線 y = 0 就是 x 軸"],
            ["y 軸上的點", "(0, b)，即 x = 0", "不屬於任何象限；直線 x = 0 就是 y 軸"],
            ["鉛垂線（平行 y 軸）", "方程式為 x = k", "垂直 x 軸，線上所有點 x 坐標相同"],
            ["水平線（平行 x 軸）", "方程式為 y = k", "垂直 y 軸，線上所有點 y 坐標相同"],
            ["點 P(a, b) 到兩軸距離", "到 x 軸為 |b|；到 y 軸為 |a|", "距離永遠加絕對值，且 x/y 對應相反"]
          ]
        }
      ]
    },
    {
      id: "m_extra",
      badge: "單元 1～5 實戰",
      title: "課內經典計算題與文字應用題逐題演練",
      boxes: [
        {
          title: "實戰演練一：數線中點、科學記號與最大公因數綜合應用",
          lines: [
            "<strong>數線對稱與絕對值計算例題</strong>：已知數線上 A(a)、B(b) 兩點的中點為 M(-3)，且 A 與 B 的距離為 14，求 A、B 兩點的坐標（假設 A 在 B 的左邊）。解析：因為中點到兩端點距離相等，所以 M 到 A 與 M 到 B 的距離都是 14 ÷ 2 = 7。往左邊減 7 得 A = -3 - 7 = -10；往右邊加 7 得 B = -3 + 7 = 4。驗算：中點 (-10 + 4) ÷ 2 = -3，距離 |-10 - 4| = 14，完全正確！",
            "<strong>科學記號生活單位換算例題</strong>：臺灣某晶圓廠生產的先進晶片電晶體線寬為 3 奈米，若 1 奈米等於十億分之一公尺（10⁻⁹ 公尺），請問一根頭髮直徑約 60 微米（1 微米 = 10⁻⁶ 公尺）相當於幾個 3 奈米線寬並列？解析：先把單位統一成公尺：頭髮直徑 = 60 × 10⁻⁶ = 6 × 10⁻⁵ 公尺；電晶體線寬 = 3 × 10⁻⁹ 公尺。兩者相除得 (6 × 10⁻⁵) ÷ (3 × 10⁻⁹) = 2 × 10⁴ = 20,000 個！",
            "<strong>最小公倍數餘數與不足數整合例題</strong>：某班學生人數在 120 人到 160 人之間，若每 6 人分一組多 4 人、每 8 人分一組多 6 人、每 10 人分一組多 8 人，請問該班共有多少人？解析：觀察餘數，發現 6 - 4 = 2、8 - 6 = 2、10 - 8 = 2，全都是「不足 2 人」！因此總人數必為 [6, 8, 10] 的公倍數再減 2。計算 [6, 8, 10] = 120，檢查 120 × 1 - 2 = 118（不在 120～160 之間）；120 × 2 - 2 = 238（太大）。若題目範圍改為 100～150 人，答案即為 118 人！"
          ]
        }
      ]
    }
  ],
  interactives: [
    {
      type: "numberline",
      mode: "distance",
      title: "互動數線拖曳器：兩點距離 |a - b| 與中點坐標",
      tag: "拖曳數線",
      min: -10, max: 10, initA: -5, initB: 3
    },
    {
      type: "slider_sim",
      mode: "math_linear",
      title: "二元一次直線 y = ax + b 與兩軸面積實驗室",
      tag: "拖曳直線",
      sliders: [
        { key: "a", label: "斜率 a", min: -4, max: 4, step: 1, init: 2 },
        { key: "b", label: "y 截距 b", min: -5, max: 5, step: 1, init: -4 }
      ]
    },
    {
      type: "classifier",
      title: "GCD (平分切塊) vs. LCM (同時相遇) 題型分類箱",
      tag: "點擊分類",
      buckets: ["求最大公因數 (GCD)", "求最小公倍數 (LCM)"],
      items: [
        { label: "長方形紙剪成最大正方形", bucket: 0, note: "往內切最大塊用 GCD" },
        { label: "兩班公車何時同時發車", bucket: 1, note: "往外找共同倍數時間用 LCM" },
        { label: "糖果平分裝進最多禮盒", bucket: 0, note: "平分組數取 GCD" },
        { label: "小磁磚拼成最小正方形", bucket: 1, note: "往外拼大塊用 LCM" },
        { label: "道路兩旁等距種樹最大間隔", bucket: 0, note: "最大間隔用 GCD" },
        { label: "除 6 餘 4、除 8 餘 6 求人數", bucket: 1, note: "同不足 2 → [6,8]k - 2" }
      ]
    },
    {
      type: "sorter",
      title: "解一元一次方程式「四步驟」順序排排看",
      tag: "步驟排序",
      items: [
        "① 去分母（兩邊同乘最小公倍數，常數項別漏乘）",
        "② 去括號（注意括號前負號要變號）",
        "③ 移項合併（過等號變號，同類項合併）",
        "④ 係數化為 1（ax = b → x = b/a）"
      ]
    },
    {
      type: "builder",
      title: "負底數、科學記號與坐標距離快篩練習",
      tag: "即時對答",
      prompts: [
        { stem: "計算 (-2)⁴ 與 -2⁴ 的差別，何者正確？", choices: ["兩者都是 +16", "(-2)⁴ = 16，-2⁴ = -16", "(-2)⁴ = -16，-2⁴ = 16"], ans: 1, exp: "括號內負號一起四次方得 +16；沒括號先算 2⁴ 再加負號得 -16。" },
        { stem: "點 P(-3, 5) 到 x 軸與 y 軸的距離分別為何？", choices: ["到 x 軸 3、到 y 軸 5", "到 x 軸 5、到 y 軸 3", "到 x 軸 -3、到 y 軸 5"], ans: 1, exp: "到 x 軸距離看 |y| = 5；到 y 軸距離看 |x| = 3。" },
        { stem: "3.6 × 10⁻⁴ 從小數點後第幾位開始出現非零數字？", choices: ["第 3 位", "第 4 位", "第 5 位"], ans: 1, exp: "負指數 -4 代表小數點後第 4 位開始非零（0.00036）。" }
      ]
    }
  ],
  quiz: [
    {
      question: "下列哪一個數的計算結果為「正數」？",
      options: [
        { prefix: "A", text: "-2⁴", correct: false, explanation: "-2⁴ 代表 -(2×2×2×2) = -16，負號不在括號內，沒有一起乘方，所以結果是負數。" },
        { prefix: "B", text: "(-2)³", correct: false, explanation: "(-2)³ = (-2)×(-2)×(-2) = -8，負數的奇數次方依然是負數。" },
        { prefix: "C", text: "-(-2)²", correct: false, explanation: "先算 (-2)² = +4，前面還有一個負號，所以 -(+4) = -4，結果仍是負數。" },
        { prefix: "D", text: "(-2)⁴", correct: true, explanation: "(-2)⁴ 代表 4 個 (-2) 相乘，偶數個負數相乘得正數 +16，正確！" }
      ]
    },
    {
      question: "已知甲數 = 4.5 × 10⁻⁴，乙數 = 3.2 × 10⁻⁵，關於兩數的敘述何者正確？",
      options: [
        { prefix: "A", text: "甲數從小數點後第 5 位開始出現非零數字", correct: false, explanation: "10⁻⁴ 代表從小數點後第 4 位開始出現非零數字（0.00045），不是第 5 位。" },
        { prefix: "B", text: "甲數 + 乙數 = 4.82 × 10⁻⁴", correct: true, explanation: "先化成相同次方：乙數 = 0.32 × 10⁻⁴，故甲 + 乙 = (4.5 + 0.32) × 10⁻⁴ = 4.82 × 10⁻⁴，完全正確！" },
        { prefix: "C", text: "甲數 × 乙數 = 14.4 × 10⁻⁹", correct: false, explanation: "14.4 不符合科學記號 1 ≤ a < 10 的規定，應寫成 1.44 × 10⁻⁸。" },
        { prefix: "D", text: "乙數比甲數大", correct: false, explanation: "10⁻⁴ = 0.0001 比 10⁻⁵ = 0.00001 大，所以甲數 (0.00045) > 乙數 (0.000032)。" }
      ]
    },
    {
      question: "若 A = 2³ × 3² × 5，B = 2² × 3³ × 7，則 (A, B) 與 [A, B] 分別為何？",
      options: [
        { prefix: "A", text: "(A, B) = 2² × 3²，[A, B] = 2³ × 3³ × 5 × 7", correct: true, explanation: "最大公因數取共同質因數的最小次方 (2² × 3²)；最小公倍數取所有質因數的最大次方 (2³ × 3³ × 5 × 7)，完全正確！" },
        { prefix: "B", text: "(A, B) = 2³ × 3³，[A, B] = 2² × 3² × 5 × 7", correct: false, explanation: "次方取反了！最大公因數應取「最小次方」，最小公倍數才取「最大次方」。" },
        { prefix: "C", text: "(A, B) = 2² × 3² × 5 × 7，[A, B] = 2³ × 3³", correct: false, explanation: "5 和 7 不是 A 與 B 共同的質因數，不能放進最大公因數裡。" },
        { prefix: "D", text: "(A, B) = 2 × 3，[A, B] = 2⁵ × 3⁵ × 5 × 7", correct: false, explanation: "公因數應取共同質因數的「最小次方」2² × 3²，而公倍數不是把次方相加，是取「較大次方」。" }
      ]
    },
    {
      question: "在直角坐標平面上，點 P(-4, 7) 到 x 軸的距離與到 y 軸的距離之和為多少？",
      options: [
        { prefix: "A", text: "3", correct: false, explanation: "距離必須取絕對值且相加，不是 7 + (-4) = 3。" },
        { prefix: "B", text: "4", correct: false, explanation: "4 只是點 P 到 y 軸的距離 |-4| = 4，題目問的是兩距離之和。" },
        { prefix: "C", text: "7", correct: false, explanation: "7 只是點 P 到 x 軸的距離 |7| = 7，題目問的是兩距離之和。" },
        { prefix: "D", text: "11", correct: true, explanation: "點 (-4, 7) 到 x 軸距離為 |y| = |7| = 7，到 y 軸距離為 |x| = |-4| = 4，兩者之和 = 7 + 4 = 11，正確！" }
      ]
    },
    {
      question: "直線 L：2x - 3y = 12 與 x 軸、y 軸所圍成的三角形面積為多少平方單位？",
      options: [
        { prefix: "A", text: "6", correct: false, explanation: "交點分別為 (6, 0) 與 (0, -4)，底為 6、高為 4，面積應為 6 × 4 ÷ 2 = 12，不是 6。" },
        { prefix: "B", text: "12", correct: true, explanation: "令 y = 0 得 x = 6（交 x 軸於 (6,0)）；令 x = 0 得 y = -4（交 y 軸於 (0,-4)）。面積 = |6| × |-4| ÷ 2 = 12，正確！" },
        { prefix: "C", text: "-12", correct: false, explanation: "面積代表圖形大小，永遠為正數，不可為負數，計算時須取邊長絕對值。" },
        { prefix: "D", text: "24", correct: false, explanation: "忘記除以 2 了！三角形面積公式為「底 × 高 ÷ 2」。" }
      ]
    }
  ],
  hanlin: [
    "正負數、數線與絕對值（第一冊）",
    "指數律與科學記號（第一冊）",
    "因數倍數與最大公因數／最小公倍數（第一冊）",
    "正負分數四則運算（第一冊）",
    "一元一次方程式列式與應用（第一冊）",
    "二元一次聯立方程式（第二冊）",
    "直角坐標平面與二元一次方程式圖形（第二冊）"
  ]
};
