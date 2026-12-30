window.LESSONS = window.LESSONS || {};

// 01/06 (三) 生物 第 6～9 單元（6,000+ 字課內深度精講版）
window.LESSONS["01-06"] = {
  date: "01/06 (三)",
  subj: "生物",
  unit: "第 6～9 單元",
  intro: "第二冊（七下）生物全細節深度總複習！涵蓋細胞分裂與減數分裂、無性與有性生殖、人類與開花植物生殖、孟德爾遺傳法則與人類血型／性聯遺傳、演化學說與五界生物分類（特別是植物界四大類群與動物界脊椎／無脊椎動物）、以及生態系組成、能量金字塔與物質循環。第二冊是自然科會考最愛考圖表與推論的部分，所有課內小細節與實驗探究都幫你整理進來了！",
  sections: [
    {
      id: "b6",
      badge: "單元 6",
      title: "細胞分裂、減數分裂與生物的生殖",
      boxes: [
        {
          title: "6-1 染色體、細胞分裂 vs. 減數分裂超級對照",
          lines: [
            "<strong>染色體與同源染色體基本觀念</strong>：細胞核內的遺傳物質平時呈細絲狀（染色質），在細胞分裂時會濃縮聚縮成棒狀的「染色體」。體細胞中的染色體兩兩成對，大小、形狀相似且控制同一類性狀（一條來自父方、一條來自母方），稱為「<span class='cloze' onclick='reveal(this)'>同源染色體</span>」（記為 2n；人類體細胞有 23 對＝46 條）。配子（精子、卵）中的染色體不成對，稱為「<span class='cloze' onclick='reveal(this)'>單套</span>」（記為 n；人類精子或卵只有 23 條）。",
            "<strong>細胞分裂（體細胞分裂）流程與結果</strong>：主要功能為「單細胞生物繁殖」與「多細胞生物生長、修補破損組織」。過程：染色體複製 <span class='cloze' onclick='reveal(this)'>1 次</span> → 細胞分裂 <span class='cloze' onclick='reveal(this)'>1 次</span> → 產生 <span class='cloze' onclick='reveal(this)'>2 個</span> 子細胞。重點特徵：同源染色體「不會」分離，子細胞與母細胞的染色體數目完全相同（2n → 2n），遺傳物質完全一樣！",
            "<strong>減數分裂（產生配子）流程與結果</strong>：只發生在生殖器官（睪丸、卵巢、花藥、胚珠）產生配子時！過程：染色體複製 <span class='cloze' onclick='reveal(this)'>1 次</span> → 連續分裂 <span class='cloze' onclick='reveal(this)'>2 次</span>（第一次分裂「同源染色體分離」，第二次分裂「複製染色體分離」）→ 產生 <span class='cloze' onclick='reveal(this)'>4 個</span> 子細胞。子細胞染色體數目減半（2n → n），且因為同源染色體各自隨機分配，產生的配子彼此遺傳組合不同，經受精作用（n + n = 2n）後才能維持物種染色體數目恆定！",
            "<strong>實驗探究：觀察洋蔥根尖與蛙類細胞分裂</strong>：植物成長最旺盛的部位在「根尖」與「莖頂（生長點）」，因此觀察細胞分裂實驗常切取洋蔥根尖，染色後在顯微鏡下觀察染色體排列與分離。"
          ]
        },
        {
          title: "6-2 無性生殖 vs. 有性生殖、人類生殖與開花植物生殖",
          lines: [
            "<strong>無性生殖五大類型與優缺點</strong>：不經配子結合，直接由母體產生新個體，子代與親代性狀「幾乎完全相同」（除非發生突變），優點是繁殖快速且可保留優良性狀，缺點是環境劇變時缺乏遺傳變異容易滅絕。五大類型：① <span class='cloze' onclick='reveal(this)'>分裂生殖</span>（變形蟲、草履蟲、細菌）；② <span class='cloze' onclick='reveal(this)'>出芽生殖</span>（酵母菌、水螅）；③ <span class='cloze' onclick='reveal(this)'>斷裂生殖</span>（渦蟲、海星、顫藻、水綿）；④ <span class='cloze' onclick='reveal(this)'>孢子繁殖</span>（黴菌、蕈類、苔蘚、蕨類──注意：孢子是無性生殖細胞，不需受精直接萌發！）；⑤ <span class='cloze' onclick='reveal(this)'>營養器官繁殖</span>（利用根如番薯、莖如馬鈴薯塊莖/草莓匍匐莖/洋蔥鱗莖、葉如落地生根；農業上的扦插與組織培養皆屬此類）。",
            "<strong>動物有性生殖：體外受精 vs. 體內受精與卵生／胎生</strong>：水生動物（大部分魚類、兩生類）多為「體外受精、卵生」（需產大量卵提高受精與存活率）；陸生動物（爬蟲類、鳥類、哺乳類）為適應乾燥陸地環境，演化出「體內受精」，其中爬蟲與鳥類為卵生（有卵殼保護與大量卵黃提供養分），胎盤哺乳類（人類）為胎生（受精卵於「<span class='cloze' onclick='reveal(this)'>輸卵管</span>」上端受精，著床於「<span class='cloze' onclick='reveal(this)'>子宮</span>」內壁發育，透過胎盤與臍帶與母體交換養分與廢物，注意母體血液與胎兒血液「並不直接相通」，而是透過擴散交換；羊膜內的羊水則能保護胎兒防震與防乾燥）。",
            "<strong>雞蛋的構造與功能細節（課本實驗必考！）</strong>：未受精蛋的小白點只有細胞核（胚盤）；卵殼保護並具氣孔交換氣體；氣室儲存空氣（放在鈍端，放置越久氣室越大）；卵白（蛋白）與卵黃提供養分；<span class='cloze' onclick='reveal(this)'>繫帶</span>固定卵黃位置（由蛋白形成，不是細胞膜！）。注意：整個雞蛋中，只有「卵黃＋胚盤」屬於一個單細胞！",
            "<strong>開花植物的有性生殖（雙重構造對應必背！）</strong>：雄蕊包含花絲與花藥（內有花粉粒，含精細胞）；雌蕊包含柱頭、花柱與子房（內含胚珠，胚珠內有卵細胞）。傳粉方式分蟲媒花（花瓣大、鮮豔、有香味與花蜜）與風媒花（花小不顯眼、無香味花蜜、花粉多且輕、柱頭常呈羽毛狀）。受精後：「<span class='cloze' onclick='reveal(this)'>子房</span>」發育為「<span class='cloze' onclick='reveal(this)'>果實</span>」；「<span class='cloze' onclick='reveal(this)'>胚珠</span>」發育為「<span class='cloze' onclick='reveal(this)'>種子</span>」（受精卵發育為胚，胚珠壁發育為種皮）。一顆西瓜有 200 粒種子，代表當時子房內至少有 200 個胚珠且需 200 粒花粉完成受精！"
          ]
        }
      ],
      diagrams: [
        {
          title: "細胞分裂 vs 減數分裂卡通插圖",
          caption: "細胞分裂（體細胞）複製 1 次分裂 1 次 → 2 個子細胞 (2n→2n)；減數分裂（產生配子）複製 1 次分裂 2 次 → 4 個子細胞 (2n→n)。",
          img: "./assets/bio-0106-celldiv.jpg"
        },
        {
          title: "無性生殖五大類型卡通插圖",
          caption: "分裂生殖（變形蟲）、出芽生殖（酵母菌、水螅）、斷裂生殖（渦蟲、海星）、孢子繁殖（黴菌、腎蕨）、營養器官繁殖（馬鈴薯、落地生根）。",
          img: "./assets/bio-0106-asexual.jpg"
        },
        {
          title: "體外受精卵生 vs 體內受精胎生卡通插圖",
          caption: "魚蛙水中體外受精卵生；人類輸卵管受精、子宮著床，透過胎盤臍帶以擴散作用交換養分，母體與胎兒血液不直接相通！",
          img: "./assets/bio-0106-fertilize.jpg"
        },
        {
          title: "雞蛋構造與功能卡通插圖",
          caption: "只有未受精的「卵黃＋胚盤」才是一個細胞！氣室在鈍端（放越久越大）；繫帶由蛋白形成，固定卵黃。",
          img: "./assets/bio-0106-egg.jpg"
        },
        {
          title: "開花植物花朵構造與「子房→果實、胚珠→種子」對應圖",
          caption: "記憶重點：雄蕊花藥產花粉（精細胞）；雌蕊子房內的胚珠產卵細胞。受精後子房膨大成果實，胚珠發育成種子！",
          svg: `<svg viewBox="0 0 360 190" width="340" height="180" style="background:#fdf2f8;border-radius:10px;border:1px solid #f9a8d4;">
            <path d="M180,170 L180,120" stroke="#15803d" stroke-width="5" stroke-linecap="round"/>
            <ellipse cx="180" cy="105" rx="34" ry="26" fill="#fbcfe8" stroke="#db2777" stroke-width="2"/>
            <rect x="173" y="45" width="14" height="36" fill="#fbcfe8" stroke="#db2777" stroke-width="2"/>
            <ellipse cx="180" cy="43" rx="14" ry="7" fill="#f472b6" stroke="#db2777" stroke-width="1.5"/>
            <circle cx="180" cy="100" r="9" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5"/>
            <circle cx="180" cy="116" r="9" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5"/>
            <path d="M140,125 Q115,85 125,55" fill="none" stroke="#65a30d" stroke-width="2"/>
            <ellipse cx="125" cy="52" rx="8" ry="5" fill="#facc15" stroke="#a16207"/>
            <path d="M220,125 Q245,85 235,55" fill="none" stroke="#65a30d" stroke-width="2"/>
            <ellipse cx="235" cy="52" rx="8" ry="5" fill="#facc15" stroke="#a16207"/>
            <text x="198" y="46" font-size="11" font-weight="bold" fill="#9d174d">柱頭 (接花粉)</text>
            <text x="248" y="55" font-size="11" font-weight="bold" fill="#854d0e">花藥 (含花粉)</text>
            <text x="220" y="102" font-size="11" font-weight="bold" fill="#be185d">子房 → 果實</text>
            <text x="220" y="120" font-size="11" font-weight="bold" fill="#b45309">胚珠 → 種子</text>
            <text x="20" y="105" font-size="11" fill="#166534">注意：胚珠數 ＝</text>
            <text x="20" y="120" font-size="11" fill="#166534">未來果實內的種子數</text>
          </svg>`
        }
      ],
      tables: [
        {
          title: "細胞分裂 vs. 減數分裂完整對照表",
          headers: ["比較項目", "細胞分裂（體細胞）", "減數分裂（產生配子）"],
          rows: [
            ["發生部位", "全身體細胞（根尖、皮膚等）", "生殖器官（睪丸、卵巢、花藥、胚珠）"],
            ["染色體複製次數", "1 次", "1 次"],
            ["細胞分裂次數", "1 次", "2 次（同源染色體先分離）"],
            ["子細胞數目與染色體", "2 個，染色體數不變 (2n → 2n)", "4 個，染色體數減半 (2n → n)"],
            ["遺傳物質與親代關係", "與親代完全相同", "與親代不同（只得一半且隨機組合）"]
          ]
        }
      ]
    },
    {
      id: "b7",
      badge: "單元 7",
      title: "孟德爾遺傳法則、人類遺傳、突變與生物技術",
      boxes: [
        {
          title: "7-1 孟德爾遺傳法則與棋盤方格計算細節",
          lines: [
            "<strong>基因、等位基因與顯隱性</strong>：控制同一性狀的一對遺傳因子稱為「<span class='cloze' onclick='reveal(this)'>等位基因</span>」，分別位於一對同源染色體的相對位置上。顯性等位基因用大寫字母（如 T）表示，隱性用小寫（如 t）；只要有一個顯性等位基因（TT 或 Tt）就會表現顯性性狀；必須兩個都是隱性（tt）才會表現隱性性狀。「基因型」指基因組合（TT、Tt、tt），「表現型」指外觀性狀（高莖、矮莖）。",
            "<strong>孟德爾豌豆實驗黃金比例（直接背起來秒殺！）</strong>：① 純品系高莖 (TT) × 純品系矮莖 (tt) → 第一子代 (F₁) 全部為 Tt（100% 顯性高莖）；② 兩株異型合子交配（Tt × Tt）→ 第二子代 (F₂) 基因型比例為 TT：Tt：tt = <span class='cloze' onclick='reveal(this)'>1：2：1</span>，表現型比例為高莖：矮莖 = <span class='cloze' onclick='reveal(this)'>3：1</span>；③ 試交（Tt × tt）→ 子代基因型與表現型比例皆為 <span class='cloze' onclick='reveal(this)'>1：1</span>。",
            "<strong>機率獨立事件考點（必考！）</strong>：若某對夫妻都是有酒窩的異型合子（Aa × Aa），已知他們生了三個有酒窩的小孩，請問第四胎生出無酒窩小孩的機率是多少？答案依然是 <span class='cloze' onclick='reveal(this)'>1/4</span>！因為每一胎的受精都是獨立事件，不會受到前面幾胎影響。"
          ]
        },
        {
          title: "7-2 人類遺傳（性別、ABO 血型、遺傳疾病）、突變與生物技術",
          lines: [
            "<strong>人類性別遺傳</strong>：人類 23 對染色體中，前 22 對為體細胞男女皆同的「體染色體」，第 23 對為決定性別的「<span class='cloze' onclick='reveal(this)'>性染色體</span>」（男性為 XY、女性為 XX）。女性產生的卵只含 X；男性產生的精子一半含 X、一半含 Y，因此胎兒性別是由「<span class='cloze' onclick='reveal(this)'>父親的精子</span>」決定的，每一胎生男或生女的機率永遠各為 1/2（50%）。",
            "<strong>人類 ABO 血型遺傳（多對等位基因／複等位基因）</strong>：由 Iᴬ、Iᴮ、i 三種等位基因控制（每人體細胞內依然只有兩個！），其中 Iᴬ 與 Iᴮ 對 i 為顯性，但 Iᴬ 與 Iᴮ 之間互為「等顯性（共顯性）」。A 型基因型為 IᴬIᴬ 或 Iᴬi；B 型為 IᴮIᴮ 或 Iᴮi；AB 型為 IᴬIᴮ；O 型為 ii。經典推論：若父母為 A 型 (Iᴬi) 與 B 型 (Iᴮi)，則小孩可能出現 <span class='cloze' onclick='reveal(this)'>A、B、AB、O 四種血型都有可能</span>！",
            "<strong>性聯遺傳與體染色體遺傳疾病</strong>：如紅綠色盲與血友病屬於「<span class='cloze' onclick='reveal(this)'>X 染色體隱性遺傳</span>」，因為男性只有一條 X 染色體（X'Y 就會發病），女性則需兩條都是隱性（X'X'）才會發病，因此男性罹患率遠高於女性。白化症（白子）則為體染色體隱性遺傳。唐氏症則是因為減數分裂異常，導致第 21 對染色體多出一條（共 47 條染色體）。",
            "<strong>突變與生物技術</strong>：突變是指遺傳物質（DNA）發生改變。自然突變率極低，但接觸 X 光、紫外線、放射性物質或亞硝酸鹽等化學物質會大幅提高突變率；特別注意：「體細胞」突變（如皮膚癌）不會遺傳給子代，唯有「<span class='cloze' onclick='reveal(this)'>生殖細胞（配子）</span>」突變才會遺傳給下一代！生物技術包含：複製動物（如桃莉羊──取體細胞核植入去核卵細胞，屬於無性生殖，性狀與提供細胞核的母羊完全相同）與「基因轉殖」（將人類胰島素基因轉殖到大腸桿菌質體中大量生產胰島素，或製造抗蟲玉米／螢光魚）。"
          ]
        }
      ],
      diagrams: [
        {
          title: "孟德爾豌豆實驗黃金比例卡通插圖",
          caption: "Tt × Tt 子代基因型 1:2:1、表現型高:矮 = 3:1；試交 Tt × tt = 1:1；注意每一胎皆為獨立事件，互不影響！",
          img: "./assets/bio-0106-mendel.jpg"
        },
        {
          title: "人類性別遺傳與 ABO 血型卡通插圖",
          caption: "性別由父親精子 (X 或 Y) 決定，每胎生男生女機率各 1/2；A型 (Iᴬi) × B型 (Iᴮi) 可生出 A、B、AB、O 四種血型！",
          img: "./assets/bio-0106-abo.jpg"
        },
        {
          title: "性聯遺傳、突變與基因轉殖卡通插圖",
          caption: "紅綠色盲為 X 染色體隱性遺傳（男性較易罹患）；只有「生殖細胞突變」才會遺傳；桃莉羊複製屬無性生殖。",
          img: "./assets/bio-0106-mutation.jpg"
        }
      ],
      tables: [
        {
          title: "人類 ABO 血型基因型與表現型對照表",
          headers: ["表現型（血型）", "可能的基因型", "可產生配子種類"],
          rows: [
            ["A 型", "IᴬIᴬ 或 Iᴬi", "Iᴬ 或 i"],
            ["B 型", "IᴮIᴮ 或 Iᴮi", "Iᴮ 或 i"],
            ["AB 型", "IᴬIᴮ", "Iᴬ 與 Iᴮ（各半）"],
            ["O 型", "ii", "只有 i"]
          ]
        }
      ]
    },
    {
      id: "b8",
      badge: "單元 8",
      title: "演化、生物命名分類與五界生物（植物界與動物界）",
      boxes: [
        {
          title: "8-1 達爾文天擇說、化石證據與二名法分類階層",
          lines: [
            "<strong>達爾文「天擇說」四大步驟（必背順序！）</strong>：<span class='cloze' onclick='reveal(this)'>過度繁殖 → 生存競爭 → 個體差異 → 適者生存（不適者淘汰）</span>。注意：變異是在天擇「之前」就已經存在（如原本就有深色蛾與淺色蛾），環境只是扮演篩選者，不會主動「因為需要而突變」（那是錯誤的用進廢退說！）。另外，人擇（如育種出長毛狗、高產乳牛）是依照人類喜好挑選，天擇則是依照自然環境。",
            "<strong>化石與地質年代推論</strong>：化石多保存於「<span class='cloze' onclick='reveal(this)'>沉積岩</span>」中。通常越底層的岩層越古老，化石結構越簡單、水生為主；越上層越年輕、構造越複雜。馬的演化趨勢：體型由小變大、腳趾由四趾退化為單趾（適應奔跑）、牙齒齒冠變高（適應啃食堅硬青草）。",
            "<strong>林奈「二名法」與分類七階層</strong>：由大到小為「<span class='cloze' onclick='reveal(this)'>界、門、綱、目、科、屬、種</span>」（階層越低，包含的生物種類越少，但彼此親緣關係越近、共同特徵越多！）。同種的定義是「自然狀況下能交配並產生具有生殖能力後代」（如馬與驢交配產生的騾不具生殖能力，故馬和驢不同種）。二名法用拉丁文斜體書寫，由「<span class='cloze' onclick='reveal(this)'>屬名（字首大寫，名詞）＋ 種小名（全部小寫，形容詞）</span>」組成，例如人類 <em>Homo sapiens</em>。若兩種生物「屬名」相同，代表同屬，親緣關係很近！"
          ]
        },
        {
          title: "8-2 五界生物特徵、植物界四大類群與動物界分類",
          lines: [
            "<strong>病毒不屬於五界生物！</strong>：病毒只有蛋白質外殼與內部遺傳物質（DNA 或 RNA），沒有細胞構造，離開活細胞就無法表現生命現象（絕對寄生），因此不在五界之內。",
            "<strong>五界生物核心辨識特徵</strong>：① <span class='cloze' onclick='reveal(this)'>原核生物界</span>（無核膜！無膜狀胞器，如細菌、藍綠菌）；② <span class='cloze' onclick='reveal(this)'>原生生物界</span>（有核膜為真核，含藻類［有葉綠體可光合作用］、原生動物［草履蟲/變形蟲］與原生菌類［黏菌］，通常構造簡單無器官分化）；③ <span class='cloze' onclick='reveal(this)'>真菌界</span>（真核、具細胞壁［幾丁質］、無葉綠體行異營分解者，除酵母菌為單細胞外多具菌絲，靠孢子繁殖，如黴菌、香菇、靈芝）。",
            "<strong>植物界四大類群演化順序（必考對照！）</strong>：① <span class='cloze' onclick='reveal(this)'>蘚苔植物</span>（地錢、土馬騌）：無維管束、無真正根莖葉，靠擴散運輸水分故植株矮小，需水媒受精、孢子繁殖；② <span class='cloze' onclick='reveal(this)'>蕨類植物</span>（腎蕨、山蘇、過貓）：有維管束、有根莖葉（多為地下莖與羽狀複葉，幼葉捲曲），但無種子、無花果實，仍靠葉背孢子囊堆的「孢子」繁殖；③ <span class='cloze' onclick='reveal(this)'>裸子植物</span>（松、柏、杉、銀杏、蘇鐵）：有維管束與種子，但無花無果實，種子裸露無果皮包覆，具雌雄毬果；④ <span class='cloze' onclick='reveal(this)'>被子植物（開花植物）</span>：演化最進步、種類最多！具維管束、花、果實與種子（種子被果皮包覆），分為單子葉（1 片子葉、平行脈、鬚根系、花瓣 3 的倍數）與雙子葉（2 片子葉、網狀脈、軸根系、花瓣 4 或 5 的倍數）。",
            "<strong>動物界主要門類細節</strong>：無脊椎動物包含刺絲胞動物（水母、珊瑚、海葵）、扁形動物（渦蟲，再生力強）、軟體動物（蝸牛、章魚、蛤蜊）、環節動物（蚯蚓、水蛭，身體分節）、節肢動物（種類與數量最多！具外骨骼與分節附肢，需蛻皮，包含昆蟲、蜘蛛、蝦蟹）、棘皮動物（海星、海膽，全為海生，具管足）。脊椎動物五大綱（依演化順序）：魚類（鰓呼吸、變溫）、兩生類（青蛙/蠑螈，幼體鰓成體肺＋濕潤皮膚，卵無殼需水生體外受精）、爬蟲類（龜/蛇/鱷魚，體表有鱗片或骨板防失水、體內受精卵有殼）、鳥類（羽毛、中空骨骼與氣囊、恆溫）、哺乳類（毛髮、乳腺哺乳、胎生［鴨嘴獸針鼴卵生除外］、恆溫）。"
          ]
        }
      ],
      diagrams: [
        {
          title: "達爾文天擇說四大步驟與化石地層卡通插圖",
          caption: "過度繁殖 → 個體差異 → 生存競爭 → 適者生存；未翻轉沉積岩地層越底層越古老、構造越簡單。",
          img: "./assets/bio-0106-darwin.jpg"
        },
        {
          title: "林奈二名法與分類七階層卡通插圖",
          caption: "界門綱目科屬種（越往下親緣越近）；二名法＝屬名(字首大寫)＋種小名(小寫)；同種需能交配產下具生殖力後代。",
          img: "./assets/bio-0106-binomial.jpg"
        },
        {
          title: "五界生物特徵卡通插圖（病毒不在五界內！）",
          caption: "原核（無核膜）、原生（真核最原始）、真菌（有細胞壁無葉綠體，分解者）、植物、動物；病毒無細胞構造不在五界！",
          img: "./assets/bio-0106-5kingdoms.jpg"
        },
        {
          title: "植物界四大類群演化樹（蘚苔 → 蕨類 → 裸子 → 被子）",
          caption: "兩大演化關鍵分界：維管束出現（蕨類起跳脫矮小）、種子出現（裸子起擺脫對水的依賴受精）、果實保護（被子植物稱霸陸地）。",
          img: "./assets/bio-plants.jpg"
        },
        {
          title: "裸子植物（松果種子裸露）vs. 被子植物（果皮包覆種子）",
          caption: "記得：松樹、銀杏、蘇鐵都不是開花植物，它們的毬果不是果實！",
          img: "./assets/bio-gymnosperm.png"
        },
        {
          title: "脊椎動物五大綱（魚類 → 兩生 → 爬蟲 → 鳥類 → 哺乳類）",
          caption: "恆溫動物只有「鳥類與哺乳類」；兩生類是脊椎動物登陸先驅但皮膚無防失水構造，爬蟲類才真正適應乾燥陸地！",
          img: "./assets/bio-vertebrates.jpg"
        }
      ],
      tables: [
        {
          title: "植物界四大類群特徵比較表",
          headers: ["植物類群", "維管束", "根、莖、葉", "花、果實", "繁殖構造"],
          rows: [
            ["蘚苔植物（地錢、土馬騌）", "無", "無真正根莖葉", "無", "孢子（需水受精）"],
            ["蕨類植物（腎蕨、山蘇）", "有", "有（地下莖）", "無", "孢子（葉背孢子囊堆）"],
            ["裸子植物（松、柏、銀杏）", "有", "有", "無（具毬果）", "裸露種子（風媒）"],
            ["被子植物（單/雙子葉植物）", "有", "有", "有", "果實包覆種子"]
          ]
        }
      ]
    },
    {
      id: "b9",
      badge: "單元 9",
      title: "生態系組成、能量流動、物質循環與人類環境",
      boxes: [
        {
          title: "9-1 族群與群集、生物交互作用與物質能量流動",
          lines: [
            "<strong>生態階層組成</strong>：同種個體群聚稱為「<span class='cloze' onclick='reveal(this)'>族群</span>」（如大安森林公園裡所有的臺灣藍鵲）；同一區域內所有不同種的族群集合稱為「<span class='cloze' onclick='reveal(this)'>群集（群落）</span>」；群集加上非生物環境（陽光、水、空氣、土壤、溫度）即構成「<span class='cloze' onclick='reveal(this)'>生態系</span>」。估算族群大小常用「捉放法」（總數 N / 標記數 M ＝ 第二次捉總數 n / 第二次有標記數 m）與樣區法（植物或移動慢的動物）。",
            "<strong>生物間四大交互作用</strong>：① <span class='cloze' onclick='reveal(this)'>掠食</span>（一吃一被吃，兩者數量常呈消長循環）；② <span class='cloze' onclick='reveal(this)'>競爭</span>（食物或棲地重疊，對雙方皆不利）；③ <span class='cloze' onclick='reveal(this)'>寄生</span>（一方得利、另一方受害但通常不立即死亡，如寄生蜂、跳蚤、菟絲子）；④ <span class='cloze' onclick='reveal(this)'>共生</span>（互利共生：如豆科植物與根瘤菌、海葵與小丑魚、地衣中的藻類與真菌；片利共生：如附生蘭花與大樹、印魚與鯊魚）。",
            "<strong>能量流動「單向遞減」vs. 物質循環「重複利用」</strong>：能量（源自太陽能）經生產者固定後沿食物鏈傳遞，每往上一階約只有 <span class='cloze' onclick='reveal(this)'>10%</span> 的能量能傳給下一階（約 90% 散失為熱能），因此形成「<span class='cloze' onclick='reveal(this)'>能量金字塔</span>」，且食物鏈通常不會超過四到五階！相反地，碳、氮、水等物質可透過「<span class='cloze' onclick='reveal(this)'>分解者</span>（真菌與腐生細菌）」分解遺體排泄物後「回歸環境重複循環利用」。特別注意：有毒物質（如重金屬汞、DDT）不易被排出，會隨著食物鏈往高級消費者累積濃度越來越高，稱為「<span class='cloze' onclick='reveal(this)'>生物放大作用</span>」！",
            "<strong>碳循環與氮循環關鍵角色</strong>：碳循環靠生產者「光合作用」吸收 CO₂，靠生物「呼吸作用」與燃燒化石燃料釋放 CO₂。氮氣（N₂）雖佔大氣 78%，但動植物無法直接利用，必須靠閃電或「<span class='cloze' onclick='reveal(this)'>固氮細菌</span>（如根瘤菌）」轉化為含氮化合物（硝酸鹽/銨鹽）才能被植物吸收；最後再由「脫氮細菌」將其還原成氮氣回到大氣。"
          ]
        },
        {
          title: "9-2 各類生態系特徵與生物多樣性保育",
          lines: [
            "<strong>水域與陸域生態系</strong>：海洋生態系中，「<span class='cloze' onclick='reveal(this)'>河口生態系</span>」因淡水海水交會且帶來大量有機碎屑，生產力極高，常見招潮蟹與耐鹽的水筆仔（胎生苗、支持根、呼吸根）。深海區（透光區 200 公尺以下）無生產者，生物多為消費者與分解者。陸域依年雨量與溫度分為森林（雨量最多，熱帶雨林物種最豐富）、草原（草食動物多）與沙漠（晝夜溫差大，仙人掌葉變針狀、莖肥厚儲水）。",
            "<strong>生物多樣性三大層次與環境危機</strong>：包含「遺傳（基因）多樣性」、「物種多樣性」與「生態系多樣性」。人類面臨的環境危機：過度排放溫室氣體（CO₂、甲烷）導致全球暖化；氮磷肥料與清潔劑流入水域造成「<span class='cloze' onclick='reveal(this)'>優養化</span>」（藻類暴增遮蔽陽光並耗盡水中溶氧，導致魚蝦大量死亡）；引進「<span class='cloze' onclick='reveal(this)'>外來入侵種</span>」（如福壽螺、小花蔓澤蘭、美國螯蝦、綠鬣蜥）因缺乏天敵而排擠本土物種。臺灣現有九座國家公園保育生態。"
          ]
        }
      ],
      diagrams: [
        {
          title: "生物四大交互作用與能量/物質循環卡通插圖",
          caption: "互利共生(+,+)、寄生(+,-)、競爭(-,-)、掠食(+,-)；能量金字塔逐級遞減約 10%（單向不循環），但碳氮物質可經分解者循環利用！",
          img: "./assets/bio-0106-ecology.jpg"
        },
        {
          title: "河口生態系與優養化／外來入侵種危機卡通插圖",
          caption: "河口水筆仔具胎生苗、支持根與呼吸根；氮磷過量造成藻類暴增耗氧導致「優養化」；福壽螺、綠鬣蜥、小花蔓澤蘭為常見外來入侵種。",
          img: "./assets/bio-0106-env.jpg"
        },
        {
          title: "能量金字塔（10% 遞減法則）與生物放大作用示意圖",
          caption: "能量單向流動且越往上層越少（1000 → 100 → 10 → 1）；但無法分解的重金屬／農藥毒素卻是越往上層濃度越高！",
          svg: `<svg viewBox="0 0 360 190" width="340" height="180" style="background:#f0fdf4;border-radius:10px;border:1px solid #86efac;">
            <polygon points="180,20 140,58 220,58" fill="#ef4444" stroke="#b91c1c" stroke-width="1.5"/>
            <text x="180" y="48" text-anchor="middle" font-size="10" font-weight="bold" fill="#fff">三級消費者 (1%)</text>
            <polygon points="140,58 108,96 252,96 220,58" fill="#f97316" stroke="#c2410c" stroke-width="1.5"/>
            <text x="180" y="82" text-anchor="middle" font-size="11" font-weight="bold" fill="#fff">二級消費者 (10%)</text>
            <polygon points="108,96 76,134 284,134 252,96" fill="#eab308" stroke="#a16207" stroke-width="1.5"/>
            <text x="180" y="120" text-anchor="middle" font-size="11" font-weight="bold" fill="#fff">初級消費者 (100%)</text>
            <polygon points="76,134 44,172 316,172 284,134" fill="#22c55e" stroke="#15803d" stroke-width="1.5"/>
            <text x="180" y="158" text-anchor="middle" font-size="12" font-weight="bold" fill="#fff">生產者 (植物／藻類 1000%)</text>
            <text x="242" y="42" font-size="10" font-weight="bold" fill="#dc2626">↑ 毒素累積最高</text>
            <text x="242" y="56" font-size="10" fill="#dc2626">(生物放大作用)</text>
            <text x="12" y="42" font-size="10" font-weight="bold" fill="#15803d">能量單向遞減</text>
            <text x="12" y="56" font-size="10" fill="#15803d">(約傳遞 10%)</text>
          </svg>`
        }
      ],
      tables: [
        {
          title: "生態系「能量流動 vs. 物質循環」比較表",
          headers: ["比較項目", "能量流動（太陽能→化學能→熱能）", "物質循環（碳、氮、水）"],
          rows: [
            ["流動方向", "單向流動，不可逆轉重複利用", "可循環重複利用"],
            ["數量變化", "逐級遞減（每階僅保留約 10%）", "總量守恆，不斷在生物與環境間轉換"],
            ["關鍵角色", "生產者負責固定太陽能", "分解者（真菌、腐生細菌）負責回歸環境"]
          ]
        }
      ]
    },
    {
      id: "b_extra",
      badge: "單元 6～9 探究",
      title: "課本重要實驗探究與遺傳演化學說細節補充",
      boxes: [
        {
          title: "課內實驗探究：捉放法估算族群、顯微鏡觀察與生物分類檢索表",
          lines: [
            "<strong>族群密度估算「捉放法」操作限制與誤差討論</strong>：在生態學中估計魚池裡吳郭魚的數量時，先捕捉 50 隻做上防水標記後放回池中（M = 50），等待一段時間讓牠們與原族群充分混合後，再隨機捕捉 40 隻（n = 40），若發現其中有 5 隻帶有標記（m = 5），則估計總數量 N = (50 × 40) ÷ 5 = 400 隻。注意誤差來源：若標記脫落，會導致第二次捕獲的標記數 m 變小，進而使估算總數 N 「高估（偏大）」；若標記太顯眼容易被天敵吃掉，同樣會高估族群；若魚群喜歡躲在固定角落沒有充分混合，則結果會嚴重失真。",
            "<strong>二歧式檢索表判讀原則</strong>：生物分類常使用「二歧式檢索表」，每一次只選擇「一項明確、可觀察的構造或特徵」（例如：有無維管束、是否會開花、有無脊椎骨、體表有無羽毛），將生物一分為二，直到找出唯一對應的物種為止；注意檢索表不可使用「主觀或隨時間改變」的特徵（例如：體型大小、好不好吃、居住在山區還是平地）。",
            "<strong>孟德爾成功選擇豌豆作為實驗材料的原因</strong>：① 生長期短、子代數目多（便於統計分析）；② 具有明顯且容易區分的對比性狀（如高莖 vs. 矮莖、圓粒 vs. 皺粒）；③ 天然為自花授粉（閉花授粉），容易獲得純品系，同時也方便進行人工異花授粉控制交配對象。"
          ]
        }
      ]
    }
  ],
  interactives: [
    {
      type: "punnett",
      mode: "pea",
      title: "孟德爾豌豆高矮莖 (TT / Tt / tt) 棋盤方格模擬器",
      tag: "遺傳實驗",
    },
    {
      type: "punnett",
      mode: "abo",
      title: "人類 ABO 血型遺傳 (Iᴬ / Iᴮ / i) 棋盤方格模擬器",
      tag: "血型模擬",
    },
    {
      type: "slider_sim",
      mode: "bio_energy",
      title: "生態系能量金字塔（10% 遞減法則）互動模擬器",
      tag: "拖曳能量",
      sliders: [
        { key: "e0", label: "生產者總能量", min: 1000, max: 10000, step: 1000, init: 5000, unit: " kcal" }
      ]
    },
    {
      type: "sorter",
      title: "植物界四大類群「演化順序」由低等到高等排排看",
      tag: "演化排序",
      items: [
        "① 蘚苔植物（無維管束、無真根莖葉，孢子繁殖）",
        "② 蕨類植物（有維管束、有根莖葉，仍靠孢子）",
        "③ 裸子植物（有維管束與裸露種子，無花無果實）",
        "④ 被子植物（開花植物，種子被果實包覆）"
      ]
    },
    {
      type: "classifier",
      title: "生物無性生殖五大類型與代表生物分類箱",
      tag: "點擊分類",
      buckets: ["分裂／出芽生殖", "斷裂／孢子繁殖", "營養器官繁殖"],
      items: [
        { label: "酵母菌、水螅", bucket: 0, note: "出芽生殖" },
        { label: "變形蟲、草履蟲、細菌", bucket: 0, note: "分裂生殖" },
        { label: "渦蟲、海星、水綿", bucket: 1, note: "斷裂生殖" },
        { label: "黴菌、香菇、腎蕨", bucket: 1, note: "孢子繁殖" },
        { label: "馬鈴薯塊莖、落地生根葉片", bucket: 2, note: "營養器官繁殖" }
      ]
    }
  ],
  quiz: [
    {
      question: "關於細胞分裂與減數分裂的比較，下列敘述何者「正確」？",
      options: [
        { prefix: "A", text: "細胞分裂染色體複製 1 次、分裂 1 次；減數分裂則複製 2 次、分裂 2 次", correct: false, explanation: "減數分裂的染色體也是只複製「1 次」，卻連續分裂「2 次」，這樣子細胞染色體數才會減半。" },
        { prefix: "B", text: "人類口腔皮膜細胞進行修補時，是透過減數分裂產生新細胞", correct: false, explanation: "體細胞的生長與修補是透過「細胞分裂」（維持 46 條染色體），減數分裂只用於產生精子與卵。" },
        { prefix: "C", text: "減數分裂產生的子細胞染色體數目為母細胞的一半，且同源染色體會分離", correct: true, explanation: "減數分裂第一次分裂時同源染色體分離，最終產生 4 個單套 (n) 配子，完全正確！" },
        { prefix: "D", text: "植物產生孢子與受精卵發育為胚的過程，皆屬於減數分裂", correct: false, explanation: "受精卵發育為胚（成長）是進行「細胞分裂」，而非減數分裂。" }
      ]
    },
    {
      question: "一顆芭樂果實切開後裡面有 80 粒種子，請問這顆芭樂在受精形成前，至少需要幾個胚珠與幾粒花粉粒？",
      options: [
        { prefix: "A", text: "1 個子房、80 個胚珠、80 粒花粉粒", correct: true, explanation: "一個子房發育為一顆果實，每個胚珠受精後發育為一粒種子（1 粒花粉管送出精細胞與 1 個胚珠內的卵結合），故需 80 個胚珠與 80 粒花粉粒，完全正確！" },
        { prefix: "B", text: "80 個子房、80 個胚珠、1 粒花粉粒", correct: false, explanation: "一顆芭樂只由 1 個子房發育而來，且 1 粒花粉只能讓 1 個胚珠受精。" },
        { prefix: "C", text: "1 個子房、1 個胚珠、80 粒花粉粒", correct: false, explanation: "1 個胚珠只能發育出 1 粒種子，不可能變出 80 粒種子。" },
        { prefix: "D", text: "80 個子房、1 個胚珠、80 粒花粉粒", correct: false, explanation: "果實是由子房發育、種子是由胚珠發育，對應關係弄反了。" }
      ]
    },
    {
      question: "小明的血型是 O 型，他爸爸是 A 型，媽媽是 B 型。請問小明的父母下一胎生出「AB 型女孩」的機率是多少？",
      options: [
        { prefix: "A", text: "1/4", correct: false, explanation: "1/4 只是生出 AB 型的機率，還必須乘上生女孩的機率 1/2！" },
        { prefix: "B", text: "1/8", correct: true, explanation: "因為小明是 O 型 (ii)，推知爸爸必為 Iᴬi、媽媽必為 Iᴮi；父母生出 AB 型 (IᴬIᴮ) 的機率為 1/4，生女孩的機率為 1/2，兩者同時發生的機率為 (1/4) × (1/2) = 1/8，完全正確！" },
        { prefix: "C", text: "1/2", correct: false, explanation: "A 型 (Iᴬi) 與 B 型 (Iᴮi) 父母可生出 A、B、AB、O 四種血型各 1/4，不是 1/2。" },
        { prefix: "D", text: "0", correct: false, explanation: "Iᴬi × Iᴮi 可以組合出 IᴬIᴮ（AB 型），並非不可能。" }
      ]
    },
    {
      question: "關於植物界四大類群的特徵，下列哪一種植物「具有維管束，但不會開花也不會產生種子」？",
      options: [
        { prefix: "A", text: "土馬騌（蘚苔植物）", correct: false, explanation: "蘚苔植物沒有維管束，構造最原始。" },
        { prefix: "B", text: "筆筒樹（蕨類植物）", correct: true, explanation: "蕨類植物已經演化出維管束與根莖葉，但仍靠葉背孢子繁殖，沒有花與種子，完全正確！" },
        { prefix: "C", text: "台灣二葉松（裸子植物）", correct: false, explanation: "裸子植物會產生裸露的「種子」（位於毬果鱗片上），只是不開花、沒有果實。" },
        { prefix: "D", text: "荷花（被子植物）", correct: false, explanation: "荷花屬於開花植物（被子植物），會開花並產生果實與種子。" }
      ]
    }
  ],
  hanlin: [
    "細胞分裂、減數分裂與無性／有性生殖（第二冊）",
    "孟德爾遺傳法則與人類遺傳／突變（第二冊）",
    "天擇說、二名法與五界生物分類（第二冊）",
    "生態系組成、能量流動、物質循環與環境保護（第二冊）"
  ]
};
