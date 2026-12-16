import { useId, type ReactNode } from "react";
import {
  Box,
  ChevronLeft,
  ChevronRight,
  CircleUserRound,
  Ellipsis,
  EllipsisVertical,
  Eye,
  Globe,
  Heart,
  Menu,
  PanelLeft,
  Pin,
  Settings,
  SlidersHorizontal,
  Star,
  User,
  X,
  type LucideIcon,
} from "lucide-react";
import markImage from "@/assets/recordseek-mark.png";

// Simplified drawings of each browser's toolbar and Extensions menu for the /pin help page.
// They are drawings, not captures: neutral, light-theme renderings of where the buttons sit.
// Every drawing is 360 units wide so its text stays readable on a 375px phone, and one
// teal ring with a numbered badge (the step number) marks what to click.

const W = 360;
const FONT = "system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
const HL = "#15a589"; // site primary
const HALO = "rgba(21, 165, 137, 0.16)";
const GHOST_ICON = "#d3d8de";
const GHOST_TEXT = "#e3e6ea";
const GHOST_INK = "#aab0b7";
const URL = "familysearch.org/ark:/61903/1:1:QPMB-B2YL";

export type BrowserKind = "chrome" | "edge" | "firefox" | "opera";

type Theme = {
  name: string;
  band: string;
  bar: string;
  field: string;
  fieldStroke: string;
  fieldRx: number;
  ink: string;
  text: string;
  pressRx: number;
};
const THEMES: Record<BrowserKind, Theme> = {
  chrome: {
    name: "Chrome",
    band: "#dfe4eb",
    bar: "#ffffff",
    field: "#edf1f7",
    fieldStroke: "none",
    fieldRx: 16,
    ink: "#474747",
    text: "#3c4043",
    pressRx: 16,
  },
  edge: {
    name: "Edge",
    band: "#e8e8e8",
    bar: "#f7f7f7",
    field: "#ffffff",
    fieldStroke: "#d4d4d4",
    fieldRx: 8,
    ink: "#424242",
    text: "#1b1b1b",
    pressRx: 5,
  },
  firefox: {
    name: "Firefox",
    band: "#eaeaee",
    bar: "#f9f9fb",
    field: "#f0f0f4",
    fieldStroke: "none",
    fieldRx: 6,
    ink: "#15141a",
    text: "#15141a",
    pressRx: 5,
  },
  opera: {
    name: "Opera",
    band: "#e9ebf2",
    bar: "#f6f7fb",
    field: "#ffffff",
    fieldStroke: "#dbdee7",
    fieldRx: 16,
    ink: "#3d4250",
    text: "#2b2f3a",
    pressRx: 8,
  },
};

// Material "extension" outline: the puzzle-piece Extensions button in Chrome, Edge, Firefox and Safari's settings.
const PUZZLE =
  "M10.5 4.5c.28 0 .5.22.5.5v2h6v6h2c.28 0 .5.22.5.5s-.22.5-.5.5h-2v6h-2.12c-.68-1.75-2.39-3-4.38-3s-3.7 1.25-4.38 3H4v-2.12c1.75-.68 3-2.39 3-4.38 0-1.99-1.24-3.7-2.99-4.38L4 7h6V5c0-.28.22-.5.5-.5m0-2C9.12 2.5 8 3.62 8 5H4c-1.1 0-1.99.9-1.99 2v3.8h.29c1.49 0 2.7 1.21 2.7 2.7s-1.21 2.7-2.7 2.7H2V20c0 1.1.9 2 2 2h3.8v-.3c0-1.49 1.21-2.7 2.7-2.7s2.7 1.21 2.7 2.7v.3H17c1.1 0 2-.9 2-2v-4c1.38 0 2.5-1.12 2.5-2.5S20.38 11 19 11V7c0-1.1-.9-2-2-2h-4c0-1.38-1.12-2.5-2.5-2.5z";

type Ids = { shadow: string; mask: string | undefined; clip: string; uid: string };
type Fade = "left" | "right" | "none";

