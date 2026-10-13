import type { Metadata } from "next";
import { VehicleIllustration } from "@/components/vehicles/VehicleIllustration";
import { ButtonLink } from "@/components/ui/AnimatedButton";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="notfound" aria-labelledby="nf-title">
      <div className="container">
        <div className="notfound__car anim-bounce" style={{ ["--dur" as string]: "3s" }}>
          <VehicleIllustration shape="sedan" livery="black" />
        </div>
        <div className="notfound__road" aria-hidden="true" />
        <p className="notfound__code" aria-hidden="true">
          4<span>0</span>4
        </p>
        <h1 id="nf-title" style={{ fontSize: 36, margin: "10px 0 14px" }}>
          Looks like you took a wrong turn!
        </h1>
        <p style={{ maxWidth: 520, margin: "0 auto 30px" }}>The page you are looking for has moved or no longer exists. Let&rsquo;s get you back on the road.</p>
        <div style={{ display: "flex", gap: 15, justifyContent: "center", flexWrap: "wrap" }}>
          <ButtonLink href="/" arrow>
            Back to Home
          </ButtonLink>
          <ButtonLink href="/booking" variant="dark">
            Book a Driver
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
