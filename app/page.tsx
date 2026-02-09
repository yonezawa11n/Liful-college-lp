"use client";

import { useState, useRef, useEffect } from "react";
import { TodayCount, LiveCount, TotalCount } from "./VisitStats";

export default function Page() {
  const [worriesInView, setWorriesInView] = useState(false);
  const worriesRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ob = new IntersectionObserver(
      ([e]) => setWorriesInView(e.isIntersecting),
      { threshold: 0.2 }
    );
    if (worriesRef.current) ob.observe(worriesRef.current);
    return () => ob.disconnect();
  }, []);
  const worries = [
    "支援が属人化していて、引き継ぐと崩れる",
    "「危険回避」「外出支援」で現場が不安定になる",
    "行動の背景理解が曖昧で、対応が場当たりになる",
    "チームで統一した支援手順を作りたい",
  ];

  const reasons = [
    { t: "現場研修に主軸", d: "強度行動障害・同行援護など、現場に直結する研修を中心に運営。" },
    { t: "受講しやすいエリア", d: "大和市（大和駅／高座渋谷駅）・町田市金森など、学ぶ人に寄り添った教室運営。" },
    { t: "対面／オンラインを選べる", d: "（リ）対面、（オ）オンライン（Zoom）、（両）対面・オンラインの表記で案内。" },
  ];

  const courses = [
    {
      title: "強度行動障害 従事者養成研修（基礎・実践）",
      priceOptions: [
        { label: "基礎のみ", price: "19,000円（税別）", note: "【内訳】15,800円＋テキスト代3,200円" },
        { label: "実践のみ", price: "16,000円（税別）", note: "※基礎のテキストを使用" },
        { label: "基礎＋実践", price: "34,000円（税別）", note: null },
      ],
      learn: [
        "基礎・実践を学ぶことで自閉症への理解が深まります",
        "現場の「リアル」が伝わる内容になっています",
        "放課後デイサービスなどの配置加算の対象にも（市区町村で差あり）",
      ],
      recommended: true,
    },
    {
      title: "行動援護従事者養成研修（基礎＋実践）",
      price: "オンライン（Zoom）等",
      priceNote: "※形式は募集要項にてご案内",
      target: "行動援護に関わる方／危険回避や外出支援の基礎を固めたい方",
      learn: ["外出・移動場面の支援", "リスクの見立て、手順化"],
      recommended: false,
    },
    {
      title: "外出支援 事例講座（実地）",
      price: "各回￥4,000",
      priceNote: "1日単位で申込可・テキスト代含む",
      target: null,
      learn: ["座学＋実習。車/電車など複数シチュエーションでの外出支援を扱う"],
      recommended: false,
    },
  ];

  const flowSteps = [
    "問い合わせ（LINEで希望コース選択）",
    "日程・形式の案内（対面/オンライン）",
    "申込み・受講",
    "修了証発行（要件達成者）",
  ];

  const testimonials = [
    { name: "Aさん", role: "施設職員", text: "演習で使ったテンプレをそのまま現場に持ち帰れました。支援手順の見直しに役立っています。", src: "/photos/testimonials/testimonial-01.png" },
    { name: "Bさん", role: "支援員", text: "大和市で開催していたので通いやすかったです。事例ベースで学べたので理解が深まりました。", src: "/photos/testimonials/testimonial-02.png" },
    { name: "Cさん", role: "管理者", text: "チームで受講し、同じフォーマットで話せるようになりました。ケース検討の進め方が参考になりました。", src: "/photos/testimonials/testimonial-03.png" },
  ];

  const faqs = [
    { q: "大和市在住ではないですが受講できますか？", a: "可能です。会場・オンライン含めて案内します（教室エリアは大和市等）。" },
    { q: "オンラインはありますか？", a: "（オ）オンライン／Zoom表記の講座があります。" },
    { q: "料金はいくらですか？", a: "コースにより異なります。強度行動障害従事者養成研修は基礎のみ19,000円、実践のみ16,000円、基礎＋実践34,000円（税別）など。外出支援事例講座は各回4,000円です。" },
  ];

  return (
    <main className="min-h-screen bg-white text-[#2d3748]">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-beige-200">
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="font-bold tracking-tight text-[#2d3748] text-xl">LEFUL College<span className="text-sm font-normal text-[#718096]">（リフルカレッジ）</span></div>
            <span className="text-sm text-[#718096] hidden sm:inline">本日 <TodayCount /> 人が閲覧</span>
          </div>
          <div className="flex gap-3">
            <a href="#contact" className="btn-outline text-sm py-2 px-4">LINEで問い合わせ</a>
            <a href="#courses" className="btn-primary text-sm py-2 px-4">コースを見る</a>
          </div>
        </div>
      </header>

      {/* 1) Hero - スタート画面（おしゃれ仕様） */}
      <section className="relative min-h-[85vh] md:min-h-[90vh] flex flex-col justify-end overflow-hidden bg-beige-100">
        {/* 背景画像（ややソフトな印象） */}
        <div className="absolute inset-0">
          <img src="/photos/hero.png" alt="" className="absolute inset-0 w-full h-full object-cover scale-105 saturate-[0.95]" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
          <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-black/25" aria-hidden />
        </div>
        {/* グラデーションオーバーレイ（下から白へ） */}
        <div className="absolute inset-0 hero-gradient-overlay" aria-hidden />
        {/* コンテンツ */}
        <div className="relative z-10 mx-auto max-w-6xl w-full px-4 pb-16 md:pb-24 pt-32 md:pt-40">
          <div className="grid md:grid-cols-2 gap-10 items-end">
            {/* テキストエリア（後ろだけ透けるガラス調） */}
            <div className="backdrop-blur-md bg-white/25 rounded-2xl p-6 md:p-8 border border-white/40 shadow-lg">
              <p className="inline-block px-4 py-1.5 rounded-full bg-accent/90 text-white text-sm font-bold mb-4">🎉 受講生50人突破！</p>
              <p className="text-sm md:text-base text-[#4a5568] tracking-wide mb-3">現場の「困った」を、チームで再現できる支援へ。</p>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-[#2d3748] leading-tight">
                大和市で学ぶ｜<span className="hero-text-gradient">強度行動障害・行動援護</span>の研修
              </h1>
              <p className="mt-6 text-[15px] md:text-base text-[#4a5568] leading-[1.85]">
                理解→アセスメント→環境調整→支援手順の型に落とし込み、現場で使えるテンプレ付き。対面・オンライン（Zoom）にも対応。
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a href="#contact" className="hero-cta-bar inline-flex items-center gap-2 rounded-full px-8 py-4 text-white font-semibold text-base">
                  LINEで直近の日程を問い合わせる
                </a>
                <a href="#courses" className="inline-flex items-center gap-2 rounded-full px-8 py-4 border-2 border-[#2d3748] text-[#2d3748] font-semibold text-base hover:bg-white/90 transition-all">
                  コースを見る
                </a>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-6 text-sm text-[#718096]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  今 <LiveCount /> 人が閲覧中
                </span>
                <span>本日 <TodayCount /> 人が閲覧</span>
              </div>
              <p className="mt-4 text-xs text-[#718096]">※開催形式・日程・修了要件は募集要項にてご案内します。</p>
            </div>
            {/* 写真3枚並び */}
            <div className="flex gap-3 md:gap-4 justify-end">
              {["/photos/practice.png", "/photos/groupwork.png", "/photos/instructor.png"].map((src, i) => (
                <div key={src} className="flex-1 max-w-[140px] md:max-w-[180px] rounded-2xl overflow-hidden shadow-lg border-2 border-white/50 aspect-[3/4]">
                  <img src={src} alt="" className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 信頼指標（ブランド＋実績） */}
      <section className="relative py-16 md:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-beige-50 via-white to-beige-50" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-4 text-center">
          <p className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight hero-text-gradient">
            LEFUL College
          </p>
          <p className="mt-2 text-lg text-[#718096]">（リフルカレッジ）</p>
          <div className="mt-12 flex flex-wrap justify-center gap-8 md:gap-12">
            <div className="flex items-center gap-3">
              <span className="text-2xl text-accent" aria-hidden>✦</span>
              <div className="text-left">
                <p className="text-xl md:text-2xl font-bold text-[#2d3748]">受講満足度 97.3%</p>
                <p className="text-sm text-[#718096]">※研修アンケートより</p>
              </div>
              <span className="text-2xl text-accent" aria-hidden>✦</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl text-accent" aria-hidden>✦</span>
              <div className="text-left">
                <p className="text-xl md:text-2xl font-bold text-[#2d3748]">修了証 所定要件達成者へ発行</p>
                <p className="text-sm text-[#718096]">※要件は募集要項に準拠</p>
              </div>
              <span className="text-2xl text-accent" aria-hidden>✦</span>
            </div>
          </div>
        </div>
      </section>

      {/* 受講のイメージ */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#2d3748] text-center">受講のイメージ</h2>
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "座学の様子", sub: "講義・スライド", src: "/photos/lecture.png" },
              { label: "演習・実践", sub: "手順書作成など", src: "/photos/practice.png" },
              { label: "グループワーク", sub: "ケース検討", src: "/photos/groupwork.png" },
              { label: "講師の指導", sub: "個別アドバイス", src: "/photos/instructor.png" },
            ].map((img) => (
              <div key={img.label} className="rounded-[24px] overflow-hidden card-soft bg-beige-100 aspect-square relative">
                <img src={img.src} alt={img.label} className="absolute inset-0 w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
                <div className="absolute inset-0 flex flex-col justify-end p-4 z-10">
                  <div className="bg-white/95 rounded-xl px-3 py-2">
                    <p className="text-xs font-semibold text-[#2d3748]">{img.label}</p>
                    <p className="text-[10px] text-[#718096]">{img.sub}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 rounded-[24px] border border-beige-200 bg-beige-50 p-6 md:p-8">
            <h3 className="text-lg font-semibold text-[#2d3748] text-center">1日の流れ（例：対面の場合）</h3>
            <div className="mt-6 flex flex-wrap justify-center items-center gap-3 md:gap-6">
              {[
                { time: "9:00", label: "受付" },
                { time: "9:30", label: "座学" },
                { time: "12:00", label: "休憩" },
                { time: "13:00", label: "演習" },
                { time: "16:00", label: "終了" },
              ].map((step, i) => (
                <div key={step.time} className="flex items-center gap-2">
                  {i > 0 && <span className="text-beige-200 hidden md:inline -ml-2">→</span>}
                  <span className="rounded-full bg-accent/20 px-3 py-1 text-sm font-semibold text-[#2d3748]">{step.time}</span>
                  <span className="text-sm text-[#4a5568]">{step.label}</span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-[#718096] text-center">※日程・時間はコースにより異なります。詳細は募集要項をご確認ください。</p>
          </div>
        </div>
      </section>

      {/* 2) こんなお悩み */}
      <section ref={worriesRef} className="relative bg-beige-50 py-16 md:py-20 overflow-hidden">
        {/* 切り抜き写真（横からスライドイン） */}
        <div
          className={`absolute right-0 top-1/2 -translate-y-1/2 w-40 sm:w-52 md:w-64 lg:w-72 transition-all duration-700 ease-out pointer-events-none ${
            worriesInView ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
          }`}
        >
          <div className="aspect-[3/4] rounded-l-[80px] overflow-hidden shadow-[8px_0_24px_rgba(0,0,0,0.12)] border-l-4 border-white/80">
            <img
              src="/photos/cutout/worries.png"
              alt=""
              className="w-full h-full object-cover object-left"
              onError={(e) => {
                const img = e.target as HTMLImageElement;
                if (img.src.includes("worries.png")) {
                  img.src = "/photos/instructor.png";
                  img.onerror = null;
                } else {
                  img.style.display = "none";
                }
              }}
            />
          </div>
        </div>
        <div className="mx-auto max-w-6xl px-4 relative z-10 sm:pr-52 md:pr-64 lg:pr-72">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#2d3748] text-center">こんなお悩みありませんか？</h2>
          <div className="mt-10 grid md:grid-cols-2 gap-4 max-w-2xl mx-auto">
            {worries.map((w) => (
              <div key={w} className="card p-6">
                <p className="text-[#4a5568] leading-[1.85]">{w}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3) 選ばれる理由 -REASON- */}
      <section id="reasons" className="bg-beige-50 py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <p className="section-tag text-center">- REASON -</p>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#2d3748] text-center">LEFUL College（リフルカレッジ）が選ばれる理由</h2>
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {reasons.map((r, i) => (
              <div key={r.t} className="card p-8">
                <div className="rounded-[24px] bg-beige-100 w-12 h-12 flex items-center justify-center mb-4 text-accent font-bold">{i + 1}</div>
                <h3 className="text-lg font-semibold text-[#2d3748]">{r.t}</h3>
                <p className="mt-4 text-[#4a5568] leading-[1.85]">{r.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4) コース -PRICE- */}
      <section id="courses" className="bg-beige-50 py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <p className="section-tag text-center">- PRICE -</p>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#2d3748] text-center">目標に合わせて選べる受講コース</h2>
          <div className="mt-12 grid lg:grid-cols-3 gap-6">
            {courses.map((c) => (
              <div key={c.title} className={`card p-8 min-h-[380px] ${c.recommended ? "card-recommended" : ""}`}>
                {c.recommended && <span className="ribbon">RECOMMEND</span>}
                <h3 className="text-lg font-semibold text-[#2d3748] mt-2">{c.title}</h3>
                {"priceOptions" in c ? (
                  <div className="mt-6 space-y-2">
                    {c.priceOptions?.map((opt) => (
                      <div key={opt.label}>
                        <p className="text-sm font-semibold text-[#2d3748]">◇{opt.label}　{opt.price}</p>
                        {opt.note && <p className="text-xs text-[#718096] pl-4">{opt.note}</p>}
                      </div>
                    ))}
                  </div>
                ) : (
                  <>
                    <p className="mt-6 text-2xl font-bold text-[#2d3748]">{c.price}<span className="text-base font-normal">{(c as { priceSub?: string }).priceSub ?? ""}</span></p>
                    <p className="mt-1 text-sm text-[#718096]">{c.priceNote}</p>
                    {c.target && (
                      <>
                        <p className="mt-6 text-sm font-medium text-[#2d3748]">対象</p>
                        <p className="mt-1 text-[#4a5568] leading-relaxed text-sm">{c.target}</p>
                      </>
                    )}
                  </>
                )}
                <p className="mt-6 text-sm font-medium text-[#2d3748]">{"priceOptions" in c ? "講座の内容" : (c.target ? "学べること" : "内容")}</p>
                <ul className="mt-2 text-[#4a5568] text-sm space-y-1 leading-relaxed">
                  {c.learn.map((l) => (
                    <li key={l}>・{l}</li>
                  ))}
                </ul>
                <div className="mt-auto pt-8">
                  <a href="#contact" className="btn-primary inline-flex w-full justify-center">LINEで問い合わせる</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5) 受講の流れ -FLOW- */}
      <section id="flow" className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <p className="section-tag text-center">- FLOW -</p>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#2d3748] text-center">受講の流れ</h2>
          <div className="mt-12 grid md:grid-cols-4 gap-4">
            {flowSteps.map((s, i) => (
              <div key={s} className="card p-6">
                <span className="text-sm font-semibold text-accent">STEP {i + 1}</span>
                <p className="mt-3 font-semibold text-[#2d3748]">{s}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-[#718096] text-center">※修了要件は募集要項に準拠</p>
        </div>
      </section>

      {/* 6) 受講生の感想 */}
      <section className="bg-beige-50 py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#2d3748] text-center">LEFUL Collegeを選んで良かった！<br className="sm:hidden" />受講生の感想</h2>
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="card p-8">
                <div className="rounded-full overflow-hidden bg-beige-200 w-16 h-16 flex items-center justify-center mx-auto mb-4 text-[#718096] relative">
                  <span className="text-2xl flex-shrink-0">👤</span>
                  <img src={t.src} alt={t.name} className="absolute inset-0 w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
                </div>
                <p className="text-[#4a5568] leading-[1.85] text-center">&quot;{t.text}&quot;</p>
                <p className="mt-4 text-center font-semibold text-[#2d3748]">{t.name}</p>
                <p className="text-sm text-[#718096] text-center">{t.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7) FAQ */}
      <section id="faq" className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#2d3748] text-center">よくある質問</h2>
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {faqs.map((f) => (
              <div key={f.q} className="card p-8">
                <h3 className="font-bold text-[#2d3748]">Q. {f.q}</h3>
                <p className="mt-4 text-[#4a5568] leading-[1.85]">A. {f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8) LINEで問い合わせ */}
      <section id="contact" className="bg-beige-50 py-16 md:py-24">
        <div className="mx-auto max-w-2xl px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#2d3748]">見学・日程相談だけでもOK</h2>
          <p className="mt-6 text-[17px] text-[#4a5568] leading-[1.85]">
            「どの研修が自分に合うか」から一緒に整理します。<br />
            LINEで気軽にご相談ください。
          </p>
          <a href="https://line.me/R/ti/p/@YOUR_LINE_ID" target="_blank" rel="noopener noreferrer" className="mt-10 inline-flex items-center justify-center gap-3 w-full max-w-md mx-auto rounded-[24px] px-10 py-4 text-lg font-semibold text-white bg-[#06C755] hover:bg-[#05b34a] transition-colors">
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor"><path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.647 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314"/></svg>
            LINEで問い合わせ
          </a>
          <p className="mt-6 text-sm text-[#718096]">※LINE公式アカウントのURLに差し替えてください（@YOUR_LINE_ID）</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-beige-200 bg-beige-50">
        <div className="mx-auto max-w-6xl px-4 py-12 text-[#718096]">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="font-semibold text-[#2d3748]">LEFUL College（リフルカレッジ）</div>
              <div className="mt-2">© {new Date().getFullYear()} LEFUL College</div>
            </div>
            <div className="text-sm">
              累計 <TotalCount /> 人閲覧
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
