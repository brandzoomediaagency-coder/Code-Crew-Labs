import Link from "next/link";
import { closedShop } from "@/content/elements";
import { WhatsAppLink } from "../WhatsAppLink";
import { Board } from "./Board";
import { paint, SHADE, Word } from "./ink";
import { Shopfront } from "./scenes";

/** E18. The address nobody lives at any more: a shut shop. */
export function ClosedShop() {
  return (
    <div className="wrap closed">
      <div className="closed-shop"><Shopfront trade="property" shut /><Board text={closedShop.board} hidden />
        <svg className="closed-note" viewBox="0 0 150 128" aria-hidden="true"><path fill={SHADE} d="M14 20h128v104H14z" /><path fill="#fff" d="M4 8l130-4 4 106-130 6z" /><path fill={paint.gold[0]} d="M52 0h36v13H52z" /><g transform="rotate(-2)"><Word x={70} y={54} s={36} hindi c={paint.red[0]}>{closedShop.notice[0]}</Word><Word x={68} y={92} s={30} hindi c="#0b1b2a">{closedShop.notice[1]}</Word></g></svg></div>
      <div>
        <h1>{closedShop.h1}</h1>
        <p>{closedShop.text}</p>
        <div><Link href="/" className="btn btn-ink">{closedShop.home}</Link><WhatsAppLink>{closedShop.ask}</WhatsAppLink></div>
      </div>
    </div>
  );
}
