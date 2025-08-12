import React, { useMemo, useState } from "react";

/**
 * PotMate – Enterprise Futurist Flow (Stub E2E)
 * -------------------------------------------------------
 * • No external imports. Tailwind-only + inline CSS for effects.
 * • Guided flow:
 *    1) Invite (from Ben) → 2) Deposit (fake) → 3) Picks → 4) Live → 5) Results
 * • Celebration: big confetti explosion + centre banner showing payout text
 */

// ---------------- Minimal UI Primitives ---------------- //
const Card = ({ className = "", children }) => (
  <div className={`rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_10px_60px_-15px_rgba(2,6,23,0.4)] ${className}`}>{children}</div>
);
const CardContent = ({ className = "", children }) => (
  <div className={`p-4 ${className}`}>{children}</div>
);
const Button = ({ variant = "primary", className = "", disabled, onClick, children }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`inline-flex items-center justify-center gap-2 rounded-xl text-sm px-4 py-2 font-medium active:translate-y-[1px] transition outline-none ${
      disabled
        ? "opacity-50 cursor-not-allowed border border-white/10"
        : variant === "outline"
        ? "border border-white/10 bg-white/5 hover:bg-white/10"
        : variant === "ghost"
        ? "hover:bg-white/10"
        : variant === "success"
        ? "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white hover:opacity-95"
        : "bg-gradient-to-r from-sky-500 via-indigo-500 to-fuchsia-500 text-white hover:opacity-95"
    } ${className}`}
  >
    {children}
  </button>
);
const Input = ({ className = "", ...props }) => (
  <input
    {...props}
    className={`w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder-white/50 outline-none focus:ring-2 focus:ring-sky-400/60 ${className}`}
  />
);
const Textarea = ({ className = "", rows = 3, ...props }) => (
  <textarea
    rows={rows}
    {...props}
    className={`w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder-white/50 outline-none focus:ring-2 focus:ring-sky-400/60 ${className}`}
  />
);
const Badge = ({ children, tone = "default" }) => (
  <span
    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] border ${
      tone === "success"
        ? "bg-emerald-500/20 text-emerald-200 border-emerald-500/30"
        : tone === "outline"
        ? "bg-white/5 text-white/80 border-white/10"
        : tone === "warning"
        ? "bg-amber-500/20 text-amber-200 border-amber-500/30"
        : tone === "danger"
        ? "bg-rose-500/20 text-rose-200 border-rose-500/30"
        : "bg-sky-500/20 text-sky-200 border-sky-500/30"
    }`}
  >
    {children}
  </span>
);
const Separator = () => <div className="h-px w-full bg-white/10" />;

// Helpers
const initials = (name) => name.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase();
const gbp = (n) => {
  try { return new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', minimumFractionDigits: 0 }).format(n); } catch { return `£${n}`; }
};

// Neon progress bar stepper
const Stepper = ({ steps, current }) => (
  <div className="w-full">
    <div className="flex items-center justify-between text-[11px] text-white/70">
      {steps.map((s, i) => (
        <div key={s} className={`flex-1 ${i===0?"pr-2":"px-2"} ${i===steps.length-1?"pl-2":""}`}>{s}</div>
      ))}
    </div>
    <div className="relative mt-1 h-2 rounded-full bg-white/10 overflow-hidden">
      <div
        className="absolute inset-y-0 left-0 bg-gradient-to-r from-sky-400 via-indigo-400 to-fuchsia-400 shadow-[0_0_20px_2px_rgba(56,189,248,0.45)]"
        style={{ width: `${(current/(steps.length-1))*100}%` }}
      />
    </div>
  </div>
);

// Celebration FX (confetti explosion + centre banner)
const Celebration = ({ show, centreText = "Congratulations!", subText = "" }) => {
  const pieces = useMemo(() => Array.from({ length: 150 }).map((_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 0.6,
    duration: 3 + Math.random() * 2.2,
    size: 6 + Math.random() * 10,
    hue: Math.floor(Math.random() * 360),
    rot: Math.random() * 360,
  })), []);
  const burst = useMemo(() => Array.from({ length: 80 }).map((_, i) => ({
    id: i,
    angle: (i / 80) * Math.PI * 2,
    dist: 50 + Math.random() * 120,
    hue: Math.floor(Math.random() * 360),
    size: 5 + Math.random() * 10,
  })), []);
  if (!show) return null;
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
      <style>{`
        @keyframes fall{0%{transform:translateY(-10%) rotate(0)}100%{transform:translateY(110%) rotate(720deg)}}
        @keyframes drift{0%{transform:translateX(0)}50%{transform:translateX(20px)}100%{transform:translateX(0)}}
        @keyframes pop{0%{transform:scale(0);opacity:.8}60%{transform:scale(1);opacity:1}100%{transform:scale(1);opacity:0}}
        @keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
      `}</style>

      {/* Streamers */}
      {pieces.map(p => (
        <span
          key={p.id}
          style={{
            position: 'absolute', top: '-10%', left: `${p.left}%`,
            width: `${p.size}px`, height: `${p.size*2}px`,
            background: `linear-gradient(${p.rot}deg, hsl(${p.hue} 90% 60%), hsl(${(p.hue+60)%360} 90% 60%))`,
            borderRadius: '6px',
            animation: `fall ${p.duration}s linear ${p.delay}s 1, drift 3s ease-in-out ${p.delay}s infinite`,
            opacity: .95,
          }}
        />
      ))}

      {/* Radial burst */}
      <div className="absolute inset-0 grid place-items-center">
        <div className="relative">
          {burst.map(b => (
            <span
              key={b.id}
              style={{
                position:'absolute', top:0,left:0,
                width:`${b.size}px`,height:`${b.size}px`, borderRadius:'9999px',
                background:`hsl(${b.hue} 90% 60%)`,
                transform:`translate(${Math.cos(b.angle)*b.dist}px, ${Math.sin(b.angle)*b.dist}px)`,
                animation:'pop .9s ease-out 0.2s 1 forwards',
              }}
            />
          ))}
        </div>
      </div>

      {/* Centre banner */}
      <div className="absolute inset-0 grid place-items-center">
        <div className="pointer-events-auto max-w-[90%]">
          <div className="px-6 py-4 rounded-3xl text-center border border-white/20 bg-white/10 backdrop-blur-2xl shadow-[0_0_30px_rgba(99,102,241,.35)]">
            <div className="text-2xl sm:text-3xl md:text-4xl font-extrabold leading-tight">
              <span className="bg-[linear-gradient(90deg,#fff,rgba(255,255,255,.65),#fff)] bg-clip-text text-transparent bg-[length:200%_100%] animate-[shimmer_1.8s_linear_infinite]">
                {centreText}
              </span>
            </div>
            {subText ? (
              <div className="mt-1 text-white/80 text-sm sm:text-base">{subText}</div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};

// ---------------- Stub Data ---------------- //
const STUB_FIXTURES = [
  { id: "F1", home: "Arsenal", away: "Everton", kickoff: "Sat 12:30" },
  { id: "F2", home: "Chelsea", away: "Brighton", kickoff: "Sat 15:00" },
  { id: "F3", home: "Man City", away: "Newcastle", kickoff: "Sat 17:30" },
  { id: "F4", home: "Spurs", away: "West Ham", kickoff: "Sun 14:00" },
  { id: "F5", home: "Liverpool", away: "Wolves", kickoff: "Sun 16:30" },
];
const randResult = () => { const r = Math.random(); return r < 0.33 ? "H" : r < 0.66 ? "D" : "A"; };

// ---------------- Main Component ---------------- //
export default function PotMateEnterpriseMock() {
  const steps = ["Invite", "Deposit", "Picks", "Live", "Results"];
  const [step, setStep] = useState(0);

  // Pot + players
  const [potName] = useState("Weekend Picks – GW1");
  const [stake] = useState(5);
  const currentUserId = "U2";
  const hostId = "U1";

  const [players, setPlayers] = useState(() => {
    const benPicks = STUB_FIXTURES.map(f => ({ fixtureId: f.id, outcome: ["H","D","A"][Math.floor(Math.random()*3)] }));
    return [
      { id: hostId, name: "Ben", paidIn: true, picks: benPicks, locked: true },
      { id: currentUserId, name: "You", paidIn: false, picks: [], locked: false },
    ];
  });

  const you = players.find(p => p.id === currentUserId);
  const ben = players.find(p => p.id === hostId);

  // Payment + results state
  const [isPaying, setIsPaying] = useState(false);
  const [results, setResults] = useState({}); // { [fixtureId]: 'H'|'D'|'A' }
  const [isSimulating, setIsSimulating] = useState(false);
  const [winnerIds, setWinnerIds] = useState([]);
  const [showCelebration, setShowCelebration] = useState(false);
  const [celeText, setCeleText] = useState("");

  const potTotal = useMemo(() => players.filter(p => p.paidIn).length * stake, [players, stake]);
  const outcomeLabel = (o) => (o === "H" ? "Home" : o === "D" ? "Draw" : o === "A" ? "Away" : "—");
  const allYourPicksDone = useMemo(() => STUB_FIXTURES.every(f => you.picks.some(pk => pk.fixtureId === f.id)), [you]);

  const updateYourPick = (fixtureId, outcome) => {
    if (you.locked) return;
    setPlayers(prev => prev.map(p => {
      if (p.id !== currentUserId) return p;
      const others = p.picks.filter(pk => pk.fixtureId !== fixtureId);
      return { ...p, picks: [...others, { fixtureId, outcome }] };
    }));
  };

  // Actions
  const acceptInvite = () => setStep(1);

  const startDeposit = () => {
    setIsPaying(true);
    setTimeout(() => {
      setIsPaying(false);
      setPlayers(prev => prev.map(p => p.id === currentUserId ? { ...p, paidIn: true } : p));
      setStep(2);
    }, 1200);
  };

  const continueToLive = () => setStep(3);

  const simulateResults = async () => {
    setIsSimulating(true);
    const r = {};
    for (const f of STUB_FIXTURES) {
      // eslint-disable-next-line no-await-in-loop
      await new Promise(res => setTimeout(res, 500));
      r[f.id] = randResult();
      setResults({ ...r });
    }
    // settle
    const scored = players.map(p => ({ id: p.id, correct: p.picks.reduce((acc, pk) => acc + (r[pk.fixtureId] === pk.outcome ? 1 : 0), 0) }));
    const best = Math.max(...scored.map(s => s.correct));
    const winners = scored.filter(s => s.correct === best).map(s => s.id);
    setWinnerIds(winners);
    setIsSimulating(false);
    setStep(4);

    // Celebration overlay message
    if (winners.includes(currentUserId)) {
      const share = potTotal / Math.max(1, winners.length);
      setCeleText(`Congratulations! ${gbp(share)} deposited!`);
      setShowCelebration(true);
      // Auto-hide after a few seconds for demo comfort
      setTimeout(() => setShowCelebration(false), 3500);
    }
  };

  const withdraw = () => {
    alert("Withdrawal requested – this would trigger a payout via payments provider in production.");
  };

  return (
    <div className="w-full min-h-[100dvh] text-white relative" style={{
      background: "radial-gradient(1200px 600px at -10% -10%, rgba(59,130,246,.25), transparent 60%), radial-gradient(1000px 600px at 110% 0%, rgba(168,85,247,.25), transparent 60%), linear-gradient(180deg, #0b1220 0%, #0a0f1a 100%)"
    }}>
      {/* subtle grid background */}
      <div className="pointer-events-none absolute inset-0 opacity-[.06]" style={{backgroundImage:"linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)", backgroundSize:"36px 36px"}}/>

      {/* App Shell Header */}
      <div className="sticky top-0 z-10 backdrop-blur border-b border-white/10 bg-[#0b1220]/60">
        <div className="mx-auto max-w-3xl px-3 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 grid place-items-center rounded-xl bg-gradient-to-br from-sky-500 to-fuchsia-600 text-white font-bold">PM</div>
            <div>
              <div className="text-sm font-semibold leading-4">PotMate</div>
              <div className="text-[11px] text-white/60 leading-3">Enterprise demo · stub data</div>
            </div>
          </div>
          <div className="text-[11px] text-white/60">🔒 Secure • 💱 Escrowed • 📜 Audited</div>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-3 sm:px-6 py-4">
        <Stepper steps={["Invite","Deposit","Picks","Live","Results"]} current={step} />

        {/* Invite */}
        {step === 0 && (
          <div className="mt-4 space-y-3">
            <Card>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-fuchsia-600 text-white grid place-items-center text-base font-semibold">{initials("Ben")}</div>
                  <div className="flex-1">
                    <div className="text-base font-semibold">Ben invited you to join a pot</div>
                    <div className="text-sm text-white/80">{potName}</div>
                    <div className="mt-1 text-xs text-white/60">Stake <span className="font-semibold text-white">{gbp(stake)}</span> · Players {players.length} · Current pot {gbp(potTotal)}</div>
                  </div>
                </div>
                <Separator />
                <div className="space-y-2">
                  <div className="text-sm font-medium">Ben's picks (locked)</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {STUB_FIXTURES.map(f => {
                      const pick = (players[0].picks.find(pk => pk.fixtureId === f.id) || {}).outcome;
                      return (
                        <div key={f.id} className="rounded-xl border border-white/10 bg-white/5 p-3">
                          <div className="text-sm font-medium">{f.home} vs {f.away}</div>
                          <div className="text-xs text-white/60">{f.kickoff}</div>
                          <div className="mt-1 text-[11px] text-white/70">Ben picked: <span className="font-semibold text-white">{pick === 'H' ? 'Home' : pick === 'D' ? 'Draw' : 'Away'}</span></div>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-xs text-white/60">Deposit {gbp(stake)} to enter.</div>
                  <Button onClick={() => setStep(1)}>Accept & continue</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Deposit */}
        {step === 1 && (
          <div className="mt-4 space-y-3">
            <Card>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold">Deposit to join</div>
                    <div className="text-xs text-white/60">Amount due</div>
                  </div>
                  <div className="text-lg font-bold">{gbp(stake)}</div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-sm text-white/80">Cardholder name</label>
                    <Input placeholder="You" defaultValue="You"/>
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm text-white/80">Card number</label>
                    <Input placeholder="4242 4242 4242 4242" defaultValue="4242 4242 4242 4242"/>
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm text-white/80">Expiry</label>
                    <Input placeholder="12/34" defaultValue="12/34"/>
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm text-white/80">CVC</label>
                    <Input placeholder="123" defaultValue="123"/>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-xs text-white/60">Test mode • no real payment</div>
                  <Button onClick={() => { setIsPaying(true); setTimeout(() => { setIsPaying(false); setPlayers(prev => prev.map(p => p.id === currentUserId ? { ...p, paidIn: true } : p)); setStep(2); }, 1200); }} disabled={isPaying}>{isPaying ? "Processing…" : `Pay ${gbp(stake)}`}</Button>
                </div>
              </CardContent>
            </Card>
            <div className="text-xs text-white/50 text-center">Funds held in escrow until settlement.</div>
          </div>
        )}

        {/* Picks */}
        {step === 2 && (
          <div className="mt-4 space-y-3">
            <Card>
              <CardContent className="space-y-1">
                <div className="flex items-center justify-between">
                  <div className="font-semibold">Make your picks</div>
                  <Badge tone="success">Paid</Badge>
                </div>
                <div className="text-xs text-white/60">Pick W/D/L for each fixture. Ben's picks are shown for context.</div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {STUB_FIXTURES.map(f => {
                const yourPick = (players[1].picks.find(pk => pk.fixtureId === f.id) || {}).outcome;
                const benPick = (players[0].picks.find(pk => pk.fixtureId === f.id) || {}).outcome;
                return (
                  <Card key={f.id}>
                    <CardContent className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="text-sm font-medium">{f.home} vs {f.away}</div>
                        <div className="text-xs text-white/60">{f.kickoff}</div>
                      </div>
                      <div className="text-[11px] text-white/70">Ben: <span className="font-semibold text-white">{benPick === 'H' ? 'Home' : benPick === 'D' ? 'Draw' : 'Away'}</span></div>
                      <div className="mt-1 grid grid-cols-3 gap-2">
                        {[
                          { k: "H", label: "Home" },
                          { k: "D", label: "Draw" },
                          { k: "A", label: "Away" },
                        ].map(o => (
                          <Button key={o.k} variant={yourPick === o.k ? "primary" : "outline"} className="w-full" onClick={() => {
                            setPlayers(prev => prev.map(p => {
                              if (p.id !== currentUserId) return p;
                              const others = p.picks.filter(pk => pk.fixtureId !== f.id);
                              return { ...p, picks: [...others, { fixtureId: f.id, outcome: o.k }] };
                            }));
                          }}>
                            {o.label}
                          </Button>
                        ))}
                      </div>
                      <div className="text-[11px] text-white/70">You: {yourPick ? <span className="font-semibold text-white">{yourPick === 'H' ? 'Home' : yourPick === 'D' ? 'Draw' : 'Away'}</span> : "—"}</div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <Card>
              <CardContent className="flex items-center justify-between">
                <div className="text-sm text-white/80">All fixtures picked?</div>
                <div className="text-sm font-semibold">{STUB_FIXTURES.every(f => (players[1].picks || []).some(pk => pk.fixtureId === f.id)) ? "Yes" : "No"}</div>
              </CardContent>
            </Card>

            <div className="flex items-center justify-between gap-2">
              <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
              <Button onClick={() => setStep(3)} disabled={!STUB_FIXTURES.every(f => (players[1].picks || []).some(pk => pk.fixtureId === f.id))}>Continue to results</Button>
            </div>
          </div>
        )}

        {/* Live */}
        {step === 3 && (
          <div className="mt-4 space-y-3">
            <Card>
              <CardContent className="space-y-1">
                <div className="flex items-center justify-between">
                  <div className="font-semibold">Live results</div>
                  <div className="text-xs text-white/70">Pot {gbp(potTotal)} • Players {players.length}</div>
                </div>
                <div className="text-xs text-white/60">Tap "Run results" to simulate outcomes.</div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {STUB_FIXTURES.map(f => {
                const r = results[f.id];
                return (
                  <Card key={f.id}>
                    <CardContent className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="text-sm font-medium">{f.home} vs {f.away}</div>
                        <Badge tone={r ? "success" : "outline"}>{r ? `Result: ${r === 'H' ? 'Home' : r === 'D' ? 'Draw' : 'Away'}` : "Pending"}</Badge>
                      </div>
                      <Separator />
                      <div className="space-y-1">
                        {players.map(p => {
                          const pick = (p.picks.find(pk => pk.fixtureId === f.id) || {}).outcome;
                          const hit = r && pick && r === pick;
                          return (
                            <div key={p.id} className="flex items-center justify-between text-sm">
                              <div className="flex items-center gap-2">
                                <div className={`h-6 w-6 rounded-xl grid place-items-center text-[10px] text-white ${p.id===hostId?"bg-gradient-to-br from-sky-500 to-indigo-600":"bg-white/10"}`}>{initials(p.name)}</div>
                                <span className="text-white/90">{p.name}</span>
                              </div>
                              <div className={`text-xs ${hit ? "text-emerald-300" : "text-white/70"}`}>Pick: {pick === 'H' ? 'Home' : pick === 'D' ? 'Draw' : pick === 'A' ? 'Away' : '—'} {hit ? "✓" : ""}</div>
                            </div>
                          );
                        })}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <Card>
              <CardContent className="flex items-center justify-between gap-2">
                <div className="text-xs text-white/60">Simulation • no real data feed</div>
                <Button variant="outline" onClick={async () => {
                  // run simulation & settle
                  const r = {};
                  for (const f of STUB_FIXTURES) {
                    // eslint-disable-next-line no-await-in-loop
                    await new Promise(res => setTimeout(res, 500));
                    r[f.id] = randResult();
                    setResults({ ...r });
                  }
                  const scored = players.map(p => ({ id: p.id, correct: p.picks.reduce((acc, pk) => acc + (r[pk.fixtureId] === pk.outcome ? 1 : 0), 0) }));
                  const best = Math.max(...scored.map(s => s.correct));
                  const winners = scored.filter(s => s.correct === best).map(s => s.id);
                  setWinnerIds(winners);
                  setStep(4);
                  if (winners.includes(currentUserId)) {
                    const share = potTotal / Math.max(1, winners.length);
                    setCeleText(`Congratulations! ${gbp(share)} deposited!`);
                    setShowCelebration(true);
                    setTimeout(() => setShowCelebration(false), 3500);
                  }
                }} disabled={isSimulating}>{isSimulating ? "Running…" : "Run results"}</Button>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Results / Settlement */}
        {step === 4 && (
          <div className="mt-4 space-y-3 relative">
            <Celebration show={showCelebration} centreText={celeText} />
            <Card>
              <CardContent className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="font-semibold">Final standings</div>
                  <div className="text-xs text-white/70">Pot {gbp(potTotal)}</div>
                </div>
                <Separator />
                <Leaderboard players={players} results={results} />
              </CardContent>
            </Card>

            {winnerIds.includes(currentUserId) ? (
              <Card>
                <CardContent className="flex items-center justify-between">
                  <div className="text-sm">🎉 You won! Winnings available: <span className="font-semibold">{gbp(potTotal / Math.max(1, winnerIds.length))}</span></div>
                  <Button variant="success" onClick={withdraw} className="animate-pulse">Withdraw</Button>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardContent className="flex items-center justify-between">
                  <div className="text-sm">Not this time. Fancy another round?</div>
                  <Button onClick={() => window.location.reload()}>Create new pot</Button>
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ---------------- Leaderboard ---------------- //
function Leaderboard({ players, results }) {
  const scored = useMemo(() => {
    return players
      .map((p) => ({
        ...p,
        correct: p.picks.reduce((acc, pk) => acc + (results[pk.fixtureId] === pk.outcome ? 1 : 0), 0),
      }))
      .sort((a, b) => (b.correct || 0) - (a.correct || 0));
  }, [players, results]);

  return (
    <div className="space-y-2">
      {scored.map((p, idx) => (
        <div key={p.id} className={`flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-2 ${idx === 0 ? "ring-1 ring-amber-400/30" : ""}`}>
          <div className="flex items-center gap-3">
            <div className={`h-8 w-8 rounded-xl grid place-items-center text-xs text-white ${idx === 0 ? "bg-gradient-to-br from-amber-500 to-amber-600" : "bg-white/10"}`}>{initials(p.name)}</div>
            <div>
              <div className="font-medium text-white/90">{p.name}</div>
              <div className="text-[11px] text-white/60">Correct picks: <span className="font-semibold text-white">{p.correct || 0}</span></div>
            </div>
          </div>
          {idx === 0 ? (
            <div className="text-xs text-amber-300">Leader</div>
          ) : (
            <div className="text-xs text-white/50">—</div>
          )}
        </div>
      ))}
    </div>
  );
}
