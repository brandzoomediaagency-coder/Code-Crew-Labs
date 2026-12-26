import type { SceneName } from "@/content/services";

/** Small drawn films, one per service. All motion is CSS and pauses off screen (see scenes.css). */
export const scenes: Record<SceneName, () => React.ReactNode> = {
  website: Website,
  store: Store,
  app: MalaApp,
  crm: Crm,
  support: Support,
};

function Website() {
  return (
    <div className="s-web">
      <div className="s-phone">
        <div className="w-photo"><i /><i /><i /></div>
        <b className="w-name">Your business</b>
        <span className="w-line" />
        <span className="w-line short" />
        <div className="w-grid"><i /><i /><i /><i /></div>
        <span className="w-hours"><b>Open today</b>10 am to 8 pm</span>
        <span className="w-cta">WhatsApp us</span>
        <span className="w-tap" />
      </div>
      <div className="w-chat">
        <p className="in">Hello, are you open today?</p>
        <p className="out">Yes, until 8 pm. Come over.</p>
      </div>
    </div>
  );
}

function Store() {
  return (
    <div className="s-store">
      <div className="st-shelf">
        <div className="st-item a"><i /><b>Brass lamp</b></div>
        <div className="st-item b"><i /><b>Clay cups</b></div>
        <div className="st-item c"><i /><b>Cotton bag</b></div>
      </div>
      <span className="st-fly" />
      <div className="st-cart">
        <b>Cart</b>
        <span className="st-row"><i />Brass lamp</span>
        <span className="st-pay">Place order</span>
        <span className="st-done">Order received</span>
      </div>
    </div>
  );
}

function MalaApp() {
  const beads = Array.from({ length: 27 }, (_, i) => i);
  return (
    <div className="s-mala">
      <div className="s-phone dark">
        <div className="m-ring">
          {beads.map((i) => (
            <i key={i} style={{ "--i": i } as React.CSSProperties} />
          ))}
        </div>
        <span className="m-count" />
        <span className="m-label">Tap to count</span>
        <span className="m-note"><b>Evening aarti</b>Reminder, 7 pm</span>
      </div>
    </div>
  );
}

function Crm() {
  return (
    <div className="s-crm">
      {["New", "Talking", "Client"].map((name, i) => (
        <div key={name} className="c-col">
          <b>{name}</b>
          <span className="c-card dim" />
          {i !== 1 && <span className="c-card dim" />}
        </div>
      ))}
      <div className="c-card live">
        <b>Website enquiry</b>
        <span>Call back at 4 pm</span>
        <i />
      </div>
    </div>
  );
}

function Support() {
  return (
    <div className="s-support">
      <p className="p-msg">We are open till 9 now. Please change it on the website.</p>
      <div className="p-site">
        <div className="p-bar"><i /><i /><i /><span>Your website</span></div>
        <div className="p-body">
          <b>Opening hours</b>
          <p>
            10 am to <span className="p-time"><span className="old">8 pm</span><span className="new">9 pm</span></span>
          </p>
          <span className="w-line" />
          <span className="w-line short" />
        </div>
      </div>
      <p className="p-ok">Done. It is live.</p>
    </div>
  );
}
