import { H2_STYLE, EYEBROW_STYLE, SECTION_GAP } from "../lib/styles";

const LEVELS = [
  {
    label: "유치부",
    bg: "rgba(245,224,154,0.25)",
    border: "rgba(200,150,58,0.3)",
    headerBg: "rgba(245,224,154,0.5)",
    headerColor: "#8a6200",
    items: [
      "한글 모음, 자음",
      "기초 어휘",
      "짧은 문장",
      "주제별 수업",
      "사회성 · 인성 교육",
    ],
  },
  {
    label: "초등 저학년",
    sub: "1~3학년",
    bg: "rgba(230,210,245,0.3)",
    border: "rgba(146,120,214,0.3)",
    headerBg: "rgba(230,210,245,0.6)",
    headerColor: "#5a4190",
    items: [
      "한글 모음, 자음 정리",
      "기본 어휘",
      "의성어, 의태어",
      "기본 문법",
      "문장 연습",
      "역사 (3학년)",
    ],
  },
  {
    label: "초등 고학년",
    sub: "4~6학년",
    bg: "rgba(193,235,215,0.3)",
    border: "rgba(60,160,110,0.3)",
    headerBg: "rgba(193,235,215,0.6)",
    headerColor: "#1e6e48",
    items: [
      "중급 어휘",
      "어휘 확장 (동의어, 반의어)",
      "중급 문법",
      "글의 흐름",
      "자신의 생각 표현",
      "속담, 한자어, 사자성어",
      "역사",
    ],
  },
  {
    label: "중등",
    bg: "rgba(193,220,245,0.3)",
    border: "rgba(60,120,180,0.3)",
    headerBg: "rgba(193,220,245,0.6)",
    headerColor: "#1a4e7a",
    items: [
      "고급 어휘",
      "어휘 확장 (동의어, 반의어)",
      "고급 문법",
      "여러 종류의 글",
      "배경 지식 확장",
      "내용 요약",
      "자신의 의견 표현",
      "토론 · 발표",
      "속담, 한자어, 사자성어",
      "역사",
    ],
  },
];

// week: null marks events outside class weeks; they skip the current-week highlight
const TERMS = [
  {
    label: "텀 1",
    weeks: "8주",
    rows: [
      { week: 1, date: "2월 13일", event: "입학 및 개학식", type: "special" },
      {
        week: 2,
        date: "2월 20일",
        event: "전교생 책 읽기 프로그램 시작",
        type: "special",
      },
      { week: 3, date: "2월 27일", event: "", type: "" },
      { week: 4, date: "3월 6일", event: "", type: "" },
      { week: 5, date: "3월 13일", event: "화재대피 훈련", type: "" },
      {
        week: 6,
        date: "3월 20일",
        event: "초등 저학년 그림일기 대회",
        type: "special",
      },
      { week: 7, date: "3월 27일", event: "Easter 휴교", type: "holiday" },
      { week: 8, date: "4월 3일", event: "1텀 모범상", type: "" },
      {
        week: null,
        date: "1월 23일",
        event: "전체 교사 워크숍",
        type: "",
      },
      {
        week: null,
        date: "4월 10일",
        event: "중고등부 리더십 캠프",
        type: "special",
      },
      {
        week: null,
        date: "4월 17일",
        event: "NZ 나의 꿈 말하기 대회\n(타우랑아)",
        type: "special",
      },
    ],
  },
  {
    label: "텀 2",
    weeks: "9주",
    rows: [
      { week: 1, date: "5월 1일", event: "그림일기 대회", type: "special" },
      { week: 2, date: "5월 8일", event: "", type: "" },
      { week: 3, date: "5월 15일", event: "지진대피 및 락다운 훈련", type: "" },
      { week: 4, date: "5월 22일", event: "학부모 상담", type: "" },
      { week: 5, date: "5월 29일", event: "학부모 상담", type: "" },
      {
        week: 6,
        date: "6월 5일",
        event: "King's Birthday 정상 수업",
        type: "",
      },
      { week: 7, date: "6월 12일", event: "중간 평가", type: "" },
      { week: 8, date: "6월 19일", event: "2텀 모범상", type: "" },
      { week: 9, date: "6월 26일", event: "Matariki 휴교", type: "holiday" },
    ],
  },
  {
    label: "텀 3",
    weeks: "9주",
    rows: [
      { week: 1, date: "7월 24일", event: "", type: "" },
      { week: 2, date: "7월 31일", event: "", type: "" },
      { week: 3, date: "8월 7일", event: "", type: "" },
      { week: 4, date: "8월 14일", event: "8.15 광복절", type: "special" },
      { week: 5, date: "8월 21일", event: "", type: "" },
      { week: 6, date: "8월 28일", event: "동해 · 독도 수업", type: "special" },
      { week: 7, date: "9월 4일", event: "", type: "" },
      { week: 8, date: "9월 11일", event: "3텀 모범상", type: "" },
      {
        week: 9,
        date: "9월 18일",
        event: "개교 30주년 전통 문화 잔치",
        type: "special",
      },
      { week: null, date: "9월 15일", event: "추석", type: "special" },
      {
        week: null,
        date: "10월 1~2일",
        event: "오세아니아 교사 연수\n(오클랜드)",
        type: "",
      },
    ],
  },
  {
    label: "텀 4",
    weeks: "9주",
    rows: [
      { week: 1, date: "10월 16일", event: "한글 사랑 대회", type: "special" },
      { week: 2, date: "10월 23일", event: "Labour Day 휴교", type: "holiday" },
      { week: 3, date: "10월 30일", event: "", type: "" },
      { week: 4, date: "11월 6일", event: "중3 체험학습", type: "" },
      { week: 5, date: "11월 13일", event: "", type: "" },
      { week: 6, date: "11월 20일", event: "학년말 평가", type: "" },
      {
        week: 7,
        date: "11월 27일",
        event: "교내 나의 꿈 말하기 대회",
        type: "special",
      },
      { week: 8, date: "12월 4일", event: "", type: "" },
      {
        week: 9,
        date: "12월 11일",
        event: "종업식 및 졸업식",
        type: "special",
      },
      {
        week: null,
        date: "2월 12일",
        event: "2028년 입학 및 개학식",
        type: "special",
      },
    ],
  },
];

