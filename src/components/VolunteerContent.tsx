import { ExternalLink, Mail } from "lucide-react";
import { H2_STYLE, H3_STYLE } from "../lib/styles";

const TEXT_STYLE = { fontSize: 16, color: "#4a5f75", lineHeight: 1.8 };

const BENEFITS = [
  { label: "점심 식사 제공" },
  {
    label: "봉사 수료증",
    note: "학교 제출, 장학금 지원 증빙서류 등으로 사용할 수 있습니다.",
  },
  {
    label: "장학금",
    note: "성실히 봉사한 학생에게 장학증서와 함께 수여합니다.",
  },
];

const VolunteerContent = () => (
  <section>
    <h1 style={H2_STYLE}>도우미 교사</h1>

    <div style={{ maxWidth: 720 }}>
      <p style={{ ...TEXT_STYLE, marginBottom: 36 }}>
        도우미 교사는 담임 교사와 함께 아이들을 가르치고 돌보는 보조 교사입니다.
        수업 시간에는 담임 선생님을 도와 수업을 보조하고, 놀이터 등 교실
        밖에서는 아이들이 다치지 않도록 안전을 책임집니다.
      </p>

      <div style={{ marginBottom: 28 }}>
        <h2 style={{ ...H3_STYLE, marginBottom: 8 }}>혜택</h2>
        <ul className="list-disc" style={{ ...TEXT_STYLE, paddingLeft: 20 }}>
          {BENEFITS.map(({ label, note }) => (
            <li key={label}>{note ? `${label}: ${note}` : label}</li>
          ))}
        </ul>
        <div
          className="rounded-2xl flex items-start gap-3"
          style={{
            background: "#fff8ec",
            border: "1px solid rgba(212,170,80,0.25)",
            padding: "16px 20px",
            marginTop: 16,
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
            수료증과 장학금은 1년간 결석이 총 5회 미만인 경우에만 해당됩니다.
            <br />
            현지 학교 캠프나 행사, 또는 가족 장례식으로 빠진 날은 증빙된 경우
            결석에서 제외됩니다.
          </p>
        </div>
      </div>

      <div style={{ marginBottom: 28 }}>
        <h2 style={{ ...H3_STYLE, marginBottom: 8 }}>지원 자격</h2>
        <p style={TEXT_STYLE}>
          현지 학교 Year 11부터 지원할 수 있으며, 만 18세 미만은 보호자 동의가
          필요합니다.
        </p>
      </div>

      <div style={{ marginBottom: 28 }}>
        <h2 style={{ ...H3_STYLE, marginBottom: 8 }}>지원 방법</h2>
        <p style={TEXT_STYLE}>
          온라인 지원서에서 참여할 수 있는 텀과 희망 반을 골라주시면 선발된 분께
          연락드립니다.
        </p>
      </div>
    </div>

    <a
      href="https://hub.nzsok.school.nz/volunteer-apply"
      target="_blank"
      rel="noopener noreferrer"
      className="btn-primary inline-flex items-center gap-2 no-underline"
    >
      도우미 지원서 작성 <ExternalLink size={14} />
    </a>

    <h2 style={{ ...H3_STYLE, marginTop: 48, marginBottom: 12 }}>지원 문의</h2>
    <div
      className="rounded-2xl enrol-contact-card"
      style={{
        background: "#faf7f2",
        border: "1px solid rgba(0,0,0,0.07)",
        maxWidth: 720,
      }}
    >
      <div className="enrol-contact-person">
        <p style={{ fontSize: 14, color: "#8a9ab0", marginBottom: 4 }}>교장</p>
        <p style={{ fontSize: 20, fontWeight: 700, color: "#1c2b3a" }}>
          김현정
        </p>
      </div>

      <div className="enrol-contact-divider" />

      <div className="enrol-contact-links">
        <a
          href="mailto:hjkim@nzsok.school.nz"
          className="no-underline flex items-center gap-3"
          style={{ color: "#1c2b3a" }}
        >
          <Mail size={16} style={{ color: "#8a9ab0", flexShrink: 0 }} />
          <span style={{ fontSize: 16, fontWeight: 600 }}>
            hjkim@nzsok.school.nz
          </span>
        </a>
      </div>
    </div>
  </section>
);

export default VolunteerContent;
