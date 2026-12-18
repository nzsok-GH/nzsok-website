import { ExternalLink } from "lucide-react";
import ContactSignature from "./ContactSignature";
import {
  H2_STYLE,
  H3_STYLE,
  EYEBROW_STYLE,
  SECTION_GAP,
  SCROLL_MARGIN_TOP,
} from "../lib/styles";

const GRADES = [
  { school: "다람쥐반", local: "만 4세 (유치원)" },
  { school: "개나리반", local: "Year 1" },
  { school: "초등부 1학년", local: "Year 2" },
  { school: "초등부 2학년", local: "Year 3" },
  { school: "초등부 3학년", local: "Year 4" },
  { school: "초등부 4학년", local: "Year 5" },
  { school: "초등부 5학년", local: "Year 6" },
  { school: "초등부 6학년", local: "Year 7" },
  { school: "중등부 1학년", local: "Year 8" },
  { school: "중등부 2학년", local: "Year 9" },
  { school: "중등부 3학년", local: "Year 10" },
];

const TUITION_PLANS = [
  { name: "얼리버드", due: "2026년 12월 31일까지 입금", early: true },
  { name: "2027학년도 학비", due: "2027년 1월 1일부터 입금", early: false },
];

type Fee = { amount: string; note?: string };

const TUITION: { label: string; fees: Fee[] }[] = [
  { label: "첫째 자녀", fees: [{ amount: "$450" }, { amount: "$480" }] },
  {
    label: "둘째 자녀",
    fees: [
      { amount: "$430", note: "$20 할인" },
      { amount: "$450", note: "$30 할인" },
    ],
  },
  {
    label: "셋째 자녀",
    fees: [
      { amount: "$225", note: "50% 할인" },
      { amount: "$240", note: "50% 할인" },
    ],
  },
];

const BANK = [
  { label: "계좌명", value: "The NZ School of Korea Charitable Trust" },
  { label: "계좌번호", value: "ANZ 01-0277-0861225-51" },
  {
    label: "레퍼런스",
    value: "학생 이름(영문) / 출생연월",
    example: "예) HongGildong1105",
  },
];

