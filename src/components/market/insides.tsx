import { Box, Cast, SHADE, Two, Word, paint } from "./ink";

/* What you see through the open shop front. Every drawing is 600 x 380, floor at 338. */

function Room({ wall, dado, line, floor }: { wall: string; dado: string; line: string; floor: [string, string] }) {
  return (
    <>
      <path fill={wall} d="M0 0h600v205H0z" />
      <path fill={dado} d="M0 205h600v133H0z" />
      <path fill={line} d="M0 199h600v7H0z" />
      <path fill={floor[0]} d="M0 338h600v42H0z" />
      <path fill={floor[1]} d="M0 338h600v6H0z" />
      <path fill={SHADE} d="M0 0h600v26H0z" />
    </>
  );
}

function Fan({ x }: { x: number }) {
  return (
    <g>
      <path fill="#5c4b3c" d={`M${x - 2} 0h4v30h-4z`} />
      <path fill="#7a6552" d={`M${x - 74} 33l60-5v9l-58 3zM${x + 74} 33l-60-5v9l58 3z`} />
      <path fill="#5c4b3c" d={`M${x - 15} 26h30l-6 16h-18z`} />
    </g>
  );
}

function Tube({ x, w = 120 }: { x: number; w?: number }) {
  return (
    <g>
      <path fill="#f6faf6" d={`M${x} 34h${w}v7h-${w}z`} />
      <path fill="#a9b8b6" d={`M${x - 8} 30h9v14h-9zM${x + w - 1} 30h9v14h-9z`} />
    </g>
  );
}

function Pot({ x, y, w, h, id }: { x: number; y: number; w: number; h: number; id: string }) {
  return (
    <g>
      <Two id={id} c="steel" cut={x + w * 0.62} d={`M${x} ${y}h${w}l-4 ${h * 0.72}q-2 ${h * 0.28}-${w * 0.2} ${h * 0.28}h-${w * 0.6 - 8}q-${w * 0.18} 0-${w * 0.2} -${h * 0.28}z`} />
      <path fill="#e4ebec" d={`M${x - 4} ${y - 4}h${w + 8}v6h-${w + 8}z`} />
    </g>
  );
}

function Glass({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path fill="#e9f0ef" d={`M${x} ${y}h15l-2 24h-11z`} />
      <path fill="#a9622f" d={`M${x + 0.6} ${y + 6}h13.8l-1.6 18h-10.6z`} />
      <path fill="#8a4a1e" d={`M${x + 9.5} ${y + 6}h4.9l-1.6 18h-4z`} />
    </g>
  );
}

function Stool({ x }: { x: number }) {
  return (
    <g>
      <path fill={SHADE} d={`M${x + 2} 358h62l8 8h-64z`} />
      <path fill={paint.steel[1]} d={`M${x + 8} 286h6l-5 74h-6zM${x + 46} 286h6l5 74h-6zM${x + 6} 326h48v5h-48z`} />
      <path fill={paint.red[0]} d={`M${x} 274h60v13h-60z`} />
      <path fill={paint.red[1]} d={`M${x + 42} 274h18v13h-18z`} />
    </g>
  );
}

