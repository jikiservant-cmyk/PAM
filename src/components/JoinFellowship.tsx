import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { KineticHeadline } from "@/components/KineticHeadline";
import { InkFlowText } from "@/components/InkFlowText";
import { MagneticButton } from "@/components/MagneticButton";
import { PAM_FELLOWSHIP_SIGNUP_URL, PAM_MOTTO } from "@/app/lib/site-content";

/**
 * "Want your fellowship to join PAM Network? Sign here."
 *
 * Two variants:
 * - "cta" (default): a full-width call-to-action banner for the home page.
 *   Its button follows PAM_FELLOWSHIP_SIGNUP_URL in site-content.ts —
 *   external form links open in a new tab, embed links go to the embedded
 *   form on /fellowship#join, and with no link yet it falls back to the
 *   built-in registration form on /fellowship#register.
 * - "embed": renders the sign-up form inline (iframe) on /fellowship.
 *   Only renders when PAM_FELLOWSHIP_SIGNUP_URL is an embed link
 *   (contains "embedded=true"); otherwise returns null.
 */
export function JoinFellowship({
  variant = "cta",
}: {
  variant?: "cta" | "embed";
}) {
  const signupUrl = PAM_FELLOWSHIP_SIGNUP_URL.trim();
  const isEmbedSignup = signupUrl.includes("embedded=true");

  if (variant === "embed") {
    if (!isEmbedSignup) return null;

    return (
      <section id="join" className="py-24 bg-white scroll-mt-24">
        <div className="container mx-auto px-6 md:px-12 max-w-5xl">
          <div className="text-center mb-14 space-y-6">
            <span className="block text-[#7B1E3A] font-bold uppercase tracking-[0.3em] text-xs">
              Sign Here
            </span>
            <KineticHeadline
              lines={["WANT YOUR FELLOWSHIP", "TO JOIN PAM NETWORK?"]}
              className="text-3xl md:text-5xl font-black text-[#2D2B44] uppercase font-headline leading-tight"
            />
            <InkFlowText className="text-muted-foreground text-lg font-body max-w-2xl mx-auto leading-relaxed">
              No Papa or Mama should stand alone. Complete the form below to
              bring your fellowship into the Papas and Mamas Network, and a
              member of the network team will be in touch.
            </InkFlowText>
          </div>

          <iframe
            src={signupUrl}
            title="Join PAM Network — fellowship sign-up form"
            loading="lazy"
            className="w-full h-[1000px] min-h-[900px] border border-[#2D2B44]/10 bg-white shadow-sm"
          >
            Loading…
          </iframe>

          <p className="text-center mt-8">
            <a
              href={signupUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#7B1E3A] font-bold uppercase tracking-widest text-xs hover:underline"
            >
              Form not loading? Open it in a new tab →
            </a>
          </p>
        </div>
      </section>
    );
  }

  const href = !signupUrl
    ? "/fellowship#register"
    : isEmbedSignup
      ? "/fellowship#join"
      : signupUrl;
  const isExternal = Boolean(signupUrl) && !isEmbedSignup;

  return (
    <section id="join" className="py-24 bg-[#4A1626] text-white">
      <div className="container mx-auto px-6 md:px-12 text-center space-y-8">
        <span className="block text-[#E9A7BC] font-bold uppercase tracking-[0.3em] text-xs">
          Sign Here — Fellowships Across Uganda
        </span>

        <KineticHeadline
          lines={["WANT YOUR FELLOWSHIP", "TO JOIN PAM NETWORK?"]}
          className="text-4xl md:text-6xl font-black uppercase font-headline leading-tight"
        />

        <InkFlowText className="text-white/70 text-lg font-body leading-relaxed max-w-2xl mx-auto">
          Bring your fellowship into the Papas and Mamas Network and connect
          with Papas and Mamas, mentors, churches and fellowships across
          Uganda. No Papa or Mama should stand alone — sign here and a member
          of the network team will be in touch.
        </InkFlowText>

        <div className="pt-2">
          <MagneticButton>
            <Button
              asChild
              className="bg-[#FFB800] text-[#2D2B44] hover:bg-[#FFB800]/90 font-black h-16 px-10 rounded-full text-lg group"
            >
              {isExternal ? (
                <a href={href} target="_blank" rel="noopener noreferrer">
                  SIGN HERE — JOIN PAM NETWORK
                  <ArrowRight className="ml-2 h-6 w-6 group-hover:translate-x-1 transition-transform" />
                </a>
              ) : (
                <Link href={href}>
                  SIGN HERE — JOIN PAM NETWORK
                  <ArrowRight className="ml-2 h-6 w-6 group-hover:translate-x-1 transition-transform" />
                </Link>
              )}
            </Button>
          </MagneticButton>
        </div>

        <p className="text-[#E9A7BC] font-bold uppercase tracking-[0.25em] text-xs">
          {PAM_MOTTO}
        </p>
      </div>
    </section>
  );
}