/** The <svg> shell: accessible name, shared filters, and a soft fade on the cropped edge of the window. */
function Art({
  label,
  height,
  fade = "left",
  children,
}: {
  label: string;
  height: number;
  fade?: Fade;
  children: (ids: Ids) => ReactNode;
}) {
  const uid = "pin" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const [x1, x2] = fade === "right" ? [W - 70, W] : [0, 70];
  const clipX = fade === "left" ? -20 : 0.5;
  const ids: Ids = {
    shadow: `url(#${uid}s)`,
    mask: fade === "none" ? undefined : `url(#${uid}m)`,
    clip: `url(#${uid}c)`,
    uid,
  };
  return (
    <svg
      className="pin-art"
      viewBox={`0 0 ${W} ${height}`}
      role="img"
      aria-labelledby={`${uid}t`}
      fontFamily={FONT}
    >
      <title id={`${uid}t`}>{label}</title>
      <defs>
        <filter id={`${uid}s`} x="-15%" y="-15%" width="130%" height="140%">
          <feDropShadow dx="0" dy="3" stdDeviation="5" floodColor="#1d2b26" floodOpacity="0.22" />
        </filter>
        <linearGradient id={`${uid}g`} gradientUnits="userSpaceOnUse" x1={x1} y1="0" x2={x2} y2="0">
          <stop offset="0" stopColor={fade === "right" ? "#fff" : "#000"} />
          <stop offset="1" stopColor={fade === "right" ? "#000" : "#fff"} />
        </linearGradient>
        <mask id={`${uid}m`} maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={height}>
          <rect width={W} height={height} fill={`url(#${uid}g)`} />
        </mask>
        <clipPath id={`${uid}c`}>
          <rect x={clipX} y="0.5" width={W + 19} height={height - 1} rx="10" />
        </clipPath>
      </defs>
      {children(ids)}
    </svg>
  );
}

function Window({
  ids,
  height,
  fade = "left",
  children,
}: {
  ids: Ids;
  height: number;
  fade?: Fade;
  children: ReactNode;
}) {
  const x = fade === "left" ? -20 : 0.5;
  return (
    <g mask={ids.mask}>
      <g clipPath={ids.clip}>
        <rect x="-20" y="0" width={W + 40} height={height} fill="#fcfcfd" />
        <rect x="24" y="84" width="150" height="10" rx="5" fill="#eceef1" />
        <rect x="24" y="104" width="230" height="7" rx="3.5" fill="#f1f3f5" />
        <rect x="24" y="118" width="190" height="7" rx="3.5" fill="#f1f3f5" />
        {children}
      </g>
      <rect x={x} y="0.5" width={W + 19} height={height - 1} rx="10" fill="none" stroke="#c9cfd6" />
    </g>
  );
}

function Icon({
  as: Glyph,
  cx,
  cy,
  size = 20,
  color,
  sw = 1.8,
}: {
  as: LucideIcon;
  cx: number;
  cy: number;
  size?: number;
  color: string;
  sw?: number;
}) {
  return <Glyph x={cx - size / 2} y={cy - size / 2} size={size} color={color} strokeWidth={sw} />;
}

function Puzzle({
  cx,
  cy,
  size = 22,
  color,
}: {
  cx: number;
  cy: number;
  size?: number;
  color: string;
}) {
  return (
    <svg
      x={cx - size / 2}
      y={cy - size / 2}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d={PUZZLE} fill={color} />
    </svg>
  );
}

// Edge's Favorites button: a star with list lines.
function Favorites({ cx, cy, color }: { cx: number; cy: number; color: string }) {
  return (
    <svg
      x={cx - 11}
      y={cy - 11}
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m9 3.5 1.9 3.9 4.3.6-3.1 3 .7 4.3L9 13.3l-3.8 2 .7-4.3-3.1-3 4.3-.6Z" />
      <path d="M14 16.5h7M12 20h9M17.5 13h3.5" />
    </svg>
  );
}

/** The real RecordSeek mark: the extension's own toolbar icon. */
function Mark({ cx, cy, size = 20 }: { cx: number; cy: number; size?: number }) {
  return <image href={markImage} x={cx - size / 2} y={cy - size / 2} width={size} height={size} />;
}

function Badge({ cx, cy, n }: { cx: number; cy: number; n: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r="11.5" fill={HL} stroke="#fff" strokeWidth="2.5" />
      <text x={cx} y={cy + 4.7} textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#fff">
        {n}
      </text>
    </g>
  );
}

