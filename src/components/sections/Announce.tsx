import Link from "next/link";
import ShinyText from "@/components/reactbits/ShinyText/ShinyText";
import { BETA_FREE } from "@/lib/beta-copy";

/** The strip above the header. The beta is closed, free and hosted: people apply and get an invite. */
export function Announce() {
  return (
    <div className="announce">
      <Link href="#early">
        Closed beta · {BETA_FREE} · Hosted for you
        <span className="announce-more"> · Nothing to install · Source-available</span>{" "}
        <b>
          <ShinyText text="Join the Beta" color="#3d24c4" shineColor="#a493ff" speed={3} />
        </b>
      </Link>
    </div>
  );
}
