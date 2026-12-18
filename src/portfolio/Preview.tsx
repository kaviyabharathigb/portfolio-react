import { Project, studies } from "./data";

export function Preview({ project }: { project: Project }) {
  const image = studies[project.id]?.screenshots?.[0];
  if (image) return <img src={image.src} alt={image.alt} loading="lazy" />;
  const id = project.id;
  const words: Record<string, string[]> = {
    "06": [
      "Talent pipeline",
      "Applications",
      "Screening",
      "Interview",
      "Offer",
    ],
    "11": [
      "Incident review",
      "Search documents",
      "Check sources",
      "Investigate",
      "Request approval",
    ],
    "10": ["Harvest monitor", "Field data", "Sensors", "Reports", "Settings"],
    "02": [
      "Beauty & wellness",
      "Hair care",
      "Skin care",
      "Services",
      "Bookings",
    ],
  };
  const [title, ...labels] = words[id] || [
    project.title,
    ...project.tech.slice(0, 4),
  ];
  return (
    <div
      className={"poster art" + id}
      role="img"
      aria-label={title + " — illustrative interface concept"}
    >
      <div className="screen">
        <div className="screenBar">
          <b>✳ &nbsp; {title}</b>
          <span>● &nbsp; ● &nbsp; ●</span>
        </div>
        <div className="screenBody">
          <div>
            {labels.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          <svg viewBox="0 0 330 190" aria-hidden="true">
            {id === "11"
              ? Array.from({ length: 55 }, (_, i) => (
                  <ellipse
                    key={i}
                    cx="165"
                    cy="94"
                    rx="108"
                    ry={28 + i * 0.42}
                    transform={`rotate(${i * 3.28} 165 94)`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth=".9"
                  />
                ))
              : id === "10"
                ? Array.from({ length: 24 }, (_, i) => (
                    <path
                      key={i}
                      d={`M0 ${120 + i * 3} Q80 ${-60 + i * 8} 160 ${90 + i * 3} T330 ${45 + i * 5}`}
                      stroke="currentColor"
                      fill="none"
                      strokeWidth="2"
                    />
                  ))
                : id === "02"
                  ? Array.from({ length: 12 }, (_, i) => (
                      <ellipse
                        key={i}
                        cx="165"
                        cy="54"
                        rx="24"
                        ry="49"
                        transform={`rotate(${i * 30} 165 95)`}
                        fill="currentColor"
                        opacity=".45"
                      />
                    ))
                  : Array.from({ length: 4 }, (_, i) => (
                      <g key={i} transform={`translate(0 ${i * 49})`}>
                        <rect
                          width="330"
                          height="40"
                          rx="7"
                          fill="currentColor"
                          opacity=".08"
                        />
                        <circle
                          cx="22"
                          cy="20"
                          r="12"
                          fill="currentColor"
                          opacity={1 - i * 0.18}
                        />
                        <rect
                          x="47"
                          y="13"
                          width={115 - i * 14}
                          height="5"
                          rx="2"
                        />
                        <rect
                          x="47"
                          y="24"
                          width="65"
                          height="3"
                          opacity=".35"
                        />
                        <rect
                          x="257"
                          y="14"
                          width="54"
                          height="12"
                          rx="6"
                          fill="currentColor"
                        />
                      </g>
                    ))}
          </svg>
        </div>
      </div>
      <small>Interface concept</small>
    </div>
  );
}