/** The step highlight: a teal ring around the control, with the step number on its top-left. */
function Ring({ cx, cy, n, r = 18 }: { cx: number; cy: number; n: number; r?: number }) {
  const k = r * 0.78;
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={HALO} stroke={HL} strokeWidth="3" />
      <Badge cx={cx - k} cy={cy - k} n={n} />
    </g>
  );
}

function RingRect({ x, y, w, h, n }: { x: number; y: number; w: number; h: number; n: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="6" fill={HALO} stroke={HL} strokeWidth="3" />
      <Badge cx={x} cy={y} n={n} />
    </g>
  );
}

function Tip({ cx, y, text }: { cx: number; y: number; text: string }) {
  const w = text.length * 6.7 + 18;
  return (
    <g>
      <rect x={cx - w / 2} y={y} width={w} height="24" rx="4" fill="#fff" stroke="#c4cad1" />
      <text x={cx} y={y + 16.5} textAnchor="middle" fontSize="12" fill="#202124">
        {text}
      </text>
    </g>
  );
}

/** Where things sit on the right end of the toolbar. A pinned icon goes just left of the Extensions button. */
function layout(kind: BrowserKind, pinned: boolean) {
  const ext = kind === "chrome" || kind === "edge" ? 270 : 304;
  const rs = pinned ? ext - 32 : null;
  return { ext, rs, barEnd: (rs ?? ext) - 24 };
}

function Toolbar({
  kind,
  ids,
  pinned = false,
  pressed = false,
}: {
  kind: BrowserKind;
  ids: Ids;
  pinned?: boolean;
  pressed?: boolean;
}) {
  const t = THEMES[kind];
  const { ext, rs, barEnd } = layout(kind, pinned);
  const clip = `${ids.uid}u`;
  return (
    <>
      <rect x="-20" y="0" width={W + 40} height="14" fill={t.band} />
      <rect x="-20" y="14" width={W + 40} height="48" fill={t.bar} />
      <line x1="-20" x2={W + 20} y1="62.5" y2="62.5" stroke="#d9dde2" />
      <rect
        x="-24"
        y="22"
        width={barEnd + 24}
        height="32"
        rx={t.fieldRx}
        fill={t.field}
        stroke={t.fieldStroke}
      />
      <clipPath id={clip}>
        <rect x="0" y="22" width={barEnd - 44} height="32" />
      </clipPath>
      <linearGradient
        id={`${clip}f`}
        gradientUnits="userSpaceOnUse"
        x1={barEnd - 72}
        y1="0"
        x2={barEnd - 44}
        y2="0"
      >
        <stop offset="0" stopColor={t.field} stopOpacity="0" />
        <stop offset="1" stopColor={t.field} />
      </linearGradient>
      <text x="14" y="43" fontSize="13.5" fill={t.text} clipPath={`url(#${clip})`}>
        {URL}
      </text>
      {/* Long addresses fade out at the end, as they do in the browsers themselves. */}
      <rect x={barEnd - 72} y="23" width="28" height="30" fill={`url(#${clip}f)`} />
      <Icon
        as={kind === "opera" ? Heart : Star}
        cx={barEnd - 20}
        cy={38}
        size={17}
        color={t.ink}
        sw={1.7}
      />
      {pressed && (
        <rect
          x={ext - 16}
          y="22"
          width="32"
          height="32"
          rx={t.pressRx}
          fill="rgba(0, 0, 0, 0.09)"
        />
      )}
      {kind === "opera" ? (
        <Icon as={Box} cx={ext} cy={38} color={t.ink} />
      ) : (
        <Puzzle cx={ext} cy={38} color={t.ink} />
      )}
      {kind === "chrome" && (
        <>
          <Icon as={CircleUserRound} cx={304} cy={38} size={22} color={t.ink} sw={1.6} />
          <Icon as={EllipsisVertical} cx={336} cy={38} color={t.ink} />
        </>
      )}
      {kind === "edge" && (
        <>
          <Favorites cx={304} cy={38} color={t.ink} />
          <Icon as={Ellipsis} cx={336} cy={38} color={t.ink} />
        </>
      )}
      {kind === "firefox" && <Icon as={Menu} cx={336} cy={38} color={t.ink} />}
      {kind === "opera" && <Icon as={SlidersHorizontal} cx={336} cy={38} color={t.ink} />}
      {rs !== null && <Mark cx={rs} cy={38} />}
    </>
  );
}

