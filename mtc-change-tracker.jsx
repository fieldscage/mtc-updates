import { useState, useEffect, useCallback } from "react";

const CHANGES = [
  {
    id: 1,
    title: "Add '5 Disciplines / Goal Worth Dying For' Reference (Page 1)",
    description:
      "At some point (maybe a previous version of MTC) it talked about how these 5 disciplines were what Jesus used on His 3-year goal worth dying for. The last paragraph on page 1 would be a perfect place to reintroduce this. (See photo for reference.)",
  },
  {
    id: 2,
    title: "Clarify What 'Master The Code' Means",
    description:
      'There was a good question on the last graduation call: "I don\'t understand what Master The Code means. What code are we mastering?" It would be great to clarify this at the beginning, at the end, or both.',
  },
  {
    id: 3,
    title: "Update Circle Community URL",
    description:
      "The URL linking to the Circle community needs to be updated. (See photo for current incorrect link.)",
  },
  {
    id: 4,
    title: "Remove Duplicate Line",
    description:
      "There is a duplicate line that needs to be removed. (See photo for location.)",
  },
  {
    id: 5,
    title: "Make the 3-Year Goal Evergreen",
    description:
      "The future 3-year goal referenced in the workbook is now in the past. Find a way to make it evergreen so it never needs to be updated with new dates.",
  },
  {
    id: 6,
    title: "Fix Page Numbering Error (Pages 68–76)",
    description:
      "After page 68, the numbering jumps to page 73, then the next page is 76. The page numbers need to be corrected for continuity.",
  },
  {
    id: 7,
    title: "Add Space for Daily Declarations",
    description:
      "Alicia's feedback: It would be nice to have a dedicated place in the workbook to write out daily declarations. (Note: Some prefer to say them aloud, so this is something to consider.)",
  },
  {
    id: 8,
    title: "Rewrite Week 6 — Shift to 'Disciples Who Make Disciples'",
    description:
      'Rewrite Week 6 to focus on: "Consistency in following Jesus means consistently investing in a few people, just as He did, so that those people become disciples who make disciples." Cast the vision of discipling 1,093 people. Currently Week 4\'s Rhythm 12 covers accountability, and Week 6 repeats that same paragraph. Instead of repeating, Week 6 should pivot to the multiplication model of making disciples of disciples. (See photo for current text.)',
  },
  {
    id: 9,
    title: "Tease 'Disciples of Disciples' Earlier in the Workbook",
    description:
      "Alicia suggested that the concept of making disciples of disciples should be teased within the first few weeks of the workbook, so it isn't just dropped on readers suddenly in Week 6.",
  },
  {
    id: 10,
    title: "Week 6 Content Draft — Consistency to Multiplication",
    description: `Draft structure for the rewritten Week 6 chapter using the theme of CONSISTENCY but transitioning to Jesus' model of disciples who make disciples:

1. Start With the Power of Consistency — Consistency separates those who start strong from those who finish strong. Jesus consistently invested in a small group of people — not crowds, not fans — disciples.

2. Jesus' Consistency Had a Strategy — He poured into 12 disciples knowing they would multiply the mission. His goal was disciples who would create disciples. Movements grow through multiplication, not addition.

3. The Multiplication Model — If you disciple 3 people, and each of them disciples 3 more: 3 → 9 → 27 → 81 → 243. In just a few generations, hundreds of lives are impacted. This is how the early church spread — through consistent discipleship.

4. The Call to Action — Don't just pursue personal growth. Become someone who consistently invests in others. Ask: "Who are 3 people God wants me to disciple?" Meet with them, encourage them, walk with them, and challenge them to do the same.

5. Closing — Consistency in your walk with Jesus is powerful. But consistency in making disciples is what changes the world. He asked us to make disciples who make disciples. Start with three.`,
  },
];

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path
        d="M3.5 8.5L6.5 11.5L12.5 4.5"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path
        d="M3 3L11 11M11 3L3 11"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ChevronIcon({ open }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      style={{
        transform: open ? "rotate(90deg)" : "rotate(0deg)",
        transition: "transform 0.2s ease",
        flexShrink: 0,
      }}
    >
      <path
        d="M6.5 4L11.5 9L6.5 14"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const STATUS = { NONE: "none", CHECK: "check", X: "x" };

export default function MTCChangeTracker() {
  const [statuses, setStatuses] = useState({});
  const [expanded, setExpanded] = useState({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const result = await window.storage.get("mtc-change-statuses");
        if (result && result.value) {
          setStatuses(JSON.parse(result.value));
        }
      } catch {
        // No saved data yet
      }
      setLoaded(true);
    })();
  }, []);

  const saveStatuses = useCallback(async (newStatuses) => {
    try {
      await window.storage.set(
        "mtc-change-statuses",
        JSON.stringify(newStatuses)
      );
    } catch {
      // Storage unavailable
    }
  }, []);

  const cycleStatus = (id) => {
    setStatuses((prev) => {
      const current = prev[id] || STATUS.NONE;
      let next;
      if (current === STATUS.NONE) next = STATUS.CHECK;
      else if (current === STATUS.CHECK) next = STATUS.X;
      else next = STATUS.NONE;
      const updated = { ...prev, [id]: next };
      saveStatuses(updated);
      return updated;
    });
  };

  const toggleExpand = (id) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const counts = CHANGES.reduce(
    (acc, c) => {
      const s = statuses[c.id] || STATUS.NONE;
      if (s === STATUS.CHECK) acc.approved++;
      else if (s === STATUS.X) acc.rejected++;
      else acc.pending++;
      return acc;
    },
    { approved: 0, rejected: 0, pending: 0 }
  );

  if (!loaded) return null;

  return (
    <div
      style={{
        fontFamily: "'Newsreader', 'Georgia', serif",
        maxWidth: 720,
        margin: "0 auto",
        padding: "32px 20px",
        color: "var(--text-color, #1a1a1a)",
      }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,300;6..72,400;6..72,600&family=DM+Sans:wght@400;500;600&display=swap"
        rel="stylesheet"
      />

      <div style={{ marginBottom: 40 }}>
        <h1
          style={{
            fontFamily: "'Newsreader', Georgia, serif",
            fontSize: 32,
            fontWeight: 600,
            margin: "0 0 4px 0",
            letterSpacing: "-0.02em",
            lineHeight: 1.2,
          }}
        >
          Master The Code
        </h1>
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 14,
            color: "#888",
            margin: "0 0 24px 0",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            fontWeight: 500,
          }}
        >
          Proposed Changes
        </p>

        <div
          style={{
            display: "flex",
            gap: 24,
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 13,
            fontWeight: 500,
          }}
        >
          <span style={{ color: "#666" }}>
            <span
              style={{
                display: "inline-block",
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "#ccc",
                marginRight: 6,
                verticalAlign: "middle",
              }}
            />
            {counts.pending} Pending
          </span>
          <span style={{ color: "#2d7a4f" }}>
            <span
              style={{
                display: "inline-block",
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "#2d7a4f",
                marginRight: 6,
                verticalAlign: "middle",
              }}
            />
            {counts.approved} Approved
          </span>
          <span style={{ color: "#b5452a" }}>
            <span
              style={{
                display: "inline-block",
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "#b5452a",
                marginRight: 6,
                verticalAlign: "middle",
              }}
            />
            {counts.rejected} Declined
          </span>
        </div>
      </div>

      <div
        style={{
          height: 1,
          background:
            "linear-gradient(90deg, transparent, #d0c8b8, transparent)",
          marginBottom: 12,
        }}
      />

      {CHANGES.map((change, i) => {
        const status = statuses[change.id] || STATUS.NONE;
        const isOpen = expanded[change.id];

        const statusColors = {
          [STATUS.NONE]: {
            bg: "transparent",
            border: "#c0b8a8",
            hoverBg: "#f5f0e8",
          },
          [STATUS.CHECK]: {
            bg: "#2d7a4f",
            border: "#2d7a4f",
            hoverBg: "#236b42",
          },
          [STATUS.X]: { bg: "#b5452a", border: "#b5452a", hoverBg: "#9e3a22" },
        };

        const sc = statusColors[status];

        return (
          <div
            key={change.id}
            style={{
              borderBottom: "1px solid #e8e2d8",
              transition: "background 0.15s ease",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 14,
                padding: "16px 8px",
              }}
            >
              <button
                onClick={() => cycleStatus(change.id)}
                title={
                  status === STATUS.NONE
                    ? "Click to approve"
                    : status === STATUS.CHECK
                    ? "Click to decline"
                    : "Click to reset"
                }
                style={{
                  width: 28,
                  height: 28,
                  minWidth: 28,
                  borderRadius: 6,
                  border: `2px solid ${sc.border}`,
                  background: sc.bg,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginTop: 1,
                  transition: "all 0.15s ease",
                  flexShrink: 0,
                }}
              >
                {status === STATUS.CHECK && <CheckIcon />}
                {status === STATUS.X && <XIcon />}
              </button>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  onClick={() => toggleExpand(change.id)}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 8,
                    cursor: "pointer",
                    userSelect: "none",
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <span
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: 11,
                        fontWeight: 600,
                        color: "#a09080",
                        letterSpacing: "0.04em",
                        display: "block",
                        marginBottom: 3,
                      }}
                    >
                      CHANGE {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3
                      style={{
                        fontSize: 17,
                        fontWeight: 400,
                        margin: 0,
                        lineHeight: 1.45,
                        textDecoration:
                          status === STATUS.X ? "line-through" : "none",
                        opacity: status === STATUS.X ? 0.5 : 1,
                        transition: "opacity 0.2s ease",
                      }}
                    >
                      {change.title}
                    </h3>
                  </div>
                  <div style={{ color: "#a09080", marginTop: 18 }}>
                    <ChevronIcon open={isOpen} />
                  </div>
                </div>

                {isOpen && (
                  <div
                    style={{
                      marginTop: 12,
                      paddingLeft: 0,
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: 14,
                      lineHeight: 1.7,
                      color: "#555",
                      whiteSpace: "pre-wrap",
                    }}
                  >
                    {change.description}
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}

      <p
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 12,
          color: "#aaa",
          marginTop: 24,
          textAlign: "center",
        }}
      >
        Click the box to cycle: empty → ✓ approve → ✕ decline → empty
      </p>
    </div>
  );
}