export function RestaurantInside() {
  return (
    <>
      <Room wall="#f1d9bd" dado="#bf5236" line="#93331d" floor={["#c7b299", "#a89076"]} />
      {/* shelf of pots */}
      <Cast x={34} y={112} w={250} h={10} d={16} />
      <Box x={34} y={112} w={250} h={10} c="wood" />
      <Pot id="p1" x={50} y={66} w={66} h={46} />
      <Pot id="p2" x={136} y={76} w={52} h={36} />
      <Pot id="p3" x={208} y={58} w={58} h={54} />
      <path fill="#e4ebec" d="M62 56h42l-4 6h-34z" />
      <circle cx="83" cy="53" r="4" fill={paint.steel[1]} />
      {/* menu board */}
      <Box x={332} y={42} w={212} h={146} c="wood" d={18} side={0.05} />
      <path fill="#22363b" d="M342 52h192v126H342z" />
      <Word x={438} y={77} s={22} c="#ffb31a" hindi>आज का खाना</Word>
      <path fill="#ffb31a" d="M356 86h164v2H356z" />
      <Word x={356} y={110} s={20} c="#f4f1e6" anchor="start" hindi>थाली</Word>
      <Word x={356} y={137} s={20} c="#f4f1e6" anchor="start" hindi>दाल मखनी</Word>
      <Word x={356} y={164} s={20} c="#f4f1e6" anchor="start" hindi>चाय</Word>
      <path fill="#f4f1e6" opacity=".8" d="M470 104h48v3h-48zM470 131h42v3h-42zM470 158h46v3h-46z" />
      {/* counter */}
      <Cast x={40} y={226} w={400} h={112} d={20} />
      <path fill="#f3ede0" d="M40 238h400v100H40z" />
      {Array.from({ length: 20 }, (_, i) => i).map((i) => (
        <path key={i} fill={i % 2 ? "#e2d6bf" : "#d9c9ab"} d={`M${40 + i * 20} ${i % 2 ? 258 : 238}h20v20h-20z`} />
      ))}
      <path fill={paint.brick[1]} d="M40 324h400v14H40z" />
      <Box x={32} y={226} w={416} h={13} c="steel" side={0.2} />
      {/* kettle */}
      <Two id="k1" c="steel" cut={122} d="M66 188q2-22 30-22t34 22l7 38H60z" />
      <path fill="#8d9da5" d="M137 196l26-20 4 6-24 30zM88 158h16v9H88z" />
      <path fill="none" stroke="#5c4b3c" strokeWidth="6" d="M72 178q-2-34 24-34t24 32" />
      <Glass x={182} y={202} /><Glass x={204} y={202} /><Glass x={226} y={202} />
      {/* biscuit jars */}
      <path fill="#f6efe0" d="M276 178h42v48h-42z" /><path fill="#d49a53" d="M279 188h36v38h-36z" /><path fill="#b77c38" d="M302 188h13v38h-13z" /><Box x={274} y={170} w={46} h={9} c="red" />
      <path fill="#f6efe0" d="M330 186h36v40h-36z" /><path fill="#c8321f" d="M333 200h30v26h-30z" /><path fill="#97200f" d="M352 200h11v26h-11z" /><Box x={328} y={178} w={40} h={9} c="gold" />
      <Stool x={96} /><Stool x={206} /><Stool x={316} />
      {/* steel jug on a small table */}
      <Cast x={486} y={262} w={84} h={76} d={14} />
      <Box x={480} y={258} w={96} h={9} c="wood" /><path fill={paint.wood[1]} d="M490 267h9v71h-9zM557 267h9v71h-9z" />
      <Two id="j1" c="steel" cut={536} d="M506 212h34l-3 8q9 10 6 38h-40q-3-28 6-38z" />
      <path fill="none" stroke="#8d9da5" strokeWidth="5" d="M541 222q16 2 10 24l-9 5" />
      <Fan x={300} />
    </>
  );
}

