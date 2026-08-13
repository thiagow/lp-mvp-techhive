'use client';

import React from 'react';
import { handleCtaRedirect } from '@/utils/navigation';

export default function Hero() {
  return (
    <section
      className="hero relative overflow-hidden"
      style={{
        backgroundColor: '#0B0F19',
        minHeight: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        paddingTop: '64px', /* Altura do Navbar */
      }}
    >
      {/* Background image — background-header.jpg */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: "url('/background-header.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          opacity: 0.72,
        }}
      />

      {/* Overlay escuro para legibilidade */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(11,15,25,0.62) 0%, rgba(11,15,25,0.34) 40%, rgba(11,15,25,0.50) 100%)',
        }}
      />

      <div
        className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8"
        style={{ paddingTop: 'clamp(48px, 10vw, 104px)', paddingBottom: 'clamp(40px, 8vw, 88px)' }}
      >
        <div className="max-w-3xl mx-auto text-center">

          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 text-[11px] font-semibold tracking-[0.2em] uppercase"
            style={{
              borderRadius: '999px',
              border: '1px solid rgba(0,160,255,0.35)',
              backgroundColor: 'rgba(0,160,255,0.08)',
              color: 'rgba(0,200,255,0.90)',
              backdropFilter: 'blur(6px)',
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                backgroundColor: '#00A0FF',
                display: 'inline-block',
                boxShadow: '0 0 6px #00A0FF',
              }}
            />
            VIBE CODING STUDIO | TECH HIVE
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                backgroundColor: '#00A0FF',
                display: 'inline-block',
                boxShadow: '0 0 6px #00A0FF',
              }}
            />
          </div>

          {/* Headline — benefício/resultado em destaque */}
          <div className="relative" style={{ marginBottom: '1.5rem' }}>
            {/* Halo escuro para separar o texto do padrão de fundo */}
            <div
              aria-hidden="true"
              className="absolute pointer-events-none"
              style={{
                inset: '-15% -8%',
                background: 'radial-gradient(60% 75% at 50% 50%, rgba(2,4,10,0.65) 0%, rgba(2,4,10,0) 72%)',
                filter: 'blur(18px)',
                zIndex: -1,
              }}
            />
            <h1 className="font-extrabold tracking-tight text-balance">
              <span
                style={{
                  fontSize: 'clamp(2.5rem, 6vw, 4.25rem)',
                  lineHeight: 1.08,
                  background: 'linear-gradient(90deg, #4C8DFF 0%, #22C0FF 55%, #A78BFA 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  filter: 'drop-shadow(0 4px 18px rgba(0,0,0,0.55))',
                }}
              >
                Sua ideia vira sistema rodando em até 10 dias úteis.
              </span>
            </h1>
          </div>

          {/* Cápsula de oferta — preço + preço fixo/escopo travado */}
          <div
            className="inline-flex flex-col sm:flex-row items-center mb-6 px-6 py-4 sm:py-3.5"
            style={{
              borderRadius: '24px',
              border: '1px solid rgba(0,160,255,0.30)',
              backgroundColor: 'rgba(0,160,255,0.06)',
              backdropFilter: 'blur(6px)',
            }}
          >
            <span
              className="font-bold text-white"
              style={{ fontSize: 'clamp(1.35rem, 2.8vw, 1.75rem)', lineHeight: 1.2, whiteSpace: 'nowrap' }}
            >
              A partir de R$ 1.990
            </span>
            <span
              aria-hidden="true"
              style={{ backgroundColor: 'rgba(0,160,255,0.35)' }}
              className="w-10 h-px my-3 sm:my-0 sm:w-px sm:h-5 sm:mx-4"
            />
            <span
              className="flex items-start gap-1.5 font-semibold uppercase tracking-[0.06em] text-center sm:text-left"
              style={{ fontSize: '0.78rem', color: 'rgba(150,220,255,0.95)', maxWidth: 240 }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 2 }}>
                <rect x="4" y="11" width="16" height="9" rx="2" />
                <path d="M8 11V7a4 4 0 0 1 8 0v4" />
              </svg>
              Preço fixo · Escopo travado em contrato
            </span>
          </div>

          {/* Subheadline */}
          <p
            className="font-normal leading-relaxed block"
            style={{
              fontSize: '1.05rem',
              color: 'rgba(220,230,255,0.85)',
              maxWidth: '560px',
              margin: '0 auto 2rem',
            }}
          >
            Receba sua proposta comercial detalhada em até 24 horas — sem reuniões intermináveis.
          </p>

          {/* CTA Button */}
          <div className="flex flex-col items-center mb-10">
            <button
              onClick={() => handleCtaRedirect('hero_primary_cta')}
              className="btn-primary group inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              GARANTIR PROPOSTA COM PREÇO FIXO
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-transform duration-200 group-hover:translate-x-1"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
            <p className="microcopy">Escopo técnico e comercial em até 24h, sem compromisso.</p>
          </div>

          {/* Trust Items — 3 colunas com ícones */}
          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-12"
            style={{ color: 'rgba(190,210,240,0.80)', fontSize: '0.82rem' }}
          >
            {/* Item 1 — 24 anos */}
            <div className="flex items-center gap-3 text-left">
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: '50%',
                  border: '1.5px solid rgba(0,160,255,0.4)',
                  backgroundColor: 'rgba(0,160,255,0.10)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00A0FF" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
              </div>
              <div>
                <div style={{ fontWeight: 700, color: 'rgba(220,235,255,0.95)', lineHeight: 1.35 }}>24 anos entregando</div>
                <div style={{ lineHeight: 1.35 }}>sistemas críticos</div>
              </div>
            </div>

            {/* Item 2 — Arquitetura */}
            <div className="flex items-center gap-3 text-left">
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: '50%',
                  border: '1.5px solid rgba(0,160,255,0.4)',
                  backgroundColor: 'rgba(0,160,255,0.10)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00A0FF" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <path d="M3 9h18M9 21V9" />
                </svg>
              </div>
              <div>
                <div style={{ fontWeight: 700, color: 'rgba(220,235,255,0.95)', lineHeight: 1.35 }}>Arquitetura sênior</div>
                <div style={{ lineHeight: 1.35 }}>em cada projeto</div>
              </div>
            </div>

            {/* Item 3 — Código */}
            <div className="flex items-center gap-3 text-left">
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: '50%',
                  border: '1.5px solid rgba(0,160,255,0.4)',
                  backgroundColor: 'rgba(0,160,255,0.10)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00A0FF" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                </svg>
              </div>
              <div>
                <div style={{ fontWeight: 700, color: 'rgba(220,235,255,0.95)', lineHeight: 1.35 }}>Código 100% seu</div>
                <div style={{ lineHeight: 1.35 }}>na entrega</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