export default function EnrolContent() {
  return (
    <>
      {/* 학년 안내 */}
      <section
        id="grade"
        style={{
          marginBottom: SECTION_GAP,
          scrollMarginTop: SCROLL_MARGIN_TOP,
        }}
      >
        <h2 style={H2_STYLE}>학년 안내</h2>

        <div style={{ overflowX: "auto" }}>
          <table
            style={{
              borderCollapse: "collapse",
              fontSize: 14,
              maxWidth: 480,
              width: "100%",
            }}
          >
            <thead>
              <tr style={{ background: "#faf7f2" }}>
                <th
                  style={{
                    padding: "7px 16px",
                    color: "#8a9ab0",
                    fontWeight: 600,
                    textAlign: "left",
                    borderBottom: "1px solid rgba(0,0,0,0.08)",
                    borderRight: "1px solid rgba(0,0,0,0.05)",
                  }}
                >
                  뉴질랜드 한민족 한글학교
                </th>
                <th
                  style={{
                    padding: "7px 16px",
                    color: "#8a9ab0",
                    fontWeight: 600,
                    textAlign: "left",
                    borderBottom: "1px solid rgba(0,0,0,0.08)",
                  }}
                >
                  뉴질랜드 현지 학교
                </th>
              </tr>
            </thead>
            <tbody>
              {GRADES.map(({ school, local }, i) => (
                <tr
                  key={school}
                  style={{ background: i % 2 === 0 ? "#fff" : "#fdfcfa" }}
                >
                  <td
                    style={{
                      padding: "8px 16px",
                      borderBottom: "1px solid rgba(0,0,0,0.05)",
                      borderRight: "1px solid rgba(0,0,0,0.05)",
                      color: "#1c2b3a",
                      fontWeight: 500,
                    }}
                  >
                    {school}
                  </td>
                  <td
                    style={{
                      padding: "8px 16px",
                      borderBottom: "1px solid rgba(0,0,0,0.05)",
                      color: "#4a5f75",
                    }}
                  >
                    {local}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 등록 절차 */}
      <section
        id="procedure"
        style={{
          marginBottom: SECTION_GAP,
          scrollMarginTop: SCROLL_MARGIN_TOP,
        }}
      >
        <h2 style={H2_STYLE}>등록 절차</h2>

        {/* 2 steps */}
        <div className="enrol-procedure-grid">
          {/* Step 1 — manual to include the CTA button */}
          <div style={{ padding: "4px 0" }}>
            <div
              className="flex items-center justify-center rounded-full"
              style={{
                width: 40,
                height: 40,
                background: "#e8e0f7",
                color: "#9278d6",
                fontSize: 19,
                fontWeight: 700,
                fontFamily: "'SUIT', sans-serif",
                marginBottom: 20,
              }}
            >
              1
            </div>
            <h3 style={{ ...H3_STYLE, marginBottom: 8 }}>입학 원서 제출</h3>
            <p
              style={{
                fontSize: 15,
                color: "#4a5f75",
                lineHeight: 1.7,
                marginBottom: 16,
              }}
            >
              입학 원서를 작성해서 제출해 주세요. 교감 선생님께서 확인 이메일을
              보내드립니다.
            </p>
            <a
              href="https://hub.nzsok.school.nz/apply"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center gap-2 no-underline"
            >
              입학 원서 작성 <ExternalLink size={14} />
            </a>
          </div>

          {/* Step 2 */}
          <div style={{ padding: "4px 0" }}>
            <div
              className="flex items-center justify-center rounded-full"
              style={{
                width: 40,
                height: 40,
                background: "#e8e0f7",
                color: "#9278d6",
                fontSize: 19,
                fontWeight: 700,
                fontFamily: "'SUIT', sans-serif",
                marginBottom: 20,
              }}
            >
              2
            </div>
            <h3 style={{ ...H3_STYLE, marginBottom: 8 }}>학비 납부</h3>
            <p style={{ fontSize: 15, color: "#4a5f75", lineHeight: 1.7 }}>
              학비 입금이 확인되면 2027학년도 등록이 완료됩니다.
            </p>
          </div>
        </div>

        <div
          className="rounded-2xl flex items-start gap-3"
          style={{
            background: "#fff8ec",
            border: "1px solid rgba(212,170,80,0.25)",
            padding: "16px 20px",
          }}
        >
          <span
            style={{
              color: "#c8963a",
              fontWeight: 700,
              fontSize: 15,
              flexShrink: 0,
            }}
          >
            ※
          </span>
          <p
            style={{
              fontSize: 15,
              color: "#6b5000",
              lineHeight: 1.6,
              margin: 0,
            }}
          >
            입학 원서만 제출해서는 등록이 완료되지 않습니다. 학비를 내셔야
            등록이 확정됩니다.
          </p>
        </div>
      </section>

      {/* 학비 */}
      <section
        id="tuition"
        style={{
          marginBottom: SECTION_GAP,
          scrollMarginTop: SCROLL_MARGIN_TOP,
        }}
      >
        <h2 style={H2_STYLE}>학비</h2>

        <p
          style={{
            fontSize: 16,
            color: "#4a5f75",
            lineHeight: 1.7,
            marginBottom: 24,
          }}
        >
          입금 시기에 따라 얼리버드 학비 또는 2027학년도 학비가 적용됩니다.{" "}
          <span style={{ fontSize: 14, color: "#8a9ab0" }}>(1년 기준)</span>
        </p>

        {/* 얼리버드 vs 2027학년도 + 다자녀 할인 */}
        <div
          className="enrol-tuition-card rounded-2xl"
          style={{
            background: "#e8e0f7",
            border: "1px solid rgba(146,120,214,0.15)",
          }}
        >
          <table className="enrol-tuition-table">
            <thead>
              <tr>
                <th scope="col">
                  <span className="sr-only">구분</span>
                </th>
                {TUITION_PLANS.map(({ name, due, early }) => (
                  <th key={name} scope="col">
                    <span
                      className="enrol-tuition-plan"
                      style={{ color: early ? "#7a62c0" : "#1c2b3a" }}
                    >
                      {name}
                    </span>
                    <span
                      className="enrol-tuition-due"
                      style={{ color: early ? "#7a62c0" : "#4a5f75" }}
                    >
                      {due}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {TUITION.map(({ label, fees }) => (
                <tr key={label}>
                  <th
                    scope="row"
                    style={{ fontSize: 15, fontWeight: 400, color: "#4a5f75" }}
                  >
                    {label}
                  </th>
                  {fees.map(({ amount, note }, i) => (
                    <td key={TUITION_PLANS[i].name}>
                      <div className="enrol-tuition-fee">
                        {note && (
                          <span
                            style={{
                              fontSize: 12,
                              color: "#9278d6",
                              background: "rgba(146,120,214,0.12)",
                              padding: "2px 7px",
                              borderRadius: 999,
                            }}
                          >
                            {note}
                          </span>
                        )}
                        <span
                          className="enrol-tuition-amount"
                          style={{
                            color: TUITION_PLANS[i].early
                              ? "#7a62c0"
                              : "#1c2b3a",
                          }}
                        >
                          {amount}
                        </span>
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 학비 납부 */}
        <div style={{ padding: "4px 0", marginTop: 36 }}>
          <p style={{ ...EYEBROW_STYLE, marginBottom: 16 }}>학비 납부</p>
          {BANK.map(({ label, value, example }) => (
            <div
              key={label}
              className="flex items-baseline gap-6"
              style={{ paddingBlock: 8 }}
            >
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: "#8a9ab0",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  flexShrink: 0,
                  width: 72,
                }}
              >
                {label}
              </span>
              <span style={{ fontSize: 16, color: "#1c2b3a" }}>
                {value}
                {example && (
                  <span className="bank-example" style={{ color: "#8a9ab0" }}>
                    {example}
                  </span>
                )}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 문의하기 */}
      <section
        id="contact"
        style={{
          marginBottom: SECTION_GAP,
          scrollMarginTop: SCROLL_MARGIN_TOP,
        }}
      >
        <h2 style={H2_STYLE}>입학 문의</h2>

        <ContactSignature
          name="장우리"
          role="교감"
          phone="021 391 106"
          email="wrjang@nzsok.school.nz"
        />
      </section>
    </>
  );
}