export function ClinicInside() {
  return (
    <>
      <Room wall="#e6f0ec" dado="#8fbab1" line="#00707b" floor={["#c9d3cf", "#aab8b3"]} />
      <Tube x={90} />
      {/* clock */}
      <circle cx="72" cy="96" r="25" fill={SHADE} transform="translate(5 9)" />
      <circle cx="72" cy="96" r="25" fill="#00535c" /><circle cx="72" cy="96" r="20" fill="#fff" />
      <path stroke="#0b1b2a" strokeWidth="3" fill="none" d="M72 82v14l10 6" />
      {/* timings plate */}
      <Box x={122} y={64} w={136} h={104} c="teal" d={14} side={0.08} />
      <path fill="none" stroke="#fff" strokeWidth="2" d="M130 72h112v88H130z" />
      <Word x={190} y={96} s={19} c="#fff" hindi>डॉक्टर</Word>
      <Word x={140} y={125} s={17} c="#ffd27a" anchor="start" hindi>सुबह</Word><Word x={234} y={125} s={17} c="#fff" anchor="end">10–1</Word>
      <Word x={140} y={150} s={17} c="#ffd27a" anchor="start" hindi>शाम</Word><Word x={234} y={150} s={17} c="#fff" anchor="end">5–8</Word>
      {/* frosted door */}
      <Cast x={318} y={56} w={150} h={282} d={18} />
      <path fill="#00535c" d="M310 48h166v290H310z" />
      <path fill="#00707b" d="M310 48h150v290H310z" />
      <path fill="#f3f9f7" d="M326 64h56v170h-56zM394 64h56v170h-56z" />
      <path fill="#d5e6e1" d="M326 234l56-98v98zM394 234l56-98v98z" />
      <path fill="#005f69" d="M326 250h124v72H326z" />
      <path fill={paint.gold[0]} d="M440 238h12v34h-12z" />
      {/* bench */}
      <path fill={SHADE} d="M36 344h232l10 12H46z" />
      {[40, 116, 192].map((x) => (
        <g key={x}>
          <path fill={paint.steel[0]} d={`M${x} 222h66l-3 52h-60z`} /><path fill={paint.steel[1]} d={`M${x + 48} 222h18l-3 52h-15z`} />
          <path fill="#6f8088" d={`M${x + 8} 232h36v4h-36zM${x + 9} 242h36v4h-36zM${x + 10} 252h36v4h-36z`} />
          <path fill="#9fb0b6" d={`M${x - 2} 278h70v12h-70z`} />
        </g>
      ))}
      <path fill="#5d6d75" d="M44 290h216v6H44zM60 296h8l-8 50h-9zM236 296h-8l8 50h9z" />
      {/* chappals left at the door */}
      <path fill={paint.brick[0]} d="M330 344h24q5 0 5 5v4h-32v-4q0-5 3-5zM366 346h24q5 0 5 5v4h-32v-4q0-5 3-5z" />
      <path fill="#0b1b2a" d="M336 340h12l3 7h-16zM372 342h12l3 7h-16z" />
      {/* clay water pot on a stand */}
      <path fill={paint.wood[1]} d="M512 276h66v8h-66zM518 284h7l-5 56h-7zM565 284h7l5 56h-7zM518 310h54v5h-54z" />
      <Two id="m1" c="clay" cut={556} d="M530 218h30l-3 8q21 9 21 27t-19 23h-28q-19-5-19-23t21-27z" />
      <path fill={paint.steel[0]} d="M534 200h22l-2 18h-18z" />
      {/* plant */}
      <path fill={paint.green[0]} d="M286 342q-22-50-18-92 14 30 22 52-2-50 6-82 10 40 4 84 8-26 20-44 2 40-18 82z" />
      <path fill={paint.green[1]} d="M296 220q10 40 4 84 8-26 20-44 2 40-18 82h-6z" />
      <Two id="g1" c="clay" cut={300} d="M272 318h42l-6 38h-30z" />
    </>
  );
}

function Cycle({ x, y, c }: { x: number; y: number; c: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path fill={SHADE} d="M2 46h166l12 8H12z" />
      <g fill="none" stroke="#0b1b2a" strokeWidth="5"><circle cx="34" cy="14" r="34" /><circle cx="138" cy="14" r="34" /></g>
      <g fill="none" stroke="#8d9da5" strokeWidth="1.4"><path d="M34-18v64M2 14h64M11-9l46 46M57-9L11 37M138-18v64M106 14h64M115-9l46 46M161-9l-46 46" /></g>
      <path fill="none" stroke={c} strokeWidth="6" strokeLinejoin="round" d="M34 14l28-50h54M34 14h46l36-50M62-36l18 50M110-58l28 72" />
      <path fill="none" stroke="#5d6d75" strokeWidth="5" strokeLinecap="round" d="M94-62h22l4 8M58-46h8" />
      <path fill="#0b1b2a" d="M46-54h34q4 7-6 8H52z" />
      <circle cx="80" cy="14" r="8" fill="#8d9da5" />
      <path fill="none" stroke="#5d6d75" strokeWidth="4" d="M4-30h40v14H4zM14 14L10-16" />
    </g>
  );
}

