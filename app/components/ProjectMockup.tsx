import { MockupKind } from "../data/portfolio";

const MONO = "var(--font-jetbrains-mono), ui-monospace, monospace";
const SANS = "var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif";

export function ProjectMockup({ kind }: { kind: MockupKind }) {
  return (
    <div
      aria-hidden="true"
      className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg)]"
    >
      <div className="h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.03]">
        {kind === "revrex" ? (
          <svg viewBox="0 0 400 250" className="h-full w-full">
            <rect width="400" height="250" fill="var(--bg)" />
            <rect
              x="14"
              y="14"
              width="372"
              height="222"
              rx="12"
              fill="var(--surface-1)"
              stroke="var(--border-strong)"
            />
            {/* Sidebar */}
            <rect
              x="14"
              y="14"
              width="86"
              height="222"
              rx="12"
              fill="var(--surface-2)"
            />
            <rect x="86" y="14" width="14" height="222" fill="var(--surface-2)" />
            <circle cx="30" cy="34" r="5" fill="var(--accent)" />
            <text
              x="40"
              y="37.5"
              fill="var(--text)"
              fontFamily={MONO}
              fontSize="8.5"
              fontWeight="600"
            >
              REVREX
            </text>
            <rect
              x="22"
              y="54"
              width="70"
              height="20"
              rx="6"
              fill="var(--accent-surface)"
            />
            <text
              x="30"
              y="67"
              fill="var(--accent)"
              fontFamily={SANS}
              fontSize="7"
              fontWeight="600"
            >
              General Ledger
            </text>
            {["Reports", "Reconciliation", "Entities", "Audit Log"].map(
              (label, i) => (
                <text
                  key={label}
                  x="30"
                  y={92 + i * 19}
                  fill="var(--text-muted)"
                  fontFamily={SANS}
                  fontSize="7"
                >
                  {label}
                </text>
              ),
            )}
            {/* Header */}
            <text
              x="114"
              y="34"
              fill="var(--text)"
              fontFamily={SANS}
              fontSize="10"
              fontWeight="600"
            >
              General Ledger
            </text>
            <rect
              x="324"
              y="23"
              width="46"
              height="16"
              rx="8"
              fill="var(--surface-2)"
              stroke="var(--border)"
            />
            <text
              x="347"
              y="33.5"
              textAnchor="middle"
              fill="var(--text-muted)"
              fontFamily={MONO}
              fontSize="6"
            >
              FY 2026
            </text>
            {/* KPI Cards */}
            <rect
              x="114"
              y="46"
              width="124"
              height="46"
              rx="8"
              fill="var(--surface-2)"
              stroke="var(--border)"
            />
            <text
              x="124"
              y="61"
              fill="var(--text-subtle)"
              fontFamily={MONO}
              fontSize="5.5"
            >
              LEDGER BALANCE
            </text>
            <text
              x="124"
              y="79"
              fill="var(--text)"
              fontFamily={SANS}
              fontSize="13"
              fontWeight="700"
            >
              $1.24M
            </text>
            <text
              x="196"
              y="79"
              fill="var(--accent-2)"
              fontFamily={MONO}
              fontSize="6.5"
              fontWeight="600"
            >
              +12.4%
            </text>
            <rect
              x="250"
              y="46"
              width="122"
              height="46"
              rx="8"
              fill="var(--surface-2)"
              stroke="var(--border)"
            />
            <text
              x="260"
              y="61"
              fill="var(--text-subtle)"
              fontFamily={MONO}
              fontSize="5.5"
            >
              PENDING APPROVALS
            </text>
            <text
              x="260"
              y="79"
              fill="var(--text)"
              fontFamily={SANS}
              fontSize="13"
              fontWeight="700"
            >
              18
            </text>
            <text
              x="336"
              y="79"
              fill="var(--accent)"
              fontFamily={MONO}
              fontSize="6.5"
              fontWeight="600"
            >
              4 urgent
            </text>
            {/* Chart */}
            <rect
              x="114"
              y="102"
              width="258"
              height="120"
              rx="8"
              fill="var(--surface-2)"
              stroke="var(--border)"
            />
            <text
              x="124"
              y="117"
              fill="var(--text-muted)"
              fontFamily={SANS}
              fontSize="7"
              fontWeight="600"
            >
              Cash Flow Trend
            </text>
            <circle cx="330" cy="114" r="2.5" fill="var(--accent)" />
            <text
              x="336"
              y="116.5"
              fill="var(--text-subtle)"
              fontFamily={MONO}
              fontSize="5.5"
            >
              Actual
            </text>
            {[136, 158, 180, 202].map((y) => (
              <line
                key={y}
                x1="124"
                y1={y}
                x2="362"
                y2={y}
                stroke="var(--border)"
                strokeDasharray="3 4"
              />
            ))}
            <path
              d="M126 196 L166 174 L206 182 L246 152 L286 160 L326 132 L360 140"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M126 204 L166 192 L206 196 L246 180 L286 184 L326 166 L360 170"
              fill="none"
              stroke="var(--accent-2)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.8"
            />
            <circle cx="326" cy="132" r="3" fill="var(--accent)" />
          </svg>
        ) : null}

        {kind === "kiddebudde" ? (
          <svg viewBox="0 0 400 250" className="h-full w-full">
            <rect width="400" height="250" fill="var(--bg)" />
            {/* Partner Web Portal */}
            <rect
              x="18"
              y="20"
              width="226"
              height="210"
              rx="12"
              fill="var(--surface-1)"
              stroke="var(--border-strong)"
            />
            <circle cx="36" cy="40" r="5" fill="var(--accent)" />
            <text
              x="46"
              y="43"
              fill="var(--text)"
              fontFamily={SANS}
              fontSize="9"
              fontWeight="600"
            >
              KiddeBudde Partner
            </text>
            <text
              x="36"
              y="66"
              fill="var(--text-subtle)"
              fontFamily={MONO}
              fontSize="5.5"
            >
              TODAY&apos;S BOOKINGS
            </text>
            {[
              { name: "Anna Nagar · 9:30 AM", status: "Confirmed", color: "var(--accent)" },
              { name: "Adyar · 11:00 AM", status: "Paid", color: "var(--accent-2)" },
              { name: "Velachery · 2:15 PM", status: "Pending", color: "var(--text-subtle)" },
            ].map((row, i) => (
              <g key={row.name}>
                <rect
                  x="30"
                  y={76 + i * 48}
                  width="202"
                  height="40"
                  rx="8"
                  fill="var(--surface-2)"
                  stroke="var(--border)"
                />
                <rect
                  x="40"
                  y={88 + i * 48}
                  width="18"
                  height="18"
                  rx="6"
                  fill="var(--accent-surface)"
                />
                <text
                  x="66"
                  y={95 + i * 48}
                  fill="var(--text)"
                  fontFamily={SANS}
                  fontSize="7"
                  fontWeight="600"
                >
                  {row.name}
                </text>
                <text
                  x="66"
                  y={106 + i * 48}
                  fill="var(--text-muted)"
                  fontFamily={SANS}
                  fontSize="5.5"
                >
                  Home service booking
                </text>
                <rect
                  x="164"
                  y={88 + i * 48}
                  width="58"
                  height="16"
                  rx="8"
                  fill="var(--surface-1)"
                  stroke={row.color}
                />
                <text
                  x="193"
                  y={99 + i * 48}
                  textAnchor="middle"
                  fill={row.color}
                  fontFamily={MONO}
                  fontSize="5.5"
                  fontWeight="600"
                >
                  {row.status}
                </text>
              </g>
            ))}
            {/* Mobile Consumer App */}
            <rect
              x="268"
              y="14"
              width="112"
              height="222"
              rx="18"
              fill="var(--surface-1)"
              stroke="var(--accent)"
              strokeWidth="1.5"
            />
            <rect
              x="310"
              y="22"
              width="28"
              height="4"
              rx="2"
              fill="var(--text-subtle)"
            />
            <text
              x="282"
              y="46"
              fill="var(--text)"
              fontFamily={SANS}
              fontSize="8.5"
              fontWeight="600"
            >
              KiddeBudde
            </text>
            <rect
              x="280"
              y="56"
              width="88"
              height="58"
              rx="10"
              fill="var(--accent-surface)"
              stroke="var(--accent)"
              strokeOpacity="0.35"
            />
            <text
              x="290"
              y="74"
              fill="var(--accent)"
              fontFamily={MONO}
              fontSize="5.5"
              fontWeight="600"
            >
              BOOKING CONFIRMED
            </text>
            <text
              x="290"
              y="89"
              fill="var(--text)"
              fontFamily={SANS}
              fontSize="9"
              fontWeight="600"
            >
              Today, 9:30 AM
            </text>
            <text
              x="290"
              y="101"
              fill="var(--text-muted)"
              fontFamily={SANS}
              fontSize="5.5"
            >
              Verified partner assigned
            </text>
            <rect
              x="280"
              y="124"
              width="88"
              height="44"
              rx="10"
              fill="var(--surface-2)"
              stroke="var(--border)"
            />
            <text
              x="290"
              y="140"
              fill="var(--text-subtle)"
              fontFamily={MONO}
              fontSize="5.5"
            >
              RAZORPAY
            </text>
            <text
              x="290"
              y="156"
              fill="var(--text)"
              fontFamily={SANS}
              fontSize="11"
              fontWeight="700"
            >
              ₹1,499
            </text>
            <rect
              x="338"
              y="136"
              width="24"
              height="12"
              rx="6"
              fill="var(--accent-2-surface)"
            />
            <text
              x="350"
              y="144.5"
              textAnchor="middle"
              fill="var(--accent-2)"
              fontFamily={MONO}
              fontSize="5"
              fontWeight="600"
            >
              PAID
            </text>
            <rect
              x="280"
              y="182"
              width="88"
              height="28"
              rx="8"
              fill="var(--accent-2)"
            />
            <text
              x="324"
              y="199"
              textAnchor="middle"
              fill="#070A12"
              fontFamily={SANS}
              fontSize="7"
              fontWeight="700"
            >
              Track Booking
            </text>
          </svg>
        ) : null}

        {kind === "vitaraka" ? (
          <svg viewBox="0 0 400 250" className="h-full w-full">
            <rect width="400" height="250" fill="var(--bg)" />
            {/* Left Phone: Live Field Route */}
            <rect
              x="40"
              y="14"
              width="142"
              height="222"
              rx="18"
              fill="var(--surface-1)"
              stroke="var(--border-strong)"
            />
            <rect
              x="98"
              y="22"
              width="26"
              height="4"
              rx="2"
              fill="var(--text-subtle)"
            />
            <text
              x="54"
              y="46"
              fill="var(--text)"
              fontFamily={SANS}
              fontSize="9"
              fontWeight="600"
            >
              Vitaraka Field
            </text>
            <rect
              x="52"
              y="56"
              width="118"
              height="104"
              rx="10"
              fill="var(--surface-2)"
              stroke="var(--border)"
            />
            {[76, 96, 116, 136].map((y) => (
              <line
                key={y}
                x1="58"
                y1={y}
                x2="164"
                y2={y}
                stroke="var(--border)"
              />
            ))}
            {[78, 100, 122, 144].map((x) => (
              <line
                key={x}
                x1={x}
                y1="62"
                x2={x}
                y2="154"
                stroke="var(--border)"
              />
            ))}
            <path
              d="M68 142 C88 120, 100 92, 156 72"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="3"
              strokeDasharray="5 4"
              strokeLinecap="round"
            />
            <circle cx="68" cy="142" r="5" fill="var(--accent-2)" />
            <circle cx="156" cy="72" r="6" fill="var(--accent)" />
            <rect
              x="52"
              y="168"
              width="118"
              height="54"
              rx="10"
              fill="var(--surface-2)"
              stroke="var(--border)"
            />
            <text
              x="62"
              y="184"
              fill="var(--text)"
              fontFamily={SANS}
              fontSize="7.5"
              fontWeight="600"
            >
              Live Route · ETA 12 min
            </text>
            <text
              x="62"
              y="197"
              fill="var(--text-muted)"
              fontFamily={SANS}
              fontSize="5.5"
            >
              3 deliveries · 2 cylinders each
            </text>
            <rect
              x="62"
              y="205"
              width="64"
              height="9"
              rx="4.5"
              fill="var(--accent-surface)"
            />
            <text
              x="94"
              y="211.5"
              textAnchor="middle"
              fill="var(--accent)"
              fontFamily={MONO}
              fontSize="5"
              fontWeight="600"
            >
              TRACKING LIVE
            </text>
            {/* Right Phone: Automated Invoice */}
            <rect
              x="218"
              y="14"
              width="142"
              height="222"
              rx="18"
              fill="var(--surface-1)"
              stroke="var(--accent-2)"
              strokeWidth="1.5"
            />
            <rect
              x="276"
              y="22"
              width="26"
              height="4"
              rx="2"
              fill="var(--text-subtle)"
            />
            <text
              x="232"
              y="46"
              fill="var(--text)"
              fontFamily={SANS}
              fontSize="9"
              fontWeight="600"
            >
              Invoice #INV-2041
            </text>
            <rect
              x="230"
              y="56"
              width="118"
              height="20"
              rx="6"
              fill="var(--accent-2-surface)"
            />
            <text
              x="240"
              y="69"
              fill="var(--accent-2)"
              fontFamily={MONO}
              fontSize="6"
              fontWeight="600"
            >
              AUTO-GENERATED ON DELIVERY
            </text>
            {[
              ["LPG Refill × 4", "₹ 4,800"],
              ["Delivery Charge", "₹ 280"],
              ["GST (5%)", "₹ 254"],
            ].map(([label, amount], i) => (
              <g key={label}>
                <text
                  x="232"
                  y={96 + i * 22}
                  fill="var(--text-muted)"
                  fontFamily={SANS}
                  fontSize="6.5"
                >
                  {label}
                </text>
                <text
                  x="348"
                  y={96 + i * 22}
                  textAnchor="end"
                  fill="var(--text)"
                  fontFamily={MONO}
                  fontSize="6.5"
                >
                  {amount}
                </text>
              </g>
            ))}
            <line
              x1="230"
              y1="152"
              x2="348"
              y2="152"
              stroke="var(--border-strong)"
            />
            <text
              x="232"
              y="170"
              fill="var(--text-muted)"
              fontFamily={SANS}
              fontSize="7"
            >
              Total
            </text>
            <text
              x="348"
              y="172"
              textAnchor="end"
              fill="var(--text)"
              fontFamily={SANS}
              fontSize="13"
              fontWeight="700"
            >
              ₹ 5,334
            </text>
            <rect
              x="230"
              y="188"
              width="118"
              height="26"
              rx="8"
              fill="var(--accent)"
            />
            <text
              x="289"
              y="204.5"
              textAnchor="middle"
              fill="#070A12"
              fontFamily={SANS}
              fontSize="7"
              fontWeight="700"
            >
              Share Invoice
            </text>
          </svg>
        ) : null}

        {kind === "adsum" ? (
          <svg viewBox="0 0 400 250" className="h-full w-full">
            <rect width="400" height="250" fill="var(--bg)" />
            <rect
              x="16"
              y="16"
              width="368"
              height="218"
              rx="12"
              fill="var(--surface-1)"
              stroke="var(--border-strong)"
            />
            <circle cx="36" cy="38" r="5" fill="var(--accent)" />
            <text
              x="46"
              y="41"
              fill="var(--text)"
              fontFamily={SANS}
              fontSize="9.5"
              fontWeight="600"
            >
              Adsum Dispatch
            </text>
            <rect
              x="320"
              y="27"
              width="50"
              height="18"
              rx="9"
              fill="var(--accent-2-surface)"
            />
            <circle cx="331" cy="36" r="2.5" fill="var(--accent-2)" />
            <text
              x="337"
              y="38.5"
              fill="var(--accent-2)"
              fontFamily={MONO}
              fontSize="5.5"
              fontWeight="600"
            >
              SYNCED
            </text>
            {[
              { title: "New", count: "3", accent: "var(--accent)" },
              { title: "In Progress", count: "2", accent: "var(--accent-2)" },
              { title: "Completed", count: "5", accent: "var(--text-subtle)" },
            ].map((col, c) => (
              <g key={col.title}>
                <rect
                  x={30 + c * 116}
                  y="58"
                  width="106"
                  height="162"
                  rx="9"
                  fill="var(--surface-2)"
                  stroke="var(--border)"
                />
                <text
                  x={40 + c * 116}
                  y="76"
                  fill="var(--text)"
                  fontFamily={SANS}
                  fontSize="7.5"
                  fontWeight="600"
                >
                  {col.title}
                </text>
                <rect
                  x={104 + c * 116}
                  y="65"
                  width="22"
                  height="14"
                  rx="7"
                  fill="var(--surface-1)"
                />
                <text
                  x={115 + c * 116}
                  y="75"
                  textAnchor="middle"
                  fill={col.accent}
                  fontFamily={MONO}
                  fontSize="6"
                  fontWeight="600"
                >
                  {col.count}
                </text>
                {[0, 1, 2].map((row) => {
                  const y = 88 + row * 42;
                  const dim = c === 2 && row === 2;
                  return (
                    <g key={row} opacity={dim ? 0.35 : 1}>
                      <rect
                        x={40 + c * 116}
                        y={y}
                        width="86"
                        height="34"
                        rx="6"
                        fill="var(--surface-1)"
                        stroke={c === 1 && row === 0 ? "var(--accent-2)" : "var(--border)"}
                      />
                      <rect
                        x={47 + c * 116}
                        y={y + 7}
                        width="42"
                        height="5"
                        rx="2.5"
                        fill="var(--text)"
                        opacity="0.75"
                      />
                      <rect
                        x={47 + c * 116}
                        y={y + 17}
                        width="60"
                        height="4"
                        rx="2"
                        fill="var(--text-subtle)"
                        opacity="0.7"
                      />
                      <circle
                        cx={112 + c * 116}
                        cy={y + 12}
                        r="5"
                        fill={c === 0 ? "var(--accent-surface)" : "var(--accent-2-surface)"}
                      />
                      <circle
                        cx={112 + c * 116}
                        cy={y + 12}
                        r="2"
                        fill={c === 0 ? "var(--accent)" : "var(--accent-2)"}
                      />
                    </g>
                  );
                })}
              </g>
            ))}
          </svg>
        ) : null}

        {kind === "cricket" ? (
          <svg viewBox="0 0 400 250" className="h-full w-full">
            <rect width="400" height="250" fill="var(--bg)" />
            <rect
              x="16"
              y="16"
              width="368"
              height="218"
              rx="12"
              fill="var(--surface-1)"
              stroke="var(--border-strong)"
            />
            <circle cx="36" cy="37" r="5" fill="var(--accent-2)" />
            <text
              x="46"
              y="40"
              fill="var(--text)"
              fontFamily={SANS}
              fontSize="9.5"
              fontWeight="600"
            >
              22 Yards · Live Scoring
            </text>
            <rect
              x="326"
              y="26"
              width="44"
              height="18"
              rx="9"
              fill="var(--accent-2-surface)"
            />
            <text
              x="348"
              y="37.5"
              textAnchor="middle"
              fill="var(--accent-2)"
              fontFamily={MONO}
              fontSize="5.5"
              fontWeight="600"
            >
              LIVE
            </text>
            {/* Live Scoreboard */}
            <rect
              x="30"
              y="54"
              width="340"
              height="76"
              rx="10"
              fill="var(--surface-2)"
              stroke="var(--border)"
            />
            <text
              x="44"
              y="74"
              fill="var(--text-muted)"
              fontFamily={SANS}
              fontSize="7"
            >
              Chennai Stars · 1st Innings
            </text>
            <text
              x="44"
              y="106"
              fill="var(--text)"
              fontFamily={SANS}
              fontSize="26"
              fontWeight="700"
            >
              128/3
            </text>
            <text
              x="150"
              y="106"
              fill="var(--text-muted)"
              fontFamily={MONO}
              fontSize="8"
            >
              (16.4 ov)
            </text>
            <text
              x="356"
              y="80"
              textAnchor="end"
              fill="var(--text-subtle)"
              fontFamily={MONO}
              fontSize="5.5"
            >
              CRR
            </text>
            <text
              x="356"
              y="98"
              textAnchor="end"
              fill="var(--accent)"
              fontFamily={SANS}
              fontSize="13"
              fontWeight="700"
            >
              7.68
            </text>
            <text
              x="356"
              y="116"
              textAnchor="end"
              fill="var(--text-muted)"
              fontFamily={MONO}
              fontSize="5.5"
            >
              TARGET 164
            </text>
            {/* Ball-by-Ball Row */}
            <text
              x="30"
              y="150"
              fill="var(--text-subtle)"
              fontFamily={MONO}
              fontSize="5.5"
            >
              THIS OVER
            </text>
            {[
              { label: "1", color: "var(--text-muted)" },
              { label: "4", color: "var(--accent)" },
              { label: "0", color: "var(--text-muted)" },
              { label: "W", color: "var(--accent-2)" },
              { label: "2", color: "var(--text-muted)" },
              { label: "6", color: "var(--accent)" },
            ].map((ball, i) => (
              <g key={i}>
                <circle
                  cx={44 + i * 34}
                  cy="172"
                  r="12"
                  fill={
                    ball.label === "W"
                      ? "var(--accent-2-surface)"
                      : ball.label === "4" || ball.label === "6"
                        ? "var(--accent-surface)"
                        : "var(--surface-2)"
                  }
                  stroke={
                    ball.label === "W"
                      ? "var(--accent-2)"
                      : ball.label === "4" || ball.label === "6"
                        ? "var(--accent)"
                        : "var(--border)"
                  }
                />
                <text
                  x={44 + i * 34}
                  y="175"
                  textAnchor="middle"
                  fill={ball.color}
                  fontFamily={MONO}
                  fontSize="8"
                  fontWeight="600"
                >
                  {ball.label}
                </text>
              </g>
            ))}
            {/* Tournament Table Rows */}
            {[
              ["1", "Chennai Stars", "12", "18"],
              ["2", "Coimbatore Kings", "12", "16"],
            ].map(([rank, team, played, pts], i) => (
              <g key={team}>
                <rect
                  x="30"
                  y={196 + i * 18}
                  width="340"
                  height="14"
                  rx="4"
                  fill="var(--surface-2)"
                />
                <text
                  x="40"
                  y={206 + i * 18}
                  fill="var(--text-subtle)"
                  fontFamily={MONO}
                  fontSize="6"
                >
                  {rank}
                </text>
                <text
                  x="58"
                  y={206 + i * 18}
                  fill="var(--text)"
                  fontFamily={SANS}
                  fontSize="6.5"
                  fontWeight="600"
                >
                  {team}
                </text>
                <text
                  x="320"
                  y={206 + i * 18}
                  textAnchor="end"
                  fill="var(--text-muted)"
                  fontFamily={MONO}
                  fontSize="6"
                >
                  P {played}
                </text>
                <text
                  x="358"
                  y={206 + i * 18}
                  textAnchor="end"
                  fill="var(--accent)"
                  fontFamily={MONO}
                  fontSize="6"
                  fontWeight="600"
                >
                  {pts} pts
                </text>
              </g>
            ))}
          </svg>
        ) : null}
      </div>
    </div>
  );
}
