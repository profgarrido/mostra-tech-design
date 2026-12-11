import { ImageResponse } from "next/og";

export const alt = "Mostra Tech Design 2026.2 · CESAR School";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          backgroundColor: "#202020",
          color: "#FBFAE6",
          display: "flex",
          flexDirection: "column",
          height: "100%",
          justifyContent: "space-between",
          overflow: "hidden",
          padding: "58px 72px",
          position: "relative",
          width: "100%",
        }}
      >
        <div
          style={{
            backgroundColor: "#A00072",
            borderRadius: "999px",
            height: "500px",
            opacity: 0.2,
            position: "absolute",
            right: "-180px",
            top: "-250px",
            width: "500px",
          }}
        />
        <div
          style={{
            backgroundColor: "#FF6002",
            borderRadius: "999px",
            bottom: "-230px",
            height: "430px",
            opacity: 0.18,
            position: "absolute",
            right: "270px",
            width: "430px",
          }}
        />

        <div
          style={{
            alignItems: "center",
            display: "flex",
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: "3px",
            textTransform: "uppercase",
          }}
        >
          <div
            style={{
              backgroundColor: "#FF6002",
              borderRadius: "999px",
              height: "14px",
              marginRight: "14px",
              width: "14px",
            }}
          />
          CESAR School · 2026.2
        </div>

        <div style={{ display: "flex", flexDirection: "column", position: "relative" }}>
          <div
            style={{
              color: "#FBFAE6",
              display: "flex",
              fontSize: 82,
              fontWeight: 300,
              letterSpacing: "-4px",
              lineHeight: 1,
            }}
          >
            mostra<span style={{ color: "#9637DF" }}>_</span>
          </div>
          <div
            style={{
              color: "#FBFAE6",
              display: "flex",
              fontSize: 72,
              fontWeight: 800,
              letterSpacing: "-3px",
              lineHeight: 1.1,
            }}
          >
            <span style={{ color: "#FF6002" }}>{"</"}</span>
            techdesign
            <span style={{ color: "#FFAD00" }}>{">"}</span>
          </div>
          <div
            style={{
              color: "#FF6002",
              display: "flex",
              fontSize: 32,
              fontWeight: 700,
              letterSpacing: "5px",
              marginTop: "18px",
            }}
          >
            PROJETOS QUE CONECTAM
          </div>
        </div>

        <div
          style={{
            alignItems: "center",
            display: "flex",
            fontSize: 24,
            fontWeight: 600,
            gap: "30px",
            position: "relative",
          }}
        >
          <span>12 de dezembro</span>
          <span style={{ color: "#FFAD00" }}>·</span>
          <span>13h às 17h</span>
          <span style={{ color: "#FFAD00" }}>·</span>
          <span>Prédio Brum</span>
        </div>

        <div
          style={{
            alignItems: "center",
            display: "flex",
            height: "250px",
            justifyContent: "center",
            position: "absolute",
            right: "60px",
            top: "190px",
            width: "300px",
          }}
        >
          <div
            style={{
              backgroundColor: "#FF6002",
              borderRadius: "80px 0 0 80px",
              height: "180px",
              position: "absolute",
              right: "170px",
              top: "34px",
              width: "120px",
            }}
          />
          <div
            style={{
              backgroundColor: "#210A8C",
              height: "170px",
              position: "absolute",
              right: "25px",
              top: "68px",
              transform: "rotate(12deg)",
              width: "170px",
            }}
          />
          <div
            style={{
              backgroundColor: "#FFAD00",
              borderRadius: "999px",
              height: "105px",
              position: "absolute",
              right: "62px",
              top: "12px",
              width: "105px",
            }}
          />
          <div
            style={{
              backgroundColor: "#A00072",
              borderRadius: "999px",
              height: "62px",
              position: "absolute",
              right: "0",
              top: "165px",
              width: "62px",
            }}
          />
        </div>
      </div>
    ),
    size,
  );
}