export function CoachingInside() {
  return (
    <>
      <Room wall="#efe9d8" dado="#7ba389" line="#2c5a43" floor={["#bdb7a6", "#9c9684"]} />
      <Tube x={240} />
      {/* blackboard */}
      <Box x={130} y={56} w={330} h={140} c="wood" d={18} side={0.03} />
      <path fill="#2f5d46" d="M140 66h310v114H140z" /><path fill="#274e3b" d="M140 180L340 66h110v114z" />
      <Word x={222} y={112} s={30} c="#f4f1e6">a² + b² = c²</Word>
      <path fill="none" stroke="#f4f1e6" strokeWidth="3" d="M340 158l74-70v70zM402 158v-12h12" />
      <path fill="none" stroke="#ffd27a" strokeWidth="2.4" d="M158 134h92M158 148h70" />
      <Box x={130} y={188} w={330} h={8} c="dark" /><path fill="#fff" d="M200 183h20v5h-20zM228 183h12v5h-12z" /><Box x={390} y={180} w={34} h={8} c="red" />
      {/* calendar and wall shelf */}
      <Box x={44} y={70} w={54} h={74} c="white" d={10} side={0} /><path fill={paint.red[0]} d="M44 70h54v18H44z" />
      <path fill="#8d9da5" d="M50 96h8v7h-8zM62 96h8v7h-8zM74 96h8v7h-8zM86 96h7v7h-7zM50 108h8v7h-8zM62 108h8v7h-8zM74 108h8v7h-8zM86 108h7v7h-7zM50 120h8v7h-8zM62 120h8v7h-8zM74 120h8v7h-8z" />
      <Box x={496} y={150} w={82} h={8} c="wood" d={10} />
      <Box x={504} y={106} w={14} h={44} c="red" /><Box x={520} y={112} w={12} h={38} c="teal" /><Box x={534} y={102} w={16} h={48} c="gold" /><Box x={552} y={114} w={12} h={36} c="ink" />
      {/* desks */}
      {[30, 220, 410].map((x, i) => (
        <g key={x}>
          <Cast x={x} y={240} w={160} h={98} d={14} />
          <path fill={paint.wood[1]} d={`M${x + 10} 252h10v88h-10zM${x + 140} 252h10v88h-10zM${x + 10} 300h140v7h-140z`} />
          <Box x={x} y={240} w={160} h={13} c="wood" />
          <Box x={x + 14} y={253} w={132} h={26} c="wood" side={0.3} />
          <path fill={["#c8321f", "#00707b", "#ffb31a"][i]} d={`M${x + 26} 232h44v8h-44z`} /><path fill="#fff" d={`M${x + 30} 226h40v6h-40z`} />
        </g>
      ))}
      <Two id="b1" c="red" cut={176} d="M136 262h44q10 0 10 12v40h-64v-40q0-12 10-12z" /><path fill="none" stroke="#97200f" strokeWidth="5" d="M146 262q0-14 12-14t12 14" /><path fill="#ffb31a" d="M134 288h48v5h-48z" />
      <Cycle x={250} y={318} c="#00707b" />
      <Cycle x={404} y={324} c="#c8321f" />
    </>
  );
}