const NAMES: Record<BrowserKind, string> = {
  chrome: "Chrome",
  edge: "Edge",
  firefox: "Firefox",
  opera: "Opera",
};
const BUTTON: Record<BrowserKind, string> = {
  chrome: "a puzzle piece",
  edge: "a puzzle piece",
  firefox: "a puzzle piece",
  opera: "a cube",
};

/** Step: click the Extensions button (target "extensions"), or the result once pinned (target "pinned"). */
export function ToolbarArt({
  kind,
  n,
  target,
}: {
  kind: BrowserKind;
  n: number;
  target: "extensions" | "pinned";
}) {
  const pinned = target === "pinned";
  const { ext, rs } = layout(kind, pinned);
  const label = pinned
    ? `Drawing of the ${NAMES[kind]} toolbar after pinning: the RecordSeek icon now sits next to the Extensions button. It is circled and marked ${n}.`
    : `Drawing of the right end of the ${NAMES[kind]} address bar and toolbar. The Extensions button, ${BUTTON[kind]}, is circled and marked ${n}.`;
  return (
    <Art label={label} height={100}>
      {(ids) => (
        <>
          <Window ids={ids} height={100}>
            <Toolbar kind={kind} ids={ids} pinned={pinned} />
          </Window>
          {pinned && rs !== null && <Tip cx={rs} y={68} text="RecordSeek" />}
          <Ring cx={pinned && rs !== null ? rs : ext} cy={38} n={n} />
        </>
      )}
    </Art>
  );
}

type Control = "pin" | "eye" | "gear";
// Chrome and Edge rows end with a ⋮ / ⋯ "more" button; Firefox and Opera rows end with the control itself.
const MENU: Record<BrowserKind, { x1: number; control: Control; centered: boolean }> = {
  chrome: { x1: 66, control: "pin", centered: false },
  edge: { x1: 66, control: "eye", centered: false },
  firefox: { x1: 40, control: "gear", centered: true },
  opera: { x1: 66, control: "pin", centered: false },
};
const X2 = 352;
const ROW_Y = [120, 156, 192] as const;
const menuControlX = (kind: BrowserKind) =>
  kind === "firefox" || kind === "opera" ? X2 - 26 : X2 - 56;

function ControlIcon({
  control,
  cx,
  cy,
  color,
}: {
  control: Control;
  cx: number;
  cy: number;
  color: string;
}) {
  if (control === "pin") return <Icon as={Pin} cx={cx} cy={cy} size={19} color={color} sw={1.7} />;
  if (control === "eye") return <Icon as={Eye} cx={cx} cy={cy} size={20} color={color} sw={1.7} />;
  return <Icon as={Settings} cx={cx} cy={cy} size={20} color={color} sw={1.7} />;
}

