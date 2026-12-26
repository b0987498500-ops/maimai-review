// 互動式教材引擎：支援數線拖曳、參數模擬器、遺傳棋盤方格、排序器、分類箱、句型／公式建構器
(function () {
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // 1. 互動數線 (type: "numberline")
  function mountNumberline(cfg, host) {
    const mode = cfg.mode || "distance"; // "distance" | "inequality"
    const min = cfg.min != null ? cfg.min : -8;
    const max = cfg.max != null ? cfg.max : 8;
    let valA = cfg.initA != null ? cfg.initA : -4;
    let valB = cfg.initB != null ? cfg.initB : 3;
    let ineqOp = cfg.initOp || ">="; // ">", ">=", "<", "<="

    function render() {
      const span = max - min;
      const toX = v => 30 + ((v - min) / span) * 340;
      let ticks = "";
      for (let i = min; i <= max; i++) {
        const x = toX(i);
        ticks += `<line x1="${x}" y1="54" x2="${x}" y2="66" stroke="#64748b" stroke-width="${i === 0 ? 2.5 : 1.2}"/>`;
        if (i % 2 === 0 || span <= 12) {
          ticks += `<text x="${x}" y="82" text-anchor="middle" font-size="11" fill="${i === 0 ? '#0f172a' : '#475569'}" font-weight="${i === 0 ? 'bold' : 'normal'}">${i}</text>`;
        }
      }

      let overlay = "";
      let info = "";
      if (mode === "distance") {
        const x1 = toX(valA), x2 = toX(valB);
        const mid = (valA + valB) / 2;
        const xm = toX(mid);
        const dist = Math.abs(valA - valB);
        overlay = `
          <line x1="${Math.min(x1, x2)}" y1="42" x2="${Math.max(x1, x2)}" y2="42" stroke="#2563eb" stroke-width="3"/>
          <circle cx="${x1}" cy="60" r="6" fill="#dc2626"/>
          <text x="${x1}" y="28" text-anchor="middle" font-size="11" font-weight="bold" fill="#dc2626">A(${valA})</text>
          <circle cx="${x2}" cy="60" r="6" fill="#059669"/>
          <text x="${x2}" y="28" text-anchor="middle" font-size="11" font-weight="bold" fill="#059669">B(${valB})</text>
          <circle cx="${xm}" cy="60" r="4.5" fill="#7c3aed"/>
          <text x="${xm}" y="100" text-anchor="middle" font-size="11" font-weight="bold" fill="#7c3aed">中點 M(${mid})</text>
        `;
        info = `<strong>兩點距離</strong>：|${valA} - (${valB})| = <strong>${dist}</strong>　｜　<strong>中點坐標</strong>：(${valA} + ${valB}) ÷ 2 = <strong>${mid}</strong>`;
      } else {
        const x1 = toX(valA);
        const isGreater = ineqOp.startsWith(">");
        const isSolid = ineqOp.includes("=");
        const endX = isGreater ? 380 : 20;
        const ints = [];
        for (let i = min; i <= max; i++) {
          if ((ineqOp === ">" && i > valA) || (ineqOp === ">=" && i >= valA) || (ineqOp === "<" && i < valA) || (ineqOp === "<=" && i <= valA)) {
            ints.push(i);
          }
        }
        overlay = `
          <line x1="${x1}" y1="45" x2="${endX}" y2="45" stroke="#2563eb" stroke-width="4"/>
          <line x1="${x1}" y1="45" x2="${x1}" y2="60" stroke="#2563eb" stroke-width="2"/>
          <circle cx="${x1}" cy="45" r="6" fill="${isSolid ? '#2563eb' : '#ffffff'}" stroke="#2563eb" stroke-width="2.5"/>
          <text x="${x1}" y="26" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">x ${esc(ineqOp)} ${valA}</text>
        `;
        info = `<strong>不等式圖示</strong>：${isSolid ? "實心點 ●（包含端點）" : "空心點 ○（不包含端點）"}，向${isGreater ? "右" : "左"}延伸。<br>範圍內整數解（${min}～${max}）：<strong>${ints.length ? ints.join(", ") : "無"}</strong>`;
      }

      host.innerHTML = `
        <div class="iw-controls">
          <label class="iw-slider-group">點 A：<input type="range" min="${min}" max="${max}" value="${valA}" class="nl-a"/> <span>${valA}</span></label>
          ${mode === "distance"
            ? `<label class="iw-slider-group">點 B：<input type="range" min="${min}" max="${max}" value="${valB}" class="nl-b"/> <span>${valB}</span></label>`
            : `<div class="iw-slider-group">符號：${[">", ">=", "<", "<="].map(op => `<button type="button" class="iw-btn ${ineqOp === op ? 'is-active' : ''}" data-op="${op}">${esc(op)}</button>`).join("")}</div>`
          }
        </div>
        <div class="iw-svg-box">
          <svg viewBox="0 0 400 112" width="400" height="112">
            <line x1="18" y1="60" x2="384" y2="60" stroke="#334155" stroke-width="2"/>
            <polygon points="384,56 394,60 384,64" fill="#334155"/>
            ${ticks}
            ${overlay}
          </svg>
        </div>
        <div class="iw-readout">${info}</div>
      `;

      host.querySelector(".nl-a").addEventListener("input", e => { valA = Number(e.target.value); render(); });
      const bEl = host.querySelector(".nl-b");
      if (bEl) bEl.addEventListener("input", e => { valB = Number(e.target.value); render(); });
      host.querySelectorAll("[data-op]").forEach(btn => btn.addEventListener("click", () => { ineqOp = btn.dataset.op; render(); }));
    }
    render();
  }

  // 2. 通用參數模擬器 (type: "slider_sim")
  function mountSliderSim(cfg, host) {
    const state = {};
    (cfg.sliders || []).forEach(s => { state[s.key] = s.init; });
    const btns = cfg.buttons || [];
    if (btns.length && cfg.btnKey) state[cfg.btnKey] = btns[0].val;

    function computeVisual() {
      const m = cfg.mode;
      if (m === "math_linear") {
        const a = state.a, b = state.b;
        const toX = x => 160 + x * 18;
        const toY = y => 110 - y * 15;
        const yL = a * (-8) + b, yR = a * 8 + b;
        const xInt = a !== 0 ? (-b / a).toFixed(2) : "無（水平線）";
        const area = a !== 0 ? (Math.abs(-b / a) * Math.abs(b) / 2).toFixed(2) : "0（無三角形）";
        return {
          svg: `<svg viewBox="0 0 320 220" width="320" height="220">
            <line x1="15" y1="110" x2="305" y2="110" stroke="#475569" stroke-width="1.5"/>
            <line x1="160" y1="15" x2="160" y2="205" stroke="#475569" stroke-width="1.5"/>
            <line x1="${toX(-8)}" y1="${toY(yL)}" x2="${toX(8)}" y2="${toY(yR)}" stroke="#e11d48" stroke-width="2.5"/>
            <circle cx="${toX(0)}" cy="${toY(b)}" r="4.5" fill="#2563eb"/>
            ${a !== 0 ? `<circle cx="${toX(-b / a)}" cy="${toY(0)}" r="4.5" fill="#059669"/>` : ""}
            <text x="166" y="25" font-size="11" fill="#475569">y</text><text x="296" y="104" font-size="11" fill="#475569">x</text>
          </svg>`,
          text: `直線方程式：<strong>y = ${a}x ${b >= 0 ? '+ ' + b : '- ' + Math.abs(b)}</strong><br>y 軸交點：<strong>(0, ${b})</strong> ｜ x 軸交點：<strong>(${xInt}, 0)</strong> ｜ 與兩軸圍成三角形面積：<strong>${area}</strong>`
        };
      }
      if (m === "math_sector") {
        const r = state.r, deg = state.deg;
        const rad = (deg * Math.PI) / 180;
        const R = 68;
        const x2 = 110 + R * Math.cos(rad);
        const y2 = 95 - R * Math.sin(rad);
        const large = deg > 180 ? 1 : 0;
        const arcLen = (2 * r * deg / 360).toFixed(2);
        const perim = `${arcLen}π + ${2 * r}`;
        const area = (r * r * deg / 360).toFixed(2);
        return {
          svg: `<svg viewBox="0 0 220 190" width="220" height="190">
            <circle cx="110" cy="95" r="${R}" fill="#f1f5f9" stroke="#cbd5e1" stroke-dasharray="3,3"/>
            <path d="M110,95 L${110 + R},95 A${R},${R} 0 ${large},0 ${x2.toFixed(1)},${y2.toFixed(1)} Z" fill="#bfdbfe" stroke="#2563eb" stroke-width="2.5"/>
            <text x="142" y="112" font-size="11" font-weight="bold" fill="#1e40af">r=${r}</text>
            <text x="118" y="82" font-size="11" font-weight="bold" fill="#dc2626">${deg}°</text>
          </svg>`,
          text: `圓心角比例：${deg}/360<br>弧長 = <strong>${arcLen}π</strong> ｜ <strong>扇形周長 = ${perim}</strong>（記得加 2r！） ｜ 面積 = <strong>${area}π</strong>`
        };
      }
      if (m === "math_pythagoras") {
        const a = state.a, b = state.b;
        const c = Math.sqrt(a * a + b * b);
        const h = (a * b / c).toFixed(2);
        const sx = 50, sy = 150;
        const w = b * 10, ht = a * 10;
        return {
          svg: `<svg viewBox="0 0 280 180" width="280" height="180">
            <polygon points="${sx},${sy} ${sx + w},${sy} ${sx},${sy - ht}" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>
            <rect x="${sx}" y="${sy - 10}" width="10" height="10" fill="none" stroke="#16a34a" stroke-width="1.5"/>
            <text x="${sx - 18}" y="${sy - ht / 2}" font-size="12" font-weight="bold" fill="#15803d">a=${a}</text>
            <text x="${sx + w / 2}" y="${sy + 16}" font-size="12" font-weight="bold" fill="#15803d">b=${b}</text>
            <text x="${sx + w / 2 + 10}" y="${sy - ht / 2 - 4}" font-size="12" font-weight="bold" fill="#dc2626">c=${c.toFixed(2)}</text>
          </svg>`,
          text: `兩股 a=${a}, b=${b} → 斜邊 c = √(${a * a} + ${b * b}) = √${a * a + b * b} ≈ <strong>${c.toFixed(2)}</strong><br>斜邊上的高 h = (a × b) ÷ c = <strong>${h}</strong>`
        };
      }
      if (m === "math_quadratic") {
        const a = state.a, b = state.b, c = state.c;
        const D = b * b - 4 * a * c;
        const status = D > 0 ? "兩相異實根（交 x 軸兩點）" : D === 0 ? "兩相等實根／重根（相切 x 軸）" : "無實數解（不交 x 軸）";
        return {
          svg: `<svg viewBox="0 0 280 120" width="280" height="120">
            <rect x="20" y="18" width="240" height="84" rx="10" fill="${D > 0 ? '#dcfce7' : D === 0 ? '#fef3c7' : '#fee2e2'}" stroke="#64748b"/>
            <text x="140" y="50" text-anchor="middle" font-size="14" font-weight="bold" fill="#0f172a">${a}x² ${b >= 0 ? '+ ' + b : '- ' + Math.abs(b)}x ${c >= 0 ? '+ ' + c : '- ' + Math.abs(c)} = 0</text>
            <text x="140" y="75" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e40af">判別式 D = b² - 4ac = ${D}</text>
          </svg>`,
          text: `判別式 D = (${b})² - 4(${a})(${c}) = <strong>${D}</strong> → <strong>${status}</strong>`
        };
      }
      if (m === "phys_density") {
        const mass = state.m, vol = state.v;
        const d = mass / vol;
        const floats = d < 1;
        const yPos = floats ? 72 : 128;
        return {
          svg: `<svg viewBox="0 0 240 175" width="240" height="175">
            <rect x="65" y="25" width="110" height="135" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5" rx="6"/>
            <line x1="65" y1="68" x2="175" y2="68" stroke="#0369a1" stroke-width="2" stroke-dasharray="4,3"/>
            <rect x="98" y="${yPos}" width="44" height="28" rx="4" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>
            <text x="120" y="${yPos + 18}" text-anchor="middle" font-size="11" font-weight="bold" fill="#fff">D=${d.toFixed(2)}</text>
            <text x="120" y="18" text-anchor="middle" font-size="11" fill="#0369a1">水密度 = 1.0 g/cm³</text>
          </svg>`,
          text: `密度 D = ${mass} g ÷ ${vol} cm³ = <strong>${d.toFixed(2)} g/cm³</strong> → ${floats ? "小於水密度，<strong>浮於水面</strong>！" : d === 1 ? "等於水密度，<strong>懸浮水中</strong>！" : "大於水密度，<strong>沉入水底</strong>！"}`
        };
      }
      if (m === "phys_solution") {
        const temp = state.t, solute = state.s;
        const solLimit = Math.round(15 + temp * 0.6); // 模擬某鹽類溶解度 g/100g水
        const dissolved = Math.min(solute, solLimit);
        const precip = Math.max(0, solute - solLimit);
        const pct = ((dissolved / (100 + dissolved)) * 100).toFixed(1);
        return {
          svg: `<svg viewBox="0 0 260 150" width="260" height="150">
            <rect x="75" y="25" width="110" height="105" fill="#eff6ff" stroke="#2563eb" stroke-width="2" rx="6"/>
            ${precip > 0 ? `<rect x="82" y="114" width="96" height="12" fill="#cbd5e1" rx="3"/><text x="130" y="124" text-anchor="middle" font-size="9" font-weight="bold" fill="#334155">沉澱 ${precip}g</text>` : ""}
            <text x="130" y="72" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e40af">${temp}°C 溶解度 ${solLimit}g/100g水</text>
            <text x="130" y="92" text-anchor="middle" font-size="11" fill="#0369a1">已溶 ${dissolved}g / 水 100g</text>
          </svg>`,
          text: `狀態：<strong>${precip > 0 ? "飽和溶液（有未溶解沉澱 " + precip + " g）" : solute === solLimit ? "剛好飽和溶液" : "未飽和溶液"}</strong><br>重量百分濃度 = ${dissolved} ÷ (100 + ${dissolved}) × 100% = <strong>${pct}%</strong>`
        };
      }
      if (m === "phys_wave") {
        const amp = state.amp, freq = state.freq;
        let d = "M 10 65";
        for (let x = 10; x <= 330; x += 2) {
          const y = 65 - amp * Math.sin(((x - 10) / 320) * freq * 2 * Math.PI);
          d += ` L ${x} ${y.toFixed(1)}`;
        }
        const wl = (340 / (freq * 100)).toFixed(2);
        return {
          svg: `<svg viewBox="0 0 340 130" width="340" height="130">
            <line x1="10" y1="65" x2="330" y2="65" stroke="#94a3b8" stroke-dasharray="4,4"/>
            <path d="${d}" fill="none" stroke="#7c3aed" stroke-width="2.5"/>
          </svg>`,
          text: `<strong>振幅 = ${amp}</strong>（決定<strong>響度</strong>大小聲）｜ <strong>頻率 = ${freq * 100} Hz</strong>（決定<strong>音調</strong>高低）<br>同一空氣介質聲速固定 340 m/s → 波長 λ = <strong>${wl} 公尺</strong>（頻率越高，波長越短！）`
        };
      }
      if (m === "phys_lens") {
        const f = 15, d = state.d;
        let nature = "", app = "", imgX = 250, imgH = 30;
        if (d > 30) { nature = "倒立、縮小、實像（像距 f～2f）"; app = "照相機、眼睛"; imgX = 225; imgH = 18; }
        else if (d === 30) { nature = "倒立、等大、實像（像距 = 2f）"; app = "實驗測量焦距"; imgX = 240; imgH = 30; }
        else if (d > 15) { nature = "倒立、放大、實像（像距 > 2f）"; app = "投影機"; imgX = 270; imgH = 44; }
        else if (d === 15) { nature = "不成像（平行光射出）"; app = "探照燈"; imgX = 310; imgH = 0; }
        else { nature = "正立、放大、虛像（與物同側）"; app = "放大鏡"; imgX = 110; imgH = -42; }
        const objX = 180 - d * 2.2;
        return {
          svg: `<svg viewBox="0 0 360 150" width="360" height="150">
            <line x1="10" y1="80" x2="350" y2="80" stroke="#64748b" stroke-dasharray="3,3"/>
            <ellipse cx="180" cy="80" rx="8" ry="52" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
            <circle cx="147" cy="80" r="3" fill="#dc2626"/><text x="147" y="95" font-size="10" text-anchor="middle">F</text>
            <circle cx="114" cy="80" r="3" fill="#dc2626"/><text x="114" y="95" font-size="10" text-anchor="middle">2F</text>
            <circle cx="213" cy="80" r="3" fill="#dc2626"/><text x="213" y="95" font-size="10" text-anchor="middle">F'</text>
            <circle cx="246" cy="80" r="3" fill="#dc2626"/><text x="246" y="95" font-size="10" text-anchor="middle">2F'</text>
            <line x1="${objX}" y1="80" x2="${objX}" y2="50" stroke="#16a34a" stroke-width="3"/>
            <polygon points="${objX - 4},54 ${objX},44 ${objX + 4},54" fill="#16a34a"/>
            ${imgH !== 0 ? `<line x1="${imgX}" y1="80" x2="${imgX}" y2="${80 + imgH}" stroke="#e11d48" stroke-width="3" ${imgH < 0 ? 'stroke-dasharray="3,3"' : ''}/>` : ""}
          </svg>`,
          text: `焦距 f = 15 cm，物距 d = <strong>${d} cm</strong> → <strong>${nature}</strong><br>生活應用：<strong>${app}</strong>`
        };
      }
      if (m === "geo_timezone") {
        const lon = state.lon; // -180 to 180
        const diff = (lon - 120) / 15;
        let tHour = (20 + diff) % 24;
        let dayShift = "";
        if (20 + diff < 0) { tHour += 24; dayShift = "（前一天）"; }
        else if (20 + diff >= 24) { dayShift = "（隔天）"; }
        const dir = lon >= 0 ? `東經 ${lon}°` : `西經 ${Math.abs(lon)}°`;
        return {
          svg: `<svg viewBox="0 0 320 100" width="320" height="100">
            <rect x="20" y="18" width="280" height="64" rx="10" fill="#ecfeff" stroke="#0891b2"/>
            <text x="160" y="45" text-anchor="middle" font-size="13" font-weight="bold" fill="#0e7490">臺北 (東經 120°) 20:00 → 目標 (${dir})</text>
            <text x="160" y="68" text-anchor="middle" font-size="14" font-weight="bold" fill="#dc2626">當地時間：${Math.floor(tHour).toString().padStart(2, '0')}:00 ${dayShift}</text>
          </svg>`,
          text: `經度差 = ${lon - 120}° → 時差 = <strong>${diff >= 0 ? '+' + diff : diff} 小時</strong>（東加西減，每 15° 差 1 小時）`
        };
      }
      if (m === "geo_elevation") {
        const alt = state.alt;
        const baseT = 28;
        const temp = (baseT - (alt / 1000) * 6).toFixed(1);
        const yMarker = 135 - (alt / 4000) * 105;
        return {
          svg: `<svg viewBox="0 0 280 150" width="280" height="150">
            <polygon points="30,135 140,22 250,135" fill="#bbf7d0" stroke="#15803d" stroke-width="2"/>
            <line x1="20" y1="${yMarker}" x2="260" y2="${yMarker}" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,3"/>
            <text x="140" y="${yMarker - 6}" text-anchor="middle" font-size="11" font-weight="bold" fill="#b91c1c">海拔 ${alt} m（約 ${temp}°C）</text>
          </svg>`,
          text: `平地 (0m) 氣溫 28°C，高度每上升 1000 公尺降 6°C → 海拔 <strong>${alt} m</strong> 約為 <strong>${temp}°C</strong>`
        };
      }
      if (m === "bio_microscope") {
        const eye = state.eye, obj = state.obj;
        const mag = eye * obj;
        const size = obj === 4 ? 14 : obj === 10 ? 24 : 38;
        const cnt = obj === 4 ? "約 12 顆（視野亮）" : obj === 10 ? "約 5 顆（中等）" : "約 1～2 顆（視野暗，僅轉細調節輪！）";
        return {
          svg: `<svg viewBox="0 0 240 130" width="240" height="130">
            <circle cx="120" cy="65" r="54" fill="${obj === 40 ? '#cbd5e1' : obj === 10 ? '#e2e8f0' : '#f8fafc'}" stroke="#334155" stroke-width="3"/>
            <text x="120" y="${65 + size * 0.35}" text-anchor="middle" font-size="${size}" font-weight="bold" fill="#0f172a">b → q</text>
          </svg>`,
          text: `總放大倍率 = ${eye}× × ${obj}× = <strong>${mag} 倍</strong>｜細胞數目：<strong>${cnt}</strong><br>成像方向永遠為「上下顛倒、左右相反」（玻片寫 b 會看到 q）`
        };
      }
      if (m === "bio_osmosis") {
        const sol = state[cfg.btnKey] || "iso";
        const desc = sol === "hypo" ? "清水（低張）：水分進入細胞 → 紅血球脹破！植物細胞膨脹但不破（有細胞壁）"
          : sol === "hyper" ? "濃食鹽水（高張）：水分流出細胞 → 紅血球萎縮；植物細胞膜向內萎縮分離"
          : "生理食鹽水（等張）：水分子進出速率相等，細胞維持原狀";
        const rSize = sol === "hypo" ? 30 : sol === "hyper" ? 15 : 22;
        return {
          svg: `<svg viewBox="0 0 280 110" width="280" height="110">
            <circle cx="80" cy="55" r="${rSize}" fill="#fca5a5" stroke="#dc2626" stroke-width="2" ${sol === 'hypo' ? 'stroke-dasharray="4,2"' : ''}/>
            <text x="80" y="100" text-anchor="middle" font-size="11" font-weight="bold">紅血球${sol === 'hypo' ? '(脹破!)' : sol === 'hyper' ? '(萎縮)' : '(正常)'}</text>
            <rect x="170" y="25" width="60" height="60" rx="6" fill="none" stroke="#15803d" stroke-width="3"/>
            <rect x="${sol === 'hyper' ? 182 : 173}" y="${sol === 'hyper' ? 37 : 28}" width="${sol === 'hyper' ? 36 : 54}" height="${sol === 'hyper' ? 36 : 54}" rx="4" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.5"/>
            <text x="200" y="100" text-anchor="middle" font-size="11" font-weight="bold">植物細胞(細胞壁保護)</text>
          </svg>`,
          text: `<strong>${desc}</strong>`
        };
      }
      if (m === "bio_energy") {
        const e0 = state.e0;
        return {
          svg: `<svg viewBox="0 0 300 135" width="300" height="135">
            <polygon points="150,15 115,45 185,45" fill="#ef4444"/><text x="150" y="39" text-anchor="middle" font-size="10" fill="#fff">${(e0 * 0.001).toFixed(1)}</text>
            <polygon points="115,45 85,75 215,75 185,45" fill="#f97316"/><text x="150" y="65" text-anchor="middle" font-size="11" fill="#fff">二級 ${(e0 * 0.01).toFixed(0)} kcal</text>
            <polygon points="85,75 55,105 245,105 215,75" fill="#eab308"/><text x="150" y="95" text-anchor="middle" font-size="11" fill="#fff">初級 ${(e0 * 0.1).toFixed(0)} kcal</text>
            <polygon points="55,105 25,132 275,132 245,105" fill="#22c55e"/><text x="150" y="123" text-anchor="middle" font-size="12" font-weight="bold" fill="#fff">生產者 ${e0} kcal</text>
          </svg>`,
          text: `每往上一階層僅約 <strong>10%</strong> 能量傳遞：${e0} → ${(e0 * 0.1).toFixed(0)} → ${(e0 * 0.01).toFixed(0)} → ${(e0 * 0.001).toFixed(1)} kcal（重金屬毒素則相反，越上層累積越濃！）`
        };
      }
      return { svg: "", text: "" };
    }

    function render() {
      const slidersHtml = (cfg.sliders || []).map(s => `
        <label class="iw-slider-group">${esc(s.label)}：
          <input type="range" min="${s.min}" max="${s.max}" step="${s.step || 1}" value="${state[s.key]}" data-skey="${s.key}" />
          <span>${state[s.key]}${esc(s.unit || "")}</span>
        </label>
      `).join("");

      const btnsHtml = btns.length ? `<div class="iw-slider-group">${btns.map(b =>
        `<button type="button" class="iw-btn ${state[cfg.btnKey] === b.val ? 'is-active' : ''}" data-bval="${b.val}">${esc(b.label)}</button>`
      ).join("")}</div>` : "";

      const res = computeVisual();
      host.innerHTML = `
        <div class="iw-controls">${slidersHtml}${btnsHtml}</div>
        <div class="iw-svg-box">${res.svg}</div>
        <div class="iw-readout">${res.text}</div>
      `;

      host.querySelectorAll("[data-skey]").forEach(el => el.addEventListener("input", e => {
        state[el.dataset.skey] = Number(e.target.value);
        render();
      }));
      host.querySelectorAll("[data-bval]").forEach(el => el.addEventListener("click", () => {
        state[cfg.btnKey] = el.dataset.bval;
        render();
      }));
    }
    render();
  }

  // 3. 遺傳棋盤方格互動實驗室 (type: "punnett")
  function mountPunnett(cfg, host) {
    const mode = cfg.mode || "pea"; // "pea" | "abo"
    const opts = mode === "abo"
      ? [{ label: "A型 (Iᴬi)", g: ["Iᴬ", "i"] }, { label: "B型 (Iᴮi)", g: ["Iᴮ", "i"] }, { label: "AB型 (IᴬIᴮ)", g: ["Iᴬ", "Iᴮ"] }, { label: "O型 (ii)", g: ["i", "i"] }]
      : [{ label: "純高莖 (TT)", g: ["T", "T"] }, { label: "雜合高莖 (Tt)", g: ["T", "t"] }, { label: "矮莖 (tt)", g: ["t", "t"] }];
    let p1 = 1, p2 = 1;
    if (mode === "abo") { p1 = 0; p2 = 1; }

    function normGen(a, b) {
      if (mode === "pea") return [a, b].sort().join("");
      const order = { "Iᴬ": 1, "Iᴮ": 2, "i": 3 };
      return [a, b].sort((x, y) => order[x] - order[y]).join("");
    }
    function pheno(gen) {
      if (mode === "pea") return gen.includes("T") ? "高莖" : "矮莖";
      if (gen === "IᴬIᴮ") return "AB 型";
      if (gen.includes("Iᴬ")) return "A 型";
      if (gen.includes("Iᴮ")) return "B 型";
      return "O 型";
    }

    function render() {
      const g1 = opts[p1].g, g2 = opts[p2].g;
      const cells = [normGen(g1[0], g2[0]), normGen(g1[0], g2[1]), normGen(g1[1], g2[0]), normGen(g1[1], g2[1])];
      const counts = {};
      cells.forEach(c => { const ph = pheno(c); counts[ph] = (counts[ph] || 0) + 25; });
      const summary = Object.entries(counts).map(([k, v]) => `<strong>${k}</strong>：${v}%`).join(" ｜ ");

      host.innerHTML = `
        <div class="iw-controls">
          <div class="iw-slider-group">親代一：${opts.map((o, i) => `<button type="button" class="iw-btn ${p1 === i ? 'is-active' : ''}" data-p1="${i}">${o.label}</button>`).join("")}</div>
          <div class="iw-slider-group">親代二：${opts.map((o, i) => `<button type="button" class="iw-btn ${p2 === i ? 'is-active' : ''}" data-p2="${i}">${o.label}</button>`).join("")}</div>
        </div>
        <div class="iw-punnett-grid">
          <div class="iw-p-cell is-head">配子</div><div class="iw-p-cell is-head">${g2[0]}</div><div class="iw-p-cell is-head">${g2[1]}</div>
          <div class="iw-p-cell is-head">${g1[0]}</div><div class="iw-p-cell">${cells[0]}<br><small>(${pheno(cells[0])})</small></div><div class="iw-p-cell">${cells[1]}<br><small>(${pheno(cells[1])})</small></div>
          <div class="iw-p-cell is-head">${g1[1]}</div><div class="iw-p-cell">${cells[2]}<br><small>(${pheno(cells[2])})</small></div><div class="iw-p-cell">${cells[3]}<br><small>(${pheno(cells[3])})</small></div>
        </div>
        <div class="iw-readout">子代表現型機率：${summary}</div>
      `;
      host.querySelectorAll("[data-p1]").forEach(b => b.addEventListener("click", () => { p1 = Number(b.dataset.p1); render(); }));
      host.querySelectorAll("[data-p2]").forEach(b => b.addEventListener("click", () => { p2 = Number(b.dataset.p2); render(); }));
    }
    render();
  }

  // 4. 順序／時間軸排序器 (type: "sorter")
  function mountSorter(cfg, host) {
    const items = cfg.items || [];
    let pool = items.map((t, i) => ({ t, i })).sort((a, b) => ((a.i * 7 + 3) % 11) - ((b.i * 7 + 3) % 11));
    let picked = [];
    let msg = "請依正確順序由左到右依序點擊下列卡片：";

    function render() {
      const done = picked.length === items.length;
      host.innerHTML = `
        <div class="iw-readout" style="margin-top:0;margin-bottom:10px;">${msg}</div>
        <div style="margin-bottom:10px;">
          ${picked.map((p, idx) => `<span class="iw-chip is-done">${idx + 1}. ${esc(p.t)}</span>`).join("")}
        </div>
        <div>
          ${pool.map(p => `<button type="button" class="iw-btn" style="margin:4px;" data-pick="${p.i}">${esc(p.t)}</button>`).join("")}
          ${done || picked.length > 0 ? `<button type="button" class="iw-btn" style="margin:4px;" data-reset="1">🔄 重新排序</button>` : ""}
        </div>
      `;
      host.querySelectorAll("[data-pick]").forEach(b => b.addEventListener("click", () => {
        const idx = Number(b.dataset.pick);
        const expected = picked.length;
        if (idx === expected) {
          const obj = pool.find(x => x.i === idx);
          picked.push(obj);
          pool = pool.filter(x => x.i !== idx);
          msg = picked.length === items.length ? "🎉 全部順序完全正確！" : "✅ 正確！請繼續選下一個：";
        } else {
          msg = `❌ 這個不是第 ${expected + 1} 步喔，再想一下！`;
        }
        render();
      }));
      const r = host.querySelector("[data-reset]");
      if (r) r.addEventListener("click", () => {
        pool = items.map((t, i) => ({ t, i })).sort((a, b) => ((a.i * 7 + 3) % 11) - ((b.i * 7 + 3) % 11));
        picked = [];
        msg = "請依正確順序由左到右依序點擊下列卡片：";
        render();
      });
    }
    render();
  }

  // 5. 分類挑戰箱 (type: "classifier")
  function mountClassifier(cfg, host) {
    const items = cfg.items || [];
    const buckets = cfg.buckets || [];
    let selectedIdx = 0;
    const placed = {};
    let feedback = "先點選上方項目，再點擊下方對應的分類箱！";

    function render() {
      const remaining = items.map((it, i) => ({ ...it, i })).filter(it => placed[it.i] == null);
      if (remaining.length && placed[selectedIdx] != null) selectedIdx = remaining[0].i;

      host.innerHTML = `
        <div style="margin-bottom:8px;">
          ${items.map((it, i) => {
            if (placed[i] != null) return "";
            return `<button type="button" class="iw-chip ${selectedIdx === i ? 'is-active' : ''}" data-item="${i}">${esc(it.label)}</button>`;
          }).join("") || `<span style="color:var(--success);font-weight:700;">🎉 全部 ${items.length} 個項目分類完成！</span>`}
        </div>
        <div class="iw-buckets">
          ${buckets.map((b, bIdx) => {
            const mine = items.map((it, i) => ({ ...it, i })).filter(it => placed[it.i] === bIdx);
            return `
              <div class="iw-bucket" data-bucket="${bIdx}">
                <div class="iw-bucket-title">📥 ${esc(b)}</div>
                <div>${mine.map(m => `<span class="iw-chip is-done">${esc(m.label)}</span>`).join("")}</div>
              </div>
            `;
          }).join("")}
        </div>
        <div class="iw-readout">${feedback}
          ${Object.keys(placed).length ? ` <button type="button" class="iw-btn" style="margin-left:8px;" data-reset="1">🔄 重玩</button>` : ""}
        </div>
      `;

      host.querySelectorAll("[data-item]").forEach(el => el.addEventListener("click", () => {
        selectedIdx = Number(el.dataset.item);
        render();
      }));
      host.querySelectorAll("[data-bucket]").forEach(el => el.addEventListener("click", () => {
        if (placed[selectedIdx] != null) return;
        const bIdx = Number(el.dataset.bucket);
        const item = items[selectedIdx];
        if (item.bucket === bIdx) {
          placed[selectedIdx] = bIdx;
          feedback = `✅ 正確！「${item.label}」屬於「${buckets[bIdx]}」${item.note ? " — " + item.note : ""}`;
        } else {
          feedback = `❌ 「${item.label}」不屬於「${buckets[bIdx]}」喔，再試試看！`;
        }
        render();
      }));
      const r = host.querySelector("[data-reset]");
      if (r) r.addEventListener("click", () => {
        Object.keys(placed).forEach(k => delete placed[k]);
        selectedIdx = 0;
        feedback = "先點選上方項目，再點擊下方對應的分類箱！";
        render();
      });
    }
    render();
  }

  // 6. 互動填空／配對建構器 (type: "builder")
  function mountBuilder(cfg, host) {
    const prompts = cfg.prompts || [];
    let cur = 0;
    let chosen = null;

    function render() {
      const p = prompts[cur];
      host.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <span style="font-weight:700;font-size:0.86rem;color:var(--text-muted);">第 ${cur + 1} / ${prompts.length} 題</span>
          <div style="display:flex;gap:6px;">
            ${prompts.map((_, i) => `<button type="button" class="iw-btn ${i === cur ? 'is-active' : ''}" data-q="${i}">${i + 1}</button>`).join("")}
          </div>
        </div>
        <div style="font-weight:700;font-size:0.98rem;margin-bottom:10px;">${p.stem}</div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          ${p.choices.map((c, i) => {
            let cls = "iw-btn";
            if (chosen !== null) {
              if (i === p.ans) cls += " is-correct";
              else if (i === chosen) cls += " is-wrong";
            }
            return `<button type="button" class="${cls}" data-c="${i}">${esc(c)}</button>`;
          }).join("")}
        </div>
        ${chosen !== null ? `<div class="iw-readout">${chosen === p.ans ? "✅ 正確！" : "❌ 再看清楚解析："}${p.exp}</div>` : ""}
      `;
      host.querySelectorAll("[data-q]").forEach(b => b.addEventListener("click", () => { cur = Number(b.dataset.q); chosen = null; render(); }));
      host.querySelectorAll("[data-c]").forEach(b => b.addEventListener("click", () => { chosen = Number(b.dataset.c); render(); }));
    }
    render();
  }

  window.renderInteractives = function (list, rootEl) {
    if (!rootEl || !Array.isArray(list)) return;
    rootEl.innerHTML = "";
    list.forEach((cfg, idx) => {
      const card = document.createElement("div");
      card.className = "iw-card";
      card.innerHTML = `
        <div class="iw-head">
          <div class="iw-title">🎮 互動 ${idx + 1}｜${esc(cfg.title)}</div>
          <span class="iw-badge">${esc(cfg.tag || "互動操作")}</span>
        </div>
        <div class="iw-body"></div>
      `;
      rootEl.appendChild(card);
      const body = card.querySelector(".iw-body");
      if (cfg.type === "numberline") mountNumberline(cfg, body);
      else if (cfg.type === "slider_sim") mountSliderSim(cfg, body);
      else if (cfg.type === "punnett") mountPunnett(cfg, body);
      else if (cfg.type === "sorter") mountSorter(cfg, body);
      else if (cfg.type === "classifier") mountClassifier(cfg, body);
      else if (cfg.type === "builder") mountBuilder(cfg, body);
    });
  };
})();
