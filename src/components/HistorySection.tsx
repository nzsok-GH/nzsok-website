import type { CSSProperties } from "react";
import { H2_STYLE, SECTION_GAP } from "../lib/styles";

const HISTORY = [
  {
    date: "1997년 8월 23일",
    title: "학교 설립 · 이사장 임충선",
    body: "",
  },
  {
    date: "1997년 10월 18일",
    title: "개교 · 제1대 윤홍기 교장 취임 · 김진미 교감 취임",
    body: "Ponsonby Intermediate School",
  },
  {
    date: "1999년 1월 30일",
    title: "학교 이전",
    body: "St. Mary's School",
  },
  { date: "2001년 1월", title: "김종연 교감 취임", body: "" },
  { date: "2004년 10월", title: "조상철 중등교감 취임", body: "" },
  { date: "2005년 1월", title: "이명점 교감 취임", body: "" },
  { date: "2007년 2월", title: "전임례 교감 취임", body: "" },
  {
    date: "2008년 2월",
    title: "제2대 전임례 교장 취임 · 김종연 중등부 교감 · 김진미 초등부 교감",
    body: "",
  },
  { date: "2008년 5월", title: "유승재 이사회 의장 취임", body: "" },
  { date: "2009년 2월", title: "외국인 한국어반 개설", body: "" },
  { date: "2010년 10월", title: "교가 제정", body: "" },
  { date: "2011년 4월", title: "제3대 김종연 교장 취임", body: "" },
  { date: "2013년 1월", title: "박은경 이사 취임", body: "" },
  { date: "2014년 2월", title: "김난희 교감 취임", body: "" },
  { date: "2014년 8월", title: "Stuart Johns 이사 취임", body: "" },
  { date: "2017년 2월", title: "제4대 정은영 교장 취임", body: "" },
  {
    date: "2017년 9월",
    title: "개교 20주년 예술제",
    body: "Rosmini College",
  },
  {
    date: "2018년 2월",
    title: "학교 이전",
    body: "Sherwood School",
  },
  { date: "2018년 7월", title: "김미경 중등교감 취임", body: "" },
  { date: "2018년 9월", title: "정창민 이사 취임", body: "" },
  {
    date: "2019년 12월 7일",
    title: "제5대 김난희 교장 취임 · 김미경 교감 · 정한진 교감 취임",
    body: "",
  },
  {
    date: "2023년 2월",
    title: "김정근 이사회 의장 취임 · 장우리 교감 취임",
    body: "",
  },
  {
    date: "2023년 10월",
    title: "김현정 교감 취임",
    body: "",
  },
  {
    date: "2023년 12월 9일",
    title: "제6대 김현정 교장 취임",
    body: "",
  },
  {
    date: "2026년 2월",
    title: "노재회 이사회 의장 취임",
    body: "",
  },
  {
    date: "2026년 9월",
    title: "홍성룡 이사 취임",
    body: "",
  },
];

const TRACK_STYLE: CSSProperties = {
  position: "absolute",
  top: 12,
  left: 4.25,
  width: 1.5,
  background: "rgba(44,82,130,0.18)",
};

const HistorySection = () => (
  <section id="history" style={{ marginBottom: SECTION_GAP }}>
    <h2 style={H2_STYLE}>연혁</h2>

    <ol style={{ listStyle: "none", margin: 0, padding: 0 }}>
      {HISTORY.map((item, i) => (
        <li
          key={item.date}
          style={{
            display: "grid",
            gridTemplateColumns: "112px 1fr",
            columnGap: 20,
          }}
        >
          {/* date */}
          <p
            style={{
              fontSize: 13,
              fontWeight: 700,
              color: "#9278d6",
              letterSpacing: "0.04em",
              lineHeight: "24px",
              whiteSpace: "nowrap",
            }}
          >
            {item.date}
          </p>

          <div
            style={{
              position: "relative",
              paddingLeft: 28,
              paddingBottom: i < HISTORY.length - 1 ? 24 : 0,
            }}
          >
            {/* track line — the last one trails off past its dot: history is ongoing */}
            <div
              style={
                i < HISTORY.length - 1
                  ? { ...TRACK_STYLE, bottom: -12 }
                  : {
                      ...TRACK_STYLE,
                      height: 40,
                      background:
                        "linear-gradient(rgba(44,82,130,0.18), transparent)",
                    }
              }
            />
            {/* dot — centred on the first line of the title */}
            <div
              style={{
                position: "absolute",
                top: 7,
                left: 0,
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: "#9278d6",
                border: "2px solid #fdfcfa",
                outline: "2px solid rgba(146,120,214,0.25)",
              }}
            />
            {/* title */}
            <p
              style={{
                fontSize: 15,
                color: "#1c2b3a",
                lineHeight: "24px",
              }}
            >
              {item.title}
            </p>
            {/* body */}
            {item.body && (
              <p
                style={{
                  fontSize: 13,
                  color: "#8a9ab0",
                  lineHeight: 1.6,
                  marginTop: 2,
                }}
              >
                {item.body}
              </p>
            )}
          </div>
        </li>
      ))}
    </ol>
  </section>
);

export default HistorySection;
