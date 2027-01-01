# Launch on Hostinger

Steps checked against Hostinger's own documentation on 26 December 2026. Button names can change.

**The order matters:** first a test on a temporary address, then the real domain. The "Coming soon" page stays up until the last step.

## Before starting

- [ ] WhatsApp number, phone and email are in `src/content/site.ts`. Until then the WhatsApp buttons lead to the enquiry section.
- [ ] A mailbox on codecrewlabs.online exists. On 26 December 2026 the domain could neither receive nor send email (empty MX record, SPF `-all`).

## 1. Make the mailbox

1. hPanel, **Emails**, choose codecrewlabs.online, **Mailboxes**, create one, for example `hello@codecrewlabs.online`.
2. Open **Domain settings** there. MX, SPF, DKIM and DMARC must all show as connected. hPanel can fix them, because the DNS is at Hostinger.
3. Open Webmail and send yourself one message, then reply to it.

## 2. Put the site on a temporary address

1. **Websites**, **Add website**, **I need a new site**, **Web app**.
2. Under "Connect a domain", choose **Continue with temporary domain**. Do not choose codecrewlabs.online yet.
3. **Import your Git repository**, **Connect with GitHub**. Sign in as the account that owns the repository and give access to **Code-Crew-Labs** only.
4. Choose `Code-Crew-Labs`. If it is missing, press **Refresh repositories**.
5. Build settings:

   | Setting | Value |
   |---|---|
   | Framework preset | Next.js |
   | Branch | `main` |
   | Node version | 22 |
   | Runtime | Node.js |
   | Package manager | npm |
   | Build command | `build` |
   | Output directory | `.next` |

6. Environment variables. Type these yourself. Never send the password in a chat or an email.

   | Name | Value |
   |---|---|
   | `SMTP_HOST` | `smtp.hostinger.com` |
   | `SMTP_PORT` | `465` |
   | `SMTP_USER` | the full address of the mailbox |
   | `SMTP_PASSWORD` | the password of that mailbox |
   | `ENQUIRY_TO` | the address where you read enquiries |

7. **Deploy**. The address ends in `.hostingersite.com`. The site tells Google to ignore that address.

## 3. Test the temporary address

- [ ] Every page opens on a real Android phone, on mobile data.
- [ ] One message through the contact form arrives in the mailbox, and not in spam.
- [ ] The WhatsApp button opens a chat with the right number.
- [ ] Lighthouse on a phone setting: 90 or more for performance.

If the form says "not sent", open **Runtime logs**. "SMTP settings are missing" means a name above is empty. `EAUTH` means the address or password is wrong.

## 4. The real domain (only after the owner says yes)

1. **Websites**, the three dots beside the new app, **Connect domain**, codecrewlabs.online.
2. If it says "Domain connected to site", the "Coming soon" website holds the domain. Look inside it first and download anything worth keeping, then remove that website, and connect again. **Remove the website only. Do not delete the domain or the email.**
3. Wait for HTTPS. Hostinger says a domain change can take up to 24 hours to show everywhere.
4. Do the checks in `docs/after-launch.md`.

## The redesign: from the branch to the live site

The owner said yes on 1 January 2027. These were the steps.

1. In `src/lib/routes.ts`, set the date of the day it goes live for every page whose text changed. It is the date in the sitemap.
2. On Hostinger, make sure no variable is called `SHOW_GAPS`. It would show the marked spaces to visitors.
3. Run the commands under "Before a commit" in `CLAUDE.md`, then merge `redesign` into `main` and push. Hostinger builds it by itself.
4. Open the site on a phone on mobile data. Type a name, choose a trade, press the WhatsApp button and see the message, without sending it. Open `/hi`, `/work` and one old link from Google.
5. Send one message through the contact form and see it arrive.
6. In Search Console, submit the sitemap again. Four addresses are new: `/hi`, `/services/web-apps`, `/services/dashboards` and `/services/workflow-automation`. No address was removed.

If something is wrong: **Deployments**, **Roll back**, or push the old commit of `main` again. The design before the redesign is commit `205ee82`.

## After launch

- Every push to `main` goes live by itself. To stop that, open **Auto-deployment** on the website dashboard and turn it off.
- If an update breaks something: **Deployments**, **Roll back**. It takes a few seconds.

## Rehearsed here on 26 December 2026

A clean install without development packages, Next's standalone server (Hostinger builds it that way), all 18 pages, the www redirect, the "ignore this address" header on the temporary address only, and an enquiry sent through an encrypted connection to a pretend mail server. **Not tested:** Hostinger itself, and a real mailbox.

## Sources

- [How to deploy a Node.js app on Hostinger](https://www.hostinger.com/support/how-to-deploy-a-nodejs-website-in-hostinger/)
- [Next.js on Hostinger](https://docs.hostinger.com/node.js/overview-1/next)
- [Environment variables](https://docs.hostinger.com/node.js/environment-variables)
- [Connect a preferred domain](https://www.hostinger.com/support/10085905-how-to-connect-a-preferred-domain-name-instead-of-a-temporary-one-at-hostinger/)
- [Email domain settings](https://docs.hostinger.com/emails/domain-settings)
- [SMTP errors and settings](https://www.hostinger.com/support/how-to-fix-smtp-email-sending-errors-on-hostinger/)
