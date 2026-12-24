import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Full list of towns served, shown on the home and contact pages (local search). */
export function ServiceAreas() {
  const [intro, more] = siteConfig.serviceAreaIntro;
  return (
    <section id="service-areas" className="section" style={{ scrollMarginTop: 100 }} aria-labelledby="service-areas-title">
      <div className="container">
        <SectionHeading
          align="center"
          sub="Where we drive"
          id="service-areas-title"
          title="Our Service Areas – Colombo, Galle & Islandwide"
          desc={
            <>
              {intro}{" "}
              <br />
              <br />
              {more}
            </>
          }
        />
        {siteConfig.serviceAreaGroups.map((g) => (
          <div key={g.title} style={{ marginTop: 40 }}>
            <h3 style={{ fontSize: 22, margin: "0 0 14px" }}>{g.title}</h3>
            {g.text && <p style={{ margin: 0 }}>{g.text}</p>}
            {g.areas.length > 0 && (
              <ul className="town-list">
                {g.areas.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
