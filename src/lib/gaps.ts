/**
 * Marked spaces for details the owner still has to send: "Founder's name goes here". They are for the owner, not for
 * visitors, so only a build made with SHOW_GAPS=1 (this computer, the private preview) has them. The live build has no
 * such variable and leaves those places out. For server components only: a browser cannot read the variable.
 */
export const showGaps = process.env.SHOW_GAPS === "1";
