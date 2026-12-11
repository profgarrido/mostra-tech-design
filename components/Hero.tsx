
"use client";

function HeroArtwork() {
  return (
    <svg
      viewBox="0 0 480 420"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto select-none"
      aria-hidden="true"
    >
      {/* Elemento radial */}
      <g transform="translate(102 65)">
        {Array.from({ length: 6 }, (_, i) => (
          <line
            key={i}
            x1="0"
            y1="-43"
            x2="0"
            y2="43"
            stroke="#210A8C"
            strokeWidth="12"
            transform={`rotate(${i * 30})`}
          />
        ))}
      </g>

      {/* Linha orgânica */}
      <path
        d="M12 105 C45 145 55 76 86 110 S129 113 152 90"
        fill="none"
        stroke="#210A8C"
        strokeWidth="9"
        strokeLinecap="round"
      />

      {/* Módulo de código binário */}
      <path
        d="M190 10 H250 V130 H190 A60 60 0 0 1 190 10Z"
        fill="#FF6002"
      />

      {["1 1 0 0", "0 1 1 0", "1 0 0 0", "1 1 1 0", "0 0 0 1"].map(
        (line, index) => (
          <text
            key={index}
            x="199"
            y={31 + index * 21}
            textAnchor="middle"
            fill="#FBFAE6"
            fontSize="12"
            fontFamily="monospace"
            letterSpacing="3"
            opacity={index % 2 === 0 ? 0.9 : 0.45}
          >
            {line}
          </text>
        )
      )}

      {/* Módulo de tipografia */}
      <path
        d="M250 130 V70 A60 60 0 0 1 370 70 V130Z"
        fill="#A00072"
      />

      <text
        x="310"
        y="99"
        textAnchor="middle"
        fontSize="70"
        fontWeight="800"
        fill="#FFAD00"
      >
        A<tspan fill="#FBFAE6">a</tspan>
      </text>

      {/* Módulo de tecnologia mobile */}
      <rect
        x="370"
        y="10"
        width="110"
        height="240"
        rx="55"
        fill="#FF6002"
      />

      <path
        d="M379 40 C420 104 474 5 441 27
           S431 94 480 111"
        fill="none"
        stroke="#FFAD00"
        strokeWidth="9"
        strokeLinecap="round"
      />

      {/* Smartphone */}
      <g transform="rotate(-5 425 145)">
        <rect
          x="397"
          y="78"
          width="56"
          height="119"
          rx="11"
          fill="#FBFAE6"
          stroke="#202020"
          strokeWidth="3"
        />

        <rect
          x="414"
          y="85"
          width="22"
          height="4"
          rx="2"
          fill="#202020"
        />

        {/* Cubo tridimensional */}
        <path
          d="M425 111 L444 122 L425 133 L406 122Z"
          fill="#B8B19F"
        />

        <path
          d="M406 122 L425 133 V156 L406 145Z"
          fill="#797970"
        />

        <path
          d="M425 133 L444 122 V145 L425 156Z"
          fill="#D7D5C9"
        />
      </g>

      <path
        d="M378 221 Q424 191 472 221"
        fill="none"
        stroke="#A00072"
        strokeWidth="15"
      />

      {/* Módulo de percepção visual */}
      <path
        d="M190 130 H250 V250 H190 A60 60 0 0 1 190 130Z"
        fill="#FBFAE6"
      />

      <ellipse
        cx="191"
        cy="190"
        rx="46"
        ry="27"
        fill="none"
        stroke="#202020"
        strokeWidth="4"
      />

      <circle cx="191" cy="190" r="23" fill="#FF6002" />
      <circle cx="191" cy="190" r="15" fill="#202020" />
      <circle cx="183" cy="181" r="7" fill="#FBFAE6" />

      {/* Módulo de criatividade */}
      <rect
        x="250"
        y="130"
        width="120"
        height="120"
        fill="#210A8C"
      />

      <g
        className="motion-safe:animate-[spin_40s_linear_infinite]"
        style={{ transformOrigin: "310px 190px" }}
      >
        {Array.from({ length: 4 }, (_, i) => (
          <line
            key={i}
            x1="310"
            y1="158"
            x2="310"
            y2="222"
            stroke="#FFAD00"
            strokeWidth="10"
            strokeLinecap="round"
            transform={`rotate(${i * 45} 310 190)`}
          />
        ))}
      </g>

      {/* Módulo de investigação */}
      <rect
        x="10"
        y="250"
        width="240"
        height="120"
        rx="60"
        fill="#FFAD00"
      />

      <path
        d="M10 320 C100 229 65 266 57 283
           S80 350 169 284"
        fill="none"
        stroke="#451383"
        strokeWidth="9"
        strokeLinecap="round"
      />

      {/* Lupa */}
      <g>
        <circle
          cx="156"
          cy="295"
          r="30"
          fill="#FFAD00"
          stroke="#202020"
          strokeWidth="4"
        />

        <circle
          cx="156"
          cy="295"
          r="24"
          fill="#FBFAE6"
          stroke="#202020"
          strokeWidth="2"
        />

        <circle
          cx="149"
          cy="287"
          r="9"
          fill="#FFFFFF"
        />

        <path
          d="M178 318 L211 351"
          stroke="#202020"
          strokeWidth="13"
          strokeLinecap="round"
        />
      </g>

      {/* Módulo de geometria */}
      <path
        d="M250 250 H310 A60 60 0 1 1 250 310Z"
        fill="#FBFAE6"
      />

      <path
        d="M274 335 L307 273 L345 316 L330 335Z"
        fill="#FF6002"
      />

      <path
        d="M307 273 L330 335 L345 316Z"
        fill="#E93800"
      />

      {/* Módulo de inovação */}
      <circle
        cx="425"
        cy="310"
        r="55"
        fill="#FF6002"
      />

      <circle
        cx="425"
        cy="299"
        r="36"
        fill="#FFAD00"
        stroke="#FBFAE6"
        strokeWidth="3"
      />

      {/* Filamento da lâmpada */}
      <path
        d="M414 326 V311
           C393 292 413 289 416 300
           S432 310 438 296
           S451 303 433 313 V326"
        fill="none"
        stroke="#FBFAE6"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* Base da lâmpada */}
      <path
        d="M414 337 L435 329
           M414 345 L435 337
           M414 353 L435 345"
        fill="none"
        stroke="#202020"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="relative isolate min-h-[80vh] flex items-center overflow-hidden bg-[#202020]">

      {/* Textura de grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #ffffff 1px, transparent 1px),
            linear-gradient(to bottom, #ffffff 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
      />

      {/* Iluminação ambiente */}
      <div className="absolute -top-48 -right-48 w-[600px] h-[600px] bg-[#A00072]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="absolute -bottom-64 -left-48 w-[500px] h-[500px] bg-[#FF6002]/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Elemento orgânico decorativo */}
      <svg
        viewBox="0 0 350 400"
        aria-hidden="true"
        className="absolute -bottom-32 -right-24 w-[300px] lg:w-[420px] opacity-50 pointer-events-none"
      >
        <defs>
          <linearGradient
            id="heroRibbon"
            x1="0%"
            y1="100%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#451383" />
            <stop offset="55%" stopColor="#A00072" />
            <stop offset="100%" stopColor="#FF6002" />
          </linearGradient>
        </defs>

        <path
          d="M390 40
             C110 -40 40 180 175 190
             C280 198 191 55 100 115
             C-10 200 94 240 225 270
             C325 300 290 380 235 420"
          fill="none"
          stroke="url(#heroRibbon)"
          strokeWidth="22"
          strokeLinecap="round"
        />
      </svg>

      {/* Conteúdo principal */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 pt-0 pb-12 lg:pt-8 lg:pb-16">

        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] items-center gap-8 lg:gap-6">

          {/* Coluna de conteúdo */}
          <div className="relative z-10">

            {/* Identificação institucional */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-[#FF6002]/30 bg-[#FF6002]/10 mb-4">

              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[#FF6002] opacity-60 motion-safe:animate-ping" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF6002]" />
              </span>

              <span className="text-[#FF8539] text-[10px] sm:text-xs font-semibold tracking-[0.18em] uppercase">
                CESAR School · 2026.2
              </span>

            </div>

            {/* Identidade tipográfica */}
            <h1 className="tracking-tighter">

              <span className="block text-[#FBFAE6] font-light text-5xl sm:text-6xl lg:text-7xl leading-tight">
                mostra
                <span className="text-[#9637DF]">_</span>
              </span>

              <span className="block whitespace-nowrap text-[clamp(2.1rem,7.5vw,4.6rem)] lg:text-[clamp(2.1rem,5.1vw,4.6rem)] font-black leading-[1.1] text-[#FBFAE6]">
                <span className="text-[#FF6002]">
                  {"</"}
                </span>

                techdesign

                <span className="text-[#FFAD00]">
                  {">"}
                </span>
              </span>

              <span className="block text-[#FF6002] font-medium text-3xl sm:text-4xl tracking-wide mt-1">
                2026.2
              </span>

            </h1>

            {/* Descrição */}
            <div className="max-w-xl mt-5 space-y-2">

              <p className="text-white/90 text-base sm:text-lg leading-relaxed">
                Conheça os projetos desenvolvidos pelos
                estudantes dos cursos de Graduação da
                CESAR School.
              </p>

              <p className="text-white/60 text-sm sm:text-base leading-relaxed">
                Veja como inovação, arte, tecnologia e cultura
                se conectam em projetos que propõem soluções
                para diferentes públicos e contextos. Conheça
                as mentes criativas da CESAR School e suas
                visões para o presente e o futuro.
              </p>

            </div>

            {/* Informações do evento */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-5 mb-5 text-sm font-medium text-[#FBFAE6]">

              <div className="flex items-center gap-2">

                <svg
                  className="w-5 h-5 text-[#FFAD00]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <rect
                    x="3"
                    y="5"
                    width="18"
                    height="16"
                    rx="2"
                    strokeWidth="1.7"
                  />
                  <path
                    d="M16 3v4M8 3v4M3 10h18"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />
                </svg>

                <time dateTime="2026-12-12">
                  12 de dezembro
                </time>

              </div>

              <div className="flex items-center gap-2">

                <svg
                  className="w-5 h-5 text-[#FFAD00]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="9"
                    strokeWidth="1.7"
                  />
                  <path
                    d="M12 7v5l3 2"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />
                </svg>

                <span>13h às 17h</span>

              </div>

              <div className="flex items-center gap-2">

                <svg
                  className="w-5 h-5 text-[#FFAD00]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z"
                    strokeWidth="1.7"
                    strokeLinejoin="round"
                  />
                  <circle
                    cx="12"
                    cy="10"
                    r="2.5"
                    strokeWidth="1.7"
                  />
                </svg>

                <span>Prédio Brum</span>

              </div>
            </div>

            {/* Botões */}
            <div className="flex flex-col sm:flex-row gap-3">

              <a
                href="#exposicoes"
                className="group inline-flex items-center justify-center gap-3 bg-[#FF6002] hover:bg-[#FF8539] text-[#202020] font-bold px-7 py-3 rounded-full text-sm sm:text-base transition-all duration-200 motion-safe:hover:-translate-y-1 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFAD00]"
              >
                Ver exposições

                <svg
                  className="w-4 h-4 transition-transform group-hover:translate-y-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 9l6 6 6-6"
                  />
                </svg>
              </a>

              <a
                href="#programacao"
                className="inline-flex items-center justify-center gap-2 border border-[#FBFAE6]/30 hover:border-[#FFAD00] hover:text-[#FFAD00] text-[#FBFAE6] font-semibold px-7 py-3 rounded-full text-sm sm:text-base transition-all duration-200 hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFAD00]"
              >
                Programação do evento
              </a>

            </div>
          </div>

          {/* Coluna de elementos gráficos */}
          <div className="relative w-full max-w-[520px] mx-auto lg:mx-0">

            <div className="absolute inset-10 bg-[#FF6002]/5 rounded-full blur-3xl pointer-events-none" />

            <div className="relative motion-safe:transition-transform motion-safe:duration-700 motion-safe:hover:-translate-y-2">
              <HeroArtwork />
            </div>

          </div>

        </div>
      </div>

      {/* Transição para a próxima seção */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#FBFAE6] to-transparent pointer-events-none"
      />

    </section>
  );
}