/** The open Extensions menu, with RecordSeek in the middle row between two greyed-out extensions. */
function ExtensionsMenu({
  kind,
  ids,
  gearPressed = false,
}: {
  kind: BrowserKind;
  ids: Ids;
  gearPressed?: boolean;
}) {
  const t = THEMES[kind];
  const m = MENU[kind];
  const control = m.control;
  const cx = menuControlX(kind);
  const more = kind === "chrome" ? EllipsisVertical : kind === "edge" ? Ellipsis : null;
  const left = m.x1 + 16;
  return (
    <g>
      <rect
        x={m.x1}
        y="60"
        width={X2 - m.x1}
        height="194"
        rx="10"
        fill="#fff"
        stroke="#d6dade"
        filter={ids.shadow}
      />
      {m.centered ? (
        <>
          <text
            x={(m.x1 + X2) / 2}
            y="89"
            textAnchor="middle"
            fontSize="15"
            fontWeight="650"
            fill="#1f1f1f"
          >
            Extensions
          </text>
          <line x1={m.x1 + 8} x2={X2 - 8} y1="102.5" y2="102.5" stroke="#e2e4e8" />
        </>
      ) : (
        <text x={left} y="89" fontSize="15" fontWeight="650" fill="#1f1f1f">
          Extensions
        </text>
      )}
      {kind === "chrome" && <Icon as={X} cx={X2 - 24} cy={84} size={16} color="#5f6368" />}
      {ROW_Y.map((y, i) =>
        i === 1 ? (
          <g key={y}>
            <rect
              x={m.x1 + 6}
              y={y - 17}
              width={X2 - m.x1 - 12}
              height="34"
              rx="6"
              fill="#f1f8f6"
            />
            <Mark cx={left + 10} cy={y} size={22} />
            <text x={left + 32} y={y + 5} fontSize="14.5" fontWeight="500" fill="#1f1f1f">
              RecordSeek
            </text>
            {gearPressed && (
              <rect x={cx - 15} y={y - 15} width="30" height="30" rx="5" fill="#e3e3e8" />
            )}
            <ControlIcon control={control} cx={cx} cy={y} color={t.ink} />
            {more && <Icon as={more} cx={X2 - 24} cy={y} size={18} color={t.ink} />}
          </g>
        ) : (
          <g key={y}>
            <rect x={left} y={y - 10} width="20" height="20" rx="5" fill={GHOST_ICON} />
            <rect
              x={left + 32}
              y={y - 4.5}
              width={i === 0 ? 112 : 88}
              height="9"
              rx="4.5"
              fill={GHOST_TEXT}
            />
            <ControlIcon control={control} cx={cx} cy={y} color={GHOST_INK} />
            {more && <Icon as={more} cx={X2 - 24} cy={y} size={18} color={GHOST_INK} />}
          </g>
        ),
      )}
      <line x1={m.x1 + 8} x2={X2 - 8} y1="214.5" y2="214.5" stroke="#e2e4e8" />
      {kind === "chrome" || kind === "edge" ? (
        <>
          <Icon as={Settings} cx={left + 9} cy={234} size={17} color="#5f6368" sw={1.7} />
          <text x={left + 28} y="239" fontSize="13.5" fill="#1f1f1f">
            Manage extensions
          </text>
        </>
      ) : (
        <text x={left} y="239" fontSize="13.5" fill="#1f1f1f">
          Manage extensions
        </text>
      )}
    </g>
  );
}

/** Step: in the open Extensions menu, click RecordSeek's pin (Chrome, Opera), eye (Edge) or gear (Firefox). */
export function MenuArt({ kind, n }: { kind: BrowserKind; n: number }) {
  const cx = menuControlX(kind);
  const what =
    kind === "edge"
      ? "the eye button, labelled “Show in toolbar”,"
      : kind === "firefox"
        ? "the gear button"
        : "the pin button";
  const label = `Drawing of the open ${NAMES[kind]} Extensions menu. On the RecordSeek row, ${what} is circled and marked ${n}.`;
  return (
    <Art label={label} height={266}>
      {(ids) => (
        <>
          <Window ids={ids} height={266}>
            <Toolbar kind={kind} ids={ids} pressed />
          </Window>
          <ExtensionsMenu kind={kind} ids={ids} />
          <Ring cx={cx} cy={ROW_Y[1]} n={n} />
          {kind === "edge" && <Tip cx={cx} y={182} text="Show in toolbar" />}
        </>
      )}
    </Art>
  );
}

/** Firefox step: the gear's menu is open; "Pin to Toolbar" is the first choice. */
export function FirefoxPinMenuArt({ n }: { n: number }) {
  const items = ["Pin to Toolbar", "Manage Extension", "Remove Extension", "Report Extension"];
  const label = `Drawing of the Firefox Extensions panel with the menu for RecordSeek open. The first choice, “Pin to Toolbar”, is circled and marked ${n}.`;
  return (
    <Art label={label} height={292}>
      {(ids) => (
        <>
          <Window ids={ids} height={292}>
            <Toolbar kind="firefox" ids={ids} pressed />
          </Window>
          <ExtensionsMenu kind="firefox" ids={ids} gearPressed />
          <rect
            x="166"
            y="172"
            width="184"
            height="114"
            rx="8"
            fill="#fff"
            stroke="#cfd3d8"
            filter={ids.shadow}
          />
          {items.map((item, i) => (
            <text key={item} x="188" y={194 + i * 26} fontSize="13.5" fill="#15141a">
              {item}
            </text>
          ))}
          <RingRect x={173} y={178} w={170} h={24} n={n} />
        </>
      )}
    </Art>
  );
}