const MAX_ROWS = Math.max(...TERMS.map(({ rows }) => rows.length));

const eventColor = (type: string) =>
  type === "holiday" ? "#b94040" : type === "special" ? "#7c5ecf" : "#1c2b3a";

function renderEventLine(line: string, type: string, j: number) {
  const match = line.match(/^(.*?)\s*(\(.*\))\s*$/);
  const main = match ? match[1].trim() : line;
  const note = match ? match[2] : null;
  return (
    <div
      key={j}
      style={{
        display: "flex",
        alignItems: "baseline",
        gap: 4,
        ...(j > 0 ? { marginTop: 5 } : {}),
      }}
    >
      {main && (
        <span style={{ color: eventColor(type), fontWeight: type ? 500 : 400 }}>
          {main}
        </span>
      )}
      {note && (
        <span
          style={{
            color: "#8a9ab0",
            fontSize: 12,
            fontWeight: 400,
            flexShrink: 0,
          }}
        >
          {note}
        </span>
      )}
    </div>
  );
}

const SCHEDULE_INFO = [
  {
    title: "정규 수업",
    time: "오전 10:00~오후 1:40",
    detail: "한국어 · 역사 · 문화 · 독서 · 체육 · 음악",
  },
];

const TIMETABLE = [
  {
    badge: "1교시",
    time: "10:00~10:40",
    label: "정규 수업",
    type: "regular",
  },
  {
    badge: "2교시",
    time: "10:50~11:30",
    label: "정규 수업",
    type: "regular",
  },
  { badge: "점심", time: "11:30~12:10", label: "점심 시간", type: "lunch" },
  {
    badge: "3교시",
    time: "12:10~12:50",
    label: "정규 수업",
    type: "regular",
  },
  { badge: "4교시", time: "1:00~1:40", label: "정규 수업", type: "regular" },
];

const READING_IMAGES = [
  {
    src: "/reading/poster-leader.jpg",
    alt: "‘책 읽는 즐거움, 미래의 리더’ 독서 프로그램 안내 포스터",
    crop: true,
  },
  {
    src: "/reading/poster-rules.jpg",
    alt: "‘즐거운 책 놀이터’ 이용 약속을 담은 안내 포스터",
    crop: true,
  },
  {
    src: "/reading/playground.jpg",
    alt: "야외 테이블에서 함께 책을 읽는 한민족 책 놀이터 학생들",
    crop: false,
  },
  {
    src: "/reading/journals.jpg",
    alt: "학생들이 직접 작성한 독서 기록장",
    crop: false,
  },
];