export function PropertyInside() {
  const flat = (x: number, y: number) => (
    <g key={`${x}-${y}`}>
      <path fill="#0b3b44" d={`M${x} ${y}h24v20h-24z`} /><path fill="#c5dfe0" d={`M${x} ${y}h11v20h-11z`} />
      <path fill={paint.sand[1]} d={`M${x - 4} ${y + 20}h32v5h-32z`} /><path fill="#fff" d={`M${x - 4} ${y + 13}h32v2h-32z`} />
    </g>
  );
  return (
    <>
      <Room wall="#f5ead9" dado="#d3a066" line="#9a6a30" floor={["#cbbba4", "#ab9a81"]} />
      <Tube x={250} w={110} />
      {/* floor plan */}
      <Box x={36} y={46} w={206} h={146} c="white" d={18} side={0} />
      <path fill="#e8f1ef" d="M50 60h178v118H50z" />
      <path fill="#ffe3a8" d="M56 66h72v56H56z" /><path fill="#cfe5e0" d="M128 66h52v46h-52z" /><path fill="#f3d3c4" d="M180 66h42v68h-42z" /><path fill="#dbe6e2" d="M56 122h54v50H56z" />
      <path fill="none" stroke="#0b1b2a" strokeWidth="5" d="M53 63h172v112H53zM128 63v34M128 112h34M180 63v18M180 98v36h45M53 122h38M110 122v53" />
      <path fill="none" stroke="#c8321f" strokeWidth="2.5" d="M128 97a16 16 0 0116 15M91 122a19 19 0 0119-0" />
      {/* the building */}
      <Box x={284} y={56} w={118} h={136} c="white" d={14} side={0} />
      <path fill="#cfe5e8" d="M292 64h102v120H292z" /><path fill="#a9bfae" d="M292 172h102v12H292z" />
      <path fill={paint.sand[0]} d="M308 84h70v96h-70z" /><path fill={paint.sand[1]} d="M362 84h16v96h-16z" /><path fill="#fff" d="M304 78h78v7h-78z" />
      {[316, 346].flatMap((x) => [92, 120, 148].map((y) => flat(x, y)))}
      {/* keys */}
      <Box x={446} y={66} w={122} h={18} c="wood" d={12} side={0.06} />
      {[458, 484, 510, 536].map((x, i) => (
        <g key={x} fill={i % 2 ? paint.brass[1] : paint.brass[0]}>
          <path fillRule="evenodd" d={`M${x + 8} 82a9 9 0 100 18a9 9 0 000-18zm0 5a4 4 0 110 8a4 4 0 010-8z`} /><path d={`M${x + 5} 99h6v26h-6zM${x + 11} 113h6v4h-6zM${x + 11} 120h5v4h-5z`} />
          <path fill={["#c8321f", "#00707b", "#ffb31a", "#fff"][i]} d={`M${x - 2} 128h20v26h-20z`} />
        </g>
      ))}
      {/* desk */}
      <Cast x={226} y={234} w={262} h={104} d={20} />
      <Box x={234} y={246} w={246} h={92} c="dark" side={0.22} />
      <path fill={paint.wood[1]} d="M250 262h84v60h-84zM346 262h70v60h-70z" /><path fill={paint.brass[0]} d="M284 288h18v5h-18zM374 288h16v5h-16z" />
      <Box x={222} y={234} w={270} h={13} c="wood" />
      <Box x={250} y={222} w={74} h={12} c="red" /><Box x={254} y={211} w={66} h={11} c="gold" /><Box x={248} y={201} w={72} h={10} c="teal" /><path fill="none" stroke="#fff" strokeWidth="3" d="M284 201v33" />
      <Two id="t1" c="ink" cut={398} d="M356 218h52l8 16h-68z" /><path fill="#0b1b2a" d="M350 206h64v9q-10 5-14-2h-36q-4 7-14 2z" /><path fill="#dbe6e2" d="M372 221h20v9h-20z" />
      <Glass x={440} y={210} />
      {/* plastic chairs */}
      {[92, 510].map((x, i) => (
        <g key={x}>
          <path fill={SHADE} d={`M${x} 356h74l10 10h-74z`} />
          <Two id={`c${i}`} c={i ? "teal" : "red"} cut={x + 50} d={`M${x + 6} 222q30-12 60 0l4 66h-68z`} />
          <path fill={i ? "#00424a" : "#7a170a"} d={`M${x + 18} 234h8v36h-8zM${x + 32} 232h8v38h-8zM${x + 46} 234h8v36h-8z`} />
          <Two id={`d${i}`} c={i ? "teal" : "red"} cut={x + 50} d={`M${x - 2} 288h76v13h-8l4 58h-8l-8-58h-36l-8 58h-8l4-58h-8z`} />
        </g>
      ))}
    </>
  );
}

function Jar({ x, y, c, lid = "#c8321f" }: { x: number; y: number; c: string; lid?: string }) {
  return (
    <g>
      <path fill="#f4f7f3" d={`M${x} ${y + 7}h26v33h-26z`} /><path fill={c} d={`M${x + 2} ${y + 14}h22v26h-22z`} /><path fill="#0b1b2a" opacity=".16" d={`M${x + 17} ${y + 7}h9v33h-9z`} />
      <path fill={lid} d={`M${x - 1} ${y}h28v8h-28z`} />
    </g>
  );
}

function Sack({ x, c, id }: { x: number; c: string; id: string }) {
  return (
    <g>
      <path fill={SHADE} d={`M${x + 4} 360h72l10 10h-74z`} />
      <Two id={id} c="sand" cut={x + 52} d={`M${x + 4} 306h68l6 48q0 8-10 8h-60q-10 0-10-8z`} />
      <path fill={c} d={`M${x + 6} 300q32-26 64 0z`} />
      <path fill="#efd3ac" d={`M${x} 298h76v11h-76z`} /><path fill="#d8a870" d={`M${x + 54} 298h22v11h-22z`} />
    </g>
  );
}