/** Safari step: Safari menu > Settings… */
export function SafariMenuArt({ n }: { n: number }) {
  const menus: [string, number][] = [
    ["File", 84],
    ["Edit", 122],
    ["View", 160],
    ["History", 201],
    ["Bookmarks", 262],
    ["Window", 342],
  ];
  const items: [string, number, string?][] = [
    ["About Safari", 53],
    ["Safari Extensions…", 77],
    ["Settings…", 109, "⌘,"],
    ["Privacy Report", 133],
    ["Clear History…", 165],
    ["Hide Safari", 197, "⌘H"],
  ];
  const label = `Drawing of the Mac menu bar with the Safari menu open. “Settings…” is circled and marked ${n}.`;
  return (
    <Art label={label} height={218} fade="right">
      {(ids) => (
        <>
          <g mask={ids.mask}>
            <g clipPath={ids.clip}>
              <rect x="0" y="0" width={W + 20} height="218" fill="#eef1f4" />
              <rect x="0" y="0" width={W + 20} height="26" fill="#f4f4f5" />
              <line x1="0" x2={W + 20} y1="26.5" y2="26.5" stroke="#d6d8db" />
              <rect x="8" y="3" width="60" height="20" rx="5" fill="#d9dadd" />
              <text x="16" y="18" fontSize="13.5" fontWeight="700" fill="#1d1d1f">
                Safari
              </text>
              {menus.map(([m, x]) => (
                <text key={m} x={x} y="18" fontSize="13.5" fill="#1d1d1f">
                  {m}
                </text>
              ))}
            </g>
            <rect
              x="0.5"
              y="0.5"
              width={W + 19}
              height="217"
              rx="10"
              fill="none"
              stroke="#c9cfd6"
            />
          </g>
          <rect
            x="8"
            y="30"
            width="232"
            height="182"
            rx="8"
            fill="#f7f7f7"
            stroke="#cdd0d4"
            filter={ids.shadow}
          />
          {items.map(([item, y, key]) => (
            <g key={item}>
              <text x="30" y={y} fontSize="13.5" fill="#1d1d1f">
                {item}
              </text>
              {key && (
                <text x="226" y={y} textAnchor="end" fontSize="13" fill="#6e6e73">
                  {key}
                </text>
              )}
            </g>
          ))}
          {[89, 145, 177].map((y) => (
            <line key={y} x1="20" x2="228" y1={y + 0.5} y2={y + 0.5} stroke="#dcdde0" />
          ))}
          <RingRect x={15} y={94} w={218} h={22} n={n} />
        </>
      )}
    </Art>
  );
}