export default function EducationSections() {
  return (
    <>
      {/* ── 1. 시간표 ── */}
      <section id="schedule" style={{ marginBottom: SECTION_GAP }}>
        <h2 style={H2_STYLE}>시간표</h2>

        <div className="education-schedule-grid">
          <div style={{ display: "flex", flexDirection: "column" }}>
            {SCHEDULE_INFO.map(({ title, time, detail }, i) => (
              <div
                key={title}
                style={{
                  padding: "16px 0",
                  borderTop: i > 0 ? "1px solid rgba(0,0,0,0.06)" : "none",
                }}
              >
                <p style={{ ...EYEBROW_STYLE, marginBottom: 6 }}>{title}</p>
                <p style={{ color: "#4a5f75", fontSize: 16, lineHeight: 1.7 }}>
                  <strong style={{ color: "#1c2b3a" }}>{time}</strong>
                  <br />
                  {detail}
                </p>
              </div>
            ))}
          </div>

          <div>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                fontSize: 14,
              }}
            >
              <thead>
                <tr style={{ background: "#faf7f2" }}>
                  <th
                    style={{
                      width: 56,
                      padding: "7px 10px",
                      color: "#8a9ab0",
                      fontWeight: 600,
                      textAlign: "center",
                      borderBottom: "1px solid rgba(0,0,0,0.08)",
                      borderRight: "1px solid rgba(0,0,0,0.05)",
                    }}
                  >
                    교시
                  </th>
                  <th
                    style={{
                      width: 110,
                      padding: "7px 10px",
                      color: "#8a9ab0",
                      fontWeight: 600,
                      textAlign: "left",
                      borderBottom: "1px solid rgba(0,0,0,0.08)",
                      borderRight: "1px solid rgba(0,0,0,0.05)",
                    }}
                  >
                    시간
                  </th>
                  <th
                    style={{
                      padding: "7px 10px",
                      color: "#8a9ab0",
                      fontWeight: 600,
                      textAlign: "left",
                      borderBottom: "1px solid rgba(0,0,0,0.08)",
                    }}
                  >
                    내용
                  </th>
                </tr>
              </thead>
              <tbody>
                {TIMETABLE.map(({ badge, time, label, type }, i) => (
                  <tr
                    key={badge}
                    style={{ background: i % 2 === 0 ? "#fff" : "#fdfcfa" }}
                  >
                    <td
                      style={{
                        padding: "8px 10px",
                        borderBottom: "1px solid rgba(0,0,0,0.05)",
                        borderRight: "1px solid rgba(0,0,0,0.05)",
                        textAlign: "center",
                        color: type === "lunch" ? "#8a9ab0" : "#4a5f75",
                        fontWeight: 600,
                      }}
                    >
                      {badge}
                    </td>
                    <td
                      style={{
                        padding: "8px 10px",
                        borderBottom: "1px solid rgba(0,0,0,0.05)",
                        borderRight: "1px solid rgba(0,0,0,0.05)",
                        color: "#4a5f75",
                        whiteSpace: "nowrap",
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {time}
                    </td>
                    <td
                      style={{
                        padding: "8px 10px",
                        borderBottom: "1px solid rgba(0,0,0,0.05)",
                        color: type === "lunch" ? "#8a9ab0" : "#4a5f75",
                      }}
                    >
                      {label}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── 2. 커리큘럼 ── */}
      <section id="programs" style={{ marginBottom: SECTION_GAP }}>
        <h2 style={H2_STYLE}>커리큘럼</h2>

        <div className="education-curriculum-grid">
          {LEVELS.map(
            ({ label, sub, bg, border, headerBg, headerColor, items }) => (
              <div
                key={label}
                className="rounded-2xl overflow-hidden flex flex-col"
                style={{ border: `1px solid ${border}` }}
              >
                <div
                  style={{
                    background: headerBg,
                    padding: "14px 18px",
                    borderBottom: `1px solid ${border}`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'SUIT', sans-serif",
                      fontSize: 17,
                      fontWeight: 700,
                      color: headerColor,
                    }}
                  >
                    {label}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: headerColor,
                      opacity: 0.7,
                      marginTop: 2,
                      minHeight: 16,
                    }}
                  >
                    {sub ?? ""}
                  </div>
                </div>
                <div style={{ background: bg, padding: "16px 18px", flex: 1 }}>
                  <ul
                    style={{
                      listStyle: "none",
                      padding: 0,
                      margin: 0,
                      display: "flex",
                      flexDirection: "column",
                      gap: 8,
                    }}
                  >
                    {items.map((item) => (
                      <li
                        key={item}
                        style={{
                          fontSize: 15,
                          color: "#1c2b3a",
                          lineHeight: 1.5,
                          display: "flex",
                          gap: 8,
                          alignItems: "flex-start",
                        }}
                      >
                        <span
                          style={{
                            color: headerColor,
                            flexShrink: 0,
                            marginTop: 3,
                            fontSize: 11,
                          }}
                        >
                          ▸
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ),
          )}
        </div>

        <div
          className="rounded-2xl flex items-center gap-3"
          style={{
            background: "rgba(193,220,245,0.25)",
            border: "1px solid rgba(60,120,180,0.2)",
            padding: "16px 20px",
            marginTop: 20,
          }}
        >
          <span style={{ fontSize: 15, fontWeight: 700, color: "#1a4e7a" }}>
            전학년 공통
          </span>
          <span
            style={{
              width: 1,
              height: 16,
              background: "rgba(60,120,180,0.3)",
              flexShrink: 0,
            }}
          />
          <span style={{ fontSize: 15, color: "#1c2b3a" }}>
            문화 · 독서 · 체육 · 음악
          </span>
        </div>
      </section>

      {/* ── 3. 독서 프로그램 ── */}
      <section id="reading" style={{ marginBottom: SECTION_GAP }}>
        <h2 style={H2_STYLE}>독서 프로그램</h2>

        <div className="reading-gallery">
          {READING_IMAGES.map(({ src, alt, crop }) => (
            <img
              key={src}
              src={src}
              alt={alt}
              loading="lazy"
              className="rounded-2xl"
              style={{
                display: "block",
                width: "100%",
                height: "auto",
                // First two posters share the first poster's aspect ratio:
                // image 1 matches its own ratio (no crop), image 2 (taller)
                // crops to the same height.
                aspectRatio: crop ? "1086 / 1593" : undefined,
                objectFit: crop ? "cover" : undefined,
                border: "1px solid rgba(0,0,0,0.08)",
              }}
            />
          ))}
        </div>
      </section>

      {/* ── 4. 연간 교육계획 ── */}
      <section id="annual">
        <h2 style={H2_STYLE}>연간 교육계획</h2>

        <div className="annual-table-desktop" style={{ overflowX: "auto" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              fontSize: 13,
              minWidth: 840,
              tableLayout: "fixed",
            }}
          >
            <colgroup>
              {TERMS.map(({ label }) => [
                <col key={`${label}-cw`} style={{ width: 52 }} />,
                <col key={`${label}-cd`} style={{ width: 84 }} />,
                <col key={`${label}-ce`} />,
              ])}
            </colgroup>
            <thead>
              {/* Term header row */}
              <tr>
                {TERMS.map(({ label, weeks }) => (
                  <th
                    key={label}
                    colSpan={3}
                    style={{
                      background: "#faf7f2",
                      color: "#1c2b3a",
                      fontFamily: "'SUIT', sans-serif",
                      fontWeight: 700,
                      fontSize: 15,
                      padding: "10px 14px",
                      textAlign: "left",
                      borderBottom: "2px solid rgba(0,0,0,0.1)",
                      borderRight: "1px solid rgba(0,0,0,0.07)",
                    }}
                  >
                    {label}{" "}
                    <span
                      style={{
                        fontWeight: 400,
                        color: "#8a9ab0",
                        marginLeft: 6,
                      }}
                    >
                      {weeks}
                    </span>
                  </th>
                ))}
              </tr>
              {/* Column labels row */}
              <tr style={{ background: "#faf7f2" }}>
                {TERMS.map(({ label }) => [
                  <th
                    key={`${label}-w`}
                    style={{
                      width: 52,
                      padding: "7px 8px",
                      color: "#8a9ab0",
                      fontWeight: 600,
                      textAlign: "center",
                      whiteSpace: "nowrap",
                      borderBottom: "1px solid rgba(0,0,0,0.08)",
                      borderRight: "1px solid rgba(0,0,0,0.05)",
                    }}
                  >
                    주차
                  </th>,
                  <th
                    key={`${label}-d`}
                    style={{
                      width: 70,
                      padding: "7px 10px",
                      color: "#8a9ab0",
                      fontWeight: 600,
                      textAlign: "left",
                      borderBottom: "1px solid rgba(0,0,0,0.08)",
                      borderRight: "1px solid rgba(0,0,0,0.05)",
                    }}
                  >
                    날짜
                  </th>,
                  <th
                    key={`${label}-e`}
                    style={{
                      padding: "7px 10px",
                      color: "#8a9ab0",
                      fontWeight: 600,
                      textAlign: "left",
                      borderBottom: "1px solid rgba(0,0,0,0.08)",
                      borderRight:
                        label !== "텀 4" ? "2px solid rgba(0,0,0,0.1)" : "none",
                    }}
                  >
                    일정
                  </th>,
                ])}
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: MAX_ROWS }, (_, i) => (
                <tr
                  key={i}
                  style={{ background: i % 2 === 0 ? "#fff" : "#fdfcfa" }}
                >
                  {TERMS.map(({ label, rows }) => {
                    const row = rows[i];
                    const isLast = label === "텀 4";
                    if (!row) {
                      return [
                        <td
                          key={`${label}-w`}
                          style={{
                            padding: "8px 10px",
                            borderBottom: "1px solid rgba(0,0,0,0.05)",
                            borderRight: "1px solid rgba(0,0,0,0.05)",
                            borderLeft: "3px solid transparent",
                            textAlign: "center",
                            color: "#8a9ab0",
                          }}
                        >
                          —
                        </td>,
                        <td
                          key={`${label}-d`}
                          style={{
                            padding: "8px 10px",
                            borderBottom: "1px solid rgba(0,0,0,0.05)",
                            borderRight: "1px solid rgba(0,0,0,0.05)",
                          }}
                        />,
                        <td
                          key={`${label}-e`}
                          style={{
                            padding: "8px 10px",
                            borderBottom: "1px solid rgba(0,0,0,0.05)",
                            borderRight: isLast
                              ? "none"
                              : "2px solid rgba(0,0,0,0.1)",
                          }}
                        />,
                      ];
                    }
                    return [
                      <td
                        key={`${label}-w`}
                        data-edu-week={row.week ? row.date : undefined}
                        style={{
                          padding: "8px 10px",
                          borderBottom: "1px solid rgba(0,0,0,0.05)",
                          borderRight: "1px solid rgba(0,0,0,0.05)",
                          borderLeft: "3px solid transparent",
                          textAlign: "center",
                          color: "#8a9ab0",
                          fontWeight: 700,
                          fontVariantNumeric: "tabular-nums",
                        }}
                      >
                        {row.week ?? "—"}
                      </td>,
                      <td
                        key={`${label}-d`}
                        style={{
                          padding: "8px 10px",
                          borderBottom: "1px solid rgba(0,0,0,0.05)",
                          borderRight: "1px solid rgba(0,0,0,0.05)",
                          color: "#4a5f75",
                          whiteSpace: "nowrap",
                          fontVariantNumeric: "tabular-nums",
                        }}
                      >
                        {row.date}
                      </td>,
                      <td
                        key={`${label}-e`}
                        style={{
                          padding: "8px 10px",
                          borderBottom: "1px solid rgba(0,0,0,0.05)",
                          borderRight: isLast
                            ? "none"
                            : "2px solid rgba(0,0,0,0.1)",
                          lineHeight: 1.4,
                        }}
                      >
                        {row.event
                          .split("\n")
                          .map((l, j) => renderEventLine(l, row.type, j))}
                      </td>,
                    ];
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile: terms stacked vertically (T1, T2, T3, T4), each its own table */}
        <div className="annual-table-mobile">
          {TERMS.map(({ label, weeks, rows }) => (
            <div key={label} style={{ marginBottom: 28 }}>
              <div
                style={{
                  background: "#faf7f2",
                  color: "#1c2b3a",
                  fontFamily: "'SUIT', sans-serif",
                  fontWeight: 700,
                  fontSize: 15,
                  padding: "10px 14px",
                  borderBottom: "2px solid rgba(0,0,0,0.1)",
                }}
              >
                {label}{" "}
                <span
                  style={{ fontWeight: 400, color: "#8a9ab0", marginLeft: 6 }}
                >
                  {weeks}
                </span>
              </div>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  fontSize: 13,
                  tableLayout: "fixed",
                }}
              >
                <colgroup>
                  <col style={{ width: 44 }} />
                  <col style={{ width: 88 }} />
                  <col />
                </colgroup>
                <thead>
                  <tr style={{ background: "#faf7f2" }}>
                    <th
                      style={{
                        padding: "7px 8px",
                        color: "#8a9ab0",
                        fontWeight: 600,
                        textAlign: "center",
                        whiteSpace: "nowrap",
                        borderBottom: "1px solid rgba(0,0,0,0.08)",
                        borderRight: "1px solid rgba(0,0,0,0.05)",
                      }}
                    >
                      주차
                    </th>
                    <th
                      style={{
                        padding: "7px 10px",
                        color: "#8a9ab0",
                        fontWeight: 600,
                        textAlign: "left",
                        borderBottom: "1px solid rgba(0,0,0,0.08)",
                        borderRight: "1px solid rgba(0,0,0,0.05)",
                      }}
                    >
                      날짜
                    </th>
                    <th
                      style={{
                        padding: "7px 10px",
                        color: "#8a9ab0",
                        fontWeight: 600,
                        textAlign: "left",
                        borderBottom: "1px solid rgba(0,0,0,0.08)",
                      }}
                    >
                      일정
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, i) => (
                    <tr
                      key={i}
                      style={{ background: i % 2 === 0 ? "#fff" : "#fdfcfa" }}
                    >
                      <td
                        data-edu-week={row.week ? row.date : undefined}
                        style={{
                          padding: "8px 10px",
                          borderBottom: "1px solid rgba(0,0,0,0.05)",
                          borderRight: "1px solid rgba(0,0,0,0.05)",
                          borderLeft: "3px solid transparent",
                          textAlign: "center",
                          color: "#8a9ab0",
                          fontWeight: 700,
                          fontVariantNumeric: "tabular-nums",
                        }}
                      >
                        {row.week ?? "—"}
                      </td>
                      <td
                        style={{
                          padding: "8px 10px",
                          borderBottom: "1px solid rgba(0,0,0,0.05)",
                          borderRight: "1px solid rgba(0,0,0,0.05)",
                          color: "#4a5f75",
                          whiteSpace: "nowrap",
                          fontVariantNumeric: "tabular-nums",
                        }}
                      >
                        {row.date}
                      </td>
                      <td
                        style={{
                          padding: "8px 10px",
                          borderBottom: "1px solid rgba(0,0,0,0.05)",
                          lineHeight: 1.4,
                        }}
                      >
                        {row.event
                          .split("\n")
                          .map((l, j) => renderEventLine(l, row.type, j))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>
        {/* current-week highlight, computed in the visitor's browser (static build
            would otherwise freeze it to the deploy date) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){function apply(){var now=new Date();document.querySelectorAll('[data-edu-week]').forEach(function(w){var m=(w.getAttribute('data-edu-week')||'').match(/(\\d+)월\\s*(\\d+)일/);if(!m)return;var d=new Date(2027,parseInt(m[1])-1,parseInt(m[2]));var diff=(d-now)/86400000;var cur=diff>=-6&&diff<=0;var dd=w.nextElementSibling,e=dd&&dd.nextElementSibling,t=cur?'rgba(146,120,214,0.08)':'';[w,dd,e].forEach(function(c){if(c)c.style.background=t;});w.style.borderLeft=cur?'3px solid #9278d6':'3px solid transparent';w.style.color=cur?'#7c5ecf':'#8a9ab0';});}if(document.readyState!=='loading')apply();else document.addEventListener('DOMContentLoaded',apply);document.addEventListener('astro:page-load',apply);})();`,
          }}
        />
      </section>
    </>
  );
}
