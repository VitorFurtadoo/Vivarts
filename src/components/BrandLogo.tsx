/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';

interface BrandLogoProps {
  className?: string; // Responsive sizing
  showSlogan?: boolean;
}

export default function BrandLogo({ className = "w-72 h-auto", showSlogan = true }: BrandLogoProps) {
  return (
    <div className={`flex flex-col items-center justify-center select-none ${className}`}>
      <svg
        viewBox="0 0 350 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
      >
        {/* Definitions for gradients and drop shadows */}
        <defs>
          {/* Sunrise gradient */}
          <linearGradient id="sunGradient" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#FBCCA4" />
            <stop offset="100%" stopColor="#F9DFB8" />
          </linearGradient>

          {/* Butterfly wings gradients */}
          <linearGradient id="butterflyBlue" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4FB3CD" />
            <stop offset="100%" stopColor="#C4ECF5" />
          </linearGradient>
          <linearGradient id="butterflyPink" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E599AC" />
            <stop offset="100%" stopColor="#F8D3DC" />
          </linearGradient>

          {/* Flowers gradient */}
          <linearGradient id="flowerPink" x1="0.3" y1="0" x2="0.7" y2="1">
            <stop offset="0%" stopColor="#F3B3B9" />
            <stop offset="100%" stopColor="#EC959C" />
          </linearGradient>
        </defs>

        {/* 1. DECORATIVE LEAVES & FLOWER BOUQUET (Right side & sweeping down) */}
        <g id="flower-foliage-group" opacity="0.95">
          {/* Eucalyptus Leaf stems sweeping down to left */}
          <path
            d="M 280 180 C 290 220, 275 260, 210 280 C 170 292, 130 286, 120 283"
            stroke="#879C81"
            strokeWidth="1.25"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 290 190 C 295 240, 260 270, 200 285 C 160 295, 125 288, 115 285"
            stroke="#92A98B"
            strokeWidth="1"
            strokeLinecap="round"
            fill="none"
          />

          {/* Soft green eucalyptus leaves (layered along the stems) */}
          <path d="M 285 245 C 275 255, 255 260, 258 270 C 265 268, 285 258, 288 250 Z" fill="#9FB599" opacity="0.85" />
          <path d="M 245 265 C 230 270, 215 272, 218 281 C 228 278, 246 273, 248 268 Z" fill="#8EA588" opacity="0.9" />
          <path d="M 205 278 C 185 282, 175 283, 179 289 C 189 287, 203 283, 207 280 Z" fill="#9AB194" opacity="0.8" />
          <path d="M 160 285 C 145 287, 135 287, 137 292 C 145 291, 158 288, 161 286 Z" fill="#A8BF9F" opacity="0.75" />

          {/* Eucalyptus small side branches pointing up right */}
          <path d="M 290 200 C 310 180, 320 155, 325 140" stroke="#879C81" strokeWidth="1.25" strokeLinecap="round" fill="none" />
          <path d="M 315 170 C 322 173, 335 170, 332 162 C 322 162, 315 167, 315 170 Z" fill="#8EA588" opacity="0.85" />
          <path d="M 305 185 C 315 187, 326 182, 324 176 C 314 178, 306 182, 305 185 Z" fill="#9FB599" opacity="0.8" />
          <path d="M 320 150 C 326 153, 338 148, 334 142 C 324 144, 320 148, 320 150 Z" fill="#A8BF9F" opacity="0.7" />

          {/* Small eucalyptus stems going down & branching to left */}
          <path d="M 180 284 C 160 300, 140 305, 125 308" stroke="#879C81" strokeWidth="1" strokeLinecap="round" fill="none" />
          <path d="M 155 297 C 145 305, 135 306, 138 312 C 146 308, 155 303, 155 297 Z" fill="#8EA588" opacity="0.8" />
          <path d="M 168 292 C 158 298, 148 298, 151 304 C 159 300, 168 296, 168 292 Z" fill="#9FB599" opacity="0.85" />

          {/* 1.1 Delicate Watercolor Pink Flowers/Blossoms */}
          {/* Main Large Flower (Bottom Right) */}
          <g id="main-flower" transform="translate(265, 215)">
            {/* Flower Petals */}
            <path d="M 0 -18 C -15 -18, -12 -5, -8 -2 C -11 6, -14 15, -2 18 C 10 21, 14 12, 11 4 C 15 1, 18 -10, 10 -16 C 5 -19, 12 -12, 0 -18 Z" fill="url(#flowerPink)" opacity="0.9" />
            <path d="M -8 -8 C -18 -4, -18 10, -5 12 C 5 14, 15 8, 12 -2 C 8 -12, 2 -12, -8 -8 Z" fill="#F0ACB2" opacity="0.85" />
            <path d="M 5 -10 C -4 -16, -13 -2, -5 6 C 3 14, 16 6, 12 -4 C 8 -14, 10 -6, 5 -10 Z" fill="#F4BAC0" opacity="0.9" />
            {/* Flower Center with stamens */}
            <circle cx="2" cy="1" r="4.5" fill="#C2A991" />
            {/* Stamens dots */}
            <circle cx="-1" cy="-2" r="1" fill="#DF6572" />
            <circle cx="4" cy="-1" r="1.2" fill="#DF6572" />
            <circle cx="1" cy="4" r="0.8" fill="#E8929A" />
            <circle cx="-2.5" cy="2" r="1" fill="#E2848F" />
            <circle cx="5" cy="2" r="0.9" fill="#E2848F" />
          </g>

          {/* Medium Flower (Slightly higher and to the right) */}
          <g id="flower-two" transform="translate(295, 172)">
            <path d="M 0 -12 C -10 -12, -8 -2, -5 0 C -8 5, -10 10, -1 12 C 7 14, 10 8, 8 2 C 11 0, 12 -7, 7 -11 C 3 -13, 8 -8, 0 -12 Z" fill="url(#flowerPink)" opacity="0.85" />
            <path d="M -5 -5 C -12 -2, -12 6, -3 8 C 3 10, 10 5, 8 -1 C 5 -8, 1 -8, -5 -5 Z" fill="#F3B5BB" opacity="0.9" />
            <circle cx="1" cy="0.5" r="3" fill="#D3BEAA" />
            <circle cx="-1" cy="-1" r="0.7" fill="#DF6572" />
            <circle cx="2.5" cy="1.5" r="0.7" fill="#DF6572" />
          </g>

          {/* Small Flower Buds and Blossoms cascading along the leafy vines */}
          <g id="bud-one" transform="translate(240, 280)">
            <ellipse cx="0" cy="0" rx="3.5" ry="5.5" transform="rotate(-30)" fill="#EB9CA4" />
            <path d="M -2 3 C -1 5, 1 5, 2 3" stroke="#879C81" strokeWidth="1" fill="none" />
          </g>
          <g id="bud-two" transform="translate(210, 290)">
            <ellipse cx="0" cy="0" rx="4" ry="6" transform="rotate(25)" fill="#EC9DA5" opacity="0.9" />
            <path d="M -2 3 C -1 5, 1 5, 2 3" stroke="#879C81" strokeWidth="1" fill="none" />
          </g>
          <g id="bud-three" transform="translate(282, 275)">
            <ellipse cx="0" cy="0" rx="3" ry="5" transform="rotate(-65)" fill="#F0AFB5" />
          </g>
        </g>

        {/* 2. RISING SUN & HORIZON RAYS (Top Center) */}
        <g id="sunrise-group" transform="translate(165, 95)" opacity="0.95">
          {/* Wave line under the sun representing the horizon hills */}
          <path
            d="M -75 22 C -45 10, -15 14, 15 22 C 45 30, 65 14, 75 22"
            stroke="#D0BC9F"
            strokeWidth="1.25"
            strokeLinecap="round"
            fill="none"
          />

          {/* Delicate thin solar rays radiating outwards */}
          {/* Ray Lines: angled around the sun center */}
          {/* 12 o'clock */}
          <line x1="0" y1="-5" x2="0" y2="-45" stroke="#CBB9A0" strokeWidth="1" strokeLinecap="round" />
          {/* 1 o'clock */}
          <line x1="16" y1="-1" x2="35" y2="-34" stroke="#CBB9A0" strokeWidth="1" strokeLinecap="round" />
          {/* 2 o'clock */}
          <line x1="26" y1="8" x2="57" y2="-15" stroke="#CBB9A0" strokeWidth="1" strokeLinecap="round" />
          {/* 3 o'clock */}
          <line x1="30" y1="20" x2="70" y2="15" stroke="#CBB9A0" strokeWidth="1" strokeLinecap="round" />
          {/* 11 o'clock */}
          <line x1="-16" y1="-1" x2="-35" y2="-34" stroke="#CBB9A0" strokeWidth="1" strokeLinecap="round" />
          {/* 10 o'clock */}
          <line x1="-26" y1="8" x2="-57" y2="-15" stroke="#CBB9A0" strokeWidth="1" strokeLinecap="round" />
          {/* 9 o'clock */}
          <line x1="-30" y1="20" x2="-70" y2="15" stroke="#CBB9A0" strokeWidth="1" strokeLinecap="round" />

          {/* Intermediary smaller/softer rays */}
          <line x1="8" y1="-3" x2="18" y2="-40" stroke="#DED5C7" strokeWidth="0.75" />
          <line x1="22" y1="4" x2="48" y2="-26" stroke="#DED5C7" strokeWidth="0.75" />
          <line x1="29" y1="14" x2="65" y2="-5" stroke="#DED5C7" strokeWidth="0.75" />
          <line x1="-8" y1="-3" x2="-18" y2="-40" stroke="#DED5C7" strokeWidth="0.75" />
          <line x1="-22" y1="4" x2="-48" y2="-26" stroke="#DED5C7" strokeWidth="0.75" />
          <line x1="-29" y1="14" x2="-65" y2="-5" stroke="#DED5C7" strokeWidth="0.75" />

          {/* Actual Sun half disk */}
          <path
            d="M -30 20 A 30 30 0 0 1 30 20 Z"
            fill="url(#sunGradient)"
          />
        </g>

        {/* 3. CORE LOGO TYPOGRAPHY & LETTERING (Center) */}
        {/* "Vivart's" */}
        <text
          x="165"
          y="160"
          textAnchor="middle"
          fill="#4A5C6B"
          fontFamily="'Playfair Display', 'Didot', 'Georgia', serif"
          fontSize="48"
          fontWeight="300"
          fontStyle="italic"
          letterSpacing="-0.5px"
        >
          Vivart's
        </text>

        {/* "— ATELIÊ —" */}
        <text
          x="165"
          y="190"
          textAnchor="middle"
          fill="#985F62"
          fontFamily="'Inter', 'Quicksand', 'sans-serif'"
          fontSize="17.5"
          fontWeight="400"
          letterSpacing="0.28em"
        >
          — ATELIÊ —
        </text>

        {/* Tiny heart beneath ATELIÊ */}
        <path
          d="M 165,200.5 C 165,200.5 162.7,198.2 161.5,199.2 C 160.0,200.3 161.4,202.9 165,205 C 168.6,202.9 170.0,200.3 168.5,199.2 C 167.3,198.2 165,200.5 165,200.5 Z"
          fill="#985F62"
        />

        {/* 4. SLOGAN DEVOTIONAL TEXTS (Only if requested / shown) */}
        {showSlogan && (
          <g id="slogan-verse-group" opacity="0.9">
            {/* "FEITO DE TODO CORAÇÃO" */}
            <text
              x="165"
              y="226"
              textAnchor="middle"
              fill="#985F62"
              fontFamily="'Inter', 'Quicksand', 'sans-serif'"
              fontSize="9.5"
              fontWeight="600"
              letterSpacing="0.2em"
            >
              FEITO DE TODO CORAÇÃO
            </text>

            {/* "CL 3: 23" */}
            <text
              x="165"
              y="241"
              textAnchor="middle"
              fill="#985F62"
              fontFamily="'Inter', 'Quicksand', 'sans-serif'"
              fontSize="8.5"
              fontWeight="500"
              letterSpacing="0.1em"
            >
              CL 3: 23
            </text>
          </g>
        )}

        {/* 5. SPLENDID WATERCOLOR BUTTERFLY (Right Side, resting on flowers) */}
        <g id="butterfly-monarch-group" transform="translate(270, 115) rotate(12)">
          {/* Back/lower wings */}
          <path
            d="M 4 8 C 8 18, 18 19, 21 16 C 24 13, 11 2, 4 8 Z"
            fill="url(#butterflyPink)"
            stroke="#1D1D1B"
            strokeWidth="1.2"
          />
          <path
            d="M 1 6 C 0 16, -12 18, -14 14 C -16 10, -5 1, 1 6 Z"
            fill="url(#butterflyPink)"
            stroke="#1D1D1B"
            strokeWidth="1.2"
          />

          {/* Front/upper wings */}
          <path
            d="M 5 6 C 14 -8, 28 -8, 26 5 C 24 18, 14 10, 5 6 Z"
            fill="url(#butterflyBlue)"
            stroke="#1D1D1B"
            strokeWidth="1.25"
          />
          <path
            d="M -1 4 C -10 -10, -24 -10, -22 3 C -20 16, -10 8, -1 4 Z"
            fill="url(#butterflyBlue)"
            stroke="#1D1D1B"
            strokeWidth="1.25"
          />

          {/* Beautiful monarch wing decorative patterns (inner cells/shapes) */}
          {/* Blue wing wing accents */}
          <path d="M 9 1 C 15 -6, 21 -4, 20 2 C 19 8, 14 7, 9 1 Z" fill="#71CDDF" opacity="0.45" />
          <path d="M -5 -1 C -11 -7, -17 -5, -16 1 C -15 7, -10 6, -5 -1 Z" fill="#71CDDF" opacity="0.4" />
          {/* Pink wing wing accents */}
          <path d="M 6 10 C 8 15, 14 15, 14 12 C 14 9, 9 5, 6 10 Z" fill="#F0B5C1" opacity="0.4" />
          <path d="M -1 9 C -3 14, -9 14, -9 11 C -9 8, -4 5, -1 9 Z" fill="#F0B5C1" opacity="0.45" />

          {/* Solid butterfly body */}
          <ellipse cx="2" cy="6" rx="2" ry="7" transform="rotate(-5, 2, 6)" fill="#2C2B29" />
          <circle cx="2" cy="-1.5" r="1.8" fill="#1D1D1B" />

          {/* Antennae */}
          <path d="M 1 -3 C -1 -8, -5 -11, -8 -11" stroke="#1D1D1B" strokeWidth="0.8" strokeLinecap="round" fill="none" />
          <path d="M 3 -3 C 5 -8, 9 -11, 12 -11" stroke="#1D1D1B" strokeWidth="0.8" strokeLinecap="round" fill="none" />
          {/* Antenna ends */}
          <circle cx="-8.5" cy="-11.5" r="0.6" fill="#1D1D1B" />
          <circle cx="12.5" cy="-11.5" r="0.6" fill="#1D1D1B" />

          {/* Wing margin dots (White highlight spots) */}
          <circle cx="21" cy="-1" r="0.6" fill="white" />
          <circle cx="24" cy="4" r="0.7" fill="white" />
          <circle cx="22" cy="9" r="0.6" fill="white" />
          <circle cx="-19" cy="-1" r="0.6" fill="white" />
          <circle cx="-21" cy="4" r="0.7" fill="white" />
          <circle cx="-18" cy="9" r="0.6" fill="white" />
        </g>
      </svg>
    </div>
  );
}