/** Safari step: Settings > Extensions, with the RecordSeek box ticked. */
export function SafariSettingsArt({ n }: { n: number }) {
  const tabs: [string, number, LucideIcon | null][] = [
    ["Websites", 64, Globe],
    ["Profiles", 136, User],
    ["Extensions", 210, null],
    ["Advanced", 286, Settings],
  ];
  const label = `Drawing of Safari Settings with the Extensions tab open. The box next to RecordSeek is ticked, circled and marked ${n}.`;
  return (
    <Art label={label} height={238} fade="none">
      {() => (
        <>
          <rect
            x="0.5"
            y="0.5"
            width={W - 1}
            height="237"
            rx="10"
            fill="#f3f3f4"
            stroke="#c9cfd6"
          />
          {[
            ["#ff5f57", 18],
            ["#febc2e", 38],
            ["#28c840", 58],
          ].map(([fill, cx]) => (
            <circle key={cx} cx={cx} cy="16" r="6" fill={fill as string} />
          ))}
          <text x={W / 2} y="21" textAnchor="middle" fontSize="13" fontWeight="650" fill="#3a3a3c">
            Extensions
          </text>
          <rect x="176" y="29" width="68" height="52" rx="7" fill="#e0e0e3" />
          {tabs.map(([name, cx, Glyph]) => (
            <g key={name}>
              {Glyph ? (
                <Icon as={Glyph} cx={cx} cy={48} size={21} color="#5a5a5f" sw={1.6} />
              ) : (
                <Puzzle cx={cx} cy={48} size={24} color="#0a7aff" />
              )}
              <text
                x={cx}
                y="74"
                textAnchor="middle"
                fontSize="11.5"
                fill={Glyph ? "#3a3a3c" : "#0a64d6"}
                fontWeight={Glyph ? 400 : 600}
              >
                {name}
              </text>
            </g>
          ))}
          <line x1="0" x2={W} y1="86.5" y2="86.5" stroke="#d6d8db" />
          <rect x="12" y="98" width="160" height="128" rx="6" fill="#fff" stroke="#d4d6da" />
          <rect x="16" y="102" width="152" height="30" rx="5" fill="#e6e7ea" />
          <rect x="24" y="109" width="16" height="16" rx="4" fill="#0a7aff" />
          <path
            d="m27.5 117 3 3 6-6.5"
            fill="none"
            stroke="#fff"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <Mark cx={58} cy={117} />
          <text x="74" y="121.5" fontSize="13" fill="#1d1d1f">
            RecordSeek
          </text>
          {[149, 181].map((y) => (
            <g key={y}>
              <rect
                x="24.5"
                y={y - 7.5}
                width="15"
                height="15"
                rx="4"
                fill="#fff"
                stroke="#b9bcc2"
              />
              <rect x="48" y={y - 10} width="20" height="20" rx="5" fill={GHOST_ICON} />
              <rect
                x="74"
                y={y - 4}
                width={y === 149 ? 74 : 58}
                height="8"
                rx="4"
                fill={GHOST_TEXT}
              />
            </g>
          ))}
          <text x="188" y="116" fontSize="14" fontWeight="650" fill="#1d1d1f">
            RecordSeek
          </text>
          <rect x="188" y="128" width="150" height="7" rx="3.5" fill="#e1e3e6" />
          <rect x="188" y="142" width="120" height="7" rx="3.5" fill="#e1e3e6" />
          <rect x="188" y="156" width="138" height="7" rx="3.5" fill="#e1e3e6" />
          <rect x="188" y="178" width="104" height="24" rx="6" fill="#fff" stroke="#cfd2d6" />
          <rect x="202" y="187" width="76" height="6" rx="3" fill="#e1e3e6" />
          <Ring cx={32} cy={117} n={n} r={17} />
        </>
      )}
    </Art>
  );
}

/** Safari step: the RecordSeek button in the toolbar, next to the address bar. */
export function SafariToolbarArt({ n }: { n: number }) {
  const label = `Drawing of the Safari toolbar: the RecordSeek button sits next to the address bar. It is circled and marked ${n}.`;
  return (
    <Art label={label} height={100} fade="right">
      {(ids) => (
        <>
          <Window ids={ids} height={100} fade="right">
            <rect x="0" y="0" width={W + 20} height="56" fill="#f4f4f5" />
            <line x1="0" x2={W + 20} y1="56.5" y2="56.5" stroke="#d9dde2" />
            {[
              ["#ff5f57", 18],
              ["#febc2e", 38],
              ["#28c840", 58],
            ].map(([fill, cx]) => (
              <circle key={cx} cx={cx} cy="28" r="6" fill={fill as string} />
            ))}
            <Icon as={PanelLeft} cx={94} cy={28} size={19} color="#5a5a5f" sw={1.6} />
            <Icon as={ChevronLeft} cx={128} cy={28} size={22} color="#5a5a5f" />
            <Icon as={ChevronRight} cx={152} cy={28} size={22} color="#b3b5ba" />
            <Mark cx={190} cy={28} />
            <rect x="212" y="13" width="200" height="30" rx="8" fill="#e5e5e8" />
            <text x="240" y="33" fontSize="13" fill="#333336">
              familysearch.org
            </text>
          </Window>
          <Tip cx={190} y={64} text="RecordSeek" />
          <Ring cx={190} cy={28} n={n} />
        </>
      )}
    </Art>
  );
}