export function ShopInside() {
  const jars = ["#ffb31a", "#c8321f", "#8a4a1e", "#3f7a5c", "#e58a2b", "#f3ede0", "#97200f", "#d9a63a"];
  return (
    <>
      <Room wall="#e7dfca" dado="#4d6a78" line="#0b1b2a" floor={["#bfb39c", "#9d917a"]} />
      {/* shelves */}
      {[84, 146, 208].map((y) => <g key={y}><Cast x={20} y={y} w={560} h={8} d={9} /><Box x={20} y={y} w={560} h={8} c="wood" side={0.1} /></g>)}
      {jars.map((c, i) => <Jar key={i} x={48 + i * 33} y={44} c={c} lid={i % 3 ? "#c8321f" : "#00707b"} />)}
      {/* boxes and tins */}
      <Box x={318} y={50} w={34} h={34} c="teal" /><Box x={354} y={42} w={30} h={42} c="gold" /><Box x={386} y={56} w={42} h={28} c="red" /><Box x={390} y={36} w={34} h={20} c="green" />
      
      {[30, 64, 98].map((x, i) => <Box key={x} x={x} y={112} w={32} h={34} c={(["red", "gold", "teal"] as const)[i]} />)}
      {[136, 172].map((x) => <g key={x}><Box x={x} y={136} w={34} h={10} c="white" /><Box x={x} y={126} w={34} h={10} c="red" /><Box x={x} y={116} w={34} h={10} c="teal" /></g>)}
      {[222, 252, 282].map((x) => <path key={x} fill={paint.clay[0]} d={`M${x} 118h24l-4 28h-16z`} />)}
      {[330, 372, 414].map((x, i) => <Box key={x} x={x} y={110 + i * 4} w={38} h={36 - i * 4} c={(["green", "clay", "ink"] as const)[i]} />)}
      {[466, 498, 530].map((x) => <g key={x}><path fill={paint.brass[0]} d={`M${x} 140h28v6h-28zM${x + 11} 118h6v22h-6zM${x + 2} 112h24l-6 9h-12z`} /><path fill={paint.brass[1]} d={`M${x + 18} 140h10v6h-10zM${x + 14} 118h3v22h-3z`} /></g>)}
      {[470, 506, 542].map((x, i) => <Box key={x} x={x} y={172} w={32} h={36} c={(["gold", "teal", "red"] as const)[i]} />)}
      {/* strips of sachets */}
      {[466, 496, 526, 556].map((x, i) => (
        <g key={x}>{[0, 1, 2, 3].map((n) => <path key={n} fill={["#c8321f", "#00707b", "#ffb31a", "#3f7a5c"][(i + n) % 4]} d={`M${x} ${2 + n * 19}h22v17h-22z`} />)}{[0, 1, 2, 3].map((n) => <path key={`w${n}`} fill="#fff" d={`M${x + 5} ${8 + n * 19}h12v4h-12z`} />)}</g>
      ))}
      {/* glass counter */}
      <Cast x={36} y={228} w={380} h={110} d={18} />
      <Box x={36} y={228} w={380} h={110} c="dark" side={0.06} />
      <path fill="#cfe0de" d="M50 244h340v62H50z" /><path fill="#bcd1ce" d="M50 306l108-62h60l-108 62z" />
      {["red", "gold", "white", "teal", "red", "green", "gold", "white"].map((c, i) => <Box key={i} x={60 + i * 41} y={284} w={32} h={22} c={c as "red"} />)}
      <path fill={paint.wood[0]} d="M50 306h340v5H50z" /><Box x={28} y={222} w={396} h={11} c="wood" />
      {/* weighing scale */}
      <Two id="s1" c="red" cut={170} d="M118 178h72l8 44h-88z" /><circle cx="154" cy="198" r="17" fill="#fff" /><path stroke="#0b1b2a" strokeWidth="2.6" d="M154 198l8-11" /><path fill="#8d9da5" d="M150 168h8v10h-8z" />
      <Two id="s2" c="steel" cut={176} d="M104 154h100q-6 15-26 15h-48q-20 0-26-15z" />
      <Jar x={262} y={182} c="#ffb31a" lid="#00707b" /><Jar x={296} y={182} c="#c8321f" lid="#ffb31a" /><Jar x={330} y={182} c="#8a4a1e" />
      <Sack id="q1" x={440} c="#e9b949" /><Sack id="q2" x={516} c="#f7f3ea" />
    </>
  );
}
