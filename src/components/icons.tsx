
import type { SVGProps } from "react";

export const FitKidzLogo = (props: SVGProps<SVGSVGElement>) => (
    <svg
        viewBox="0 0 100 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <g>
            {/* Top Hexagon (Red) */}
            <path d="M50 0 L65 8.66 L65 25.98 L50 34.64 L35 25.98 L35 8.66 Z" fill="#EF4444" />
            {/* Basketball Icon */}
            <g fill="none" stroke="white" strokeWidth="1.5">
                <circle cx="50" cy="17.32" r="6" />
                <path d="M44 17.32 H56" />
                <path d="M50 11.32 V23.32" />
                <path d="M45.5 12.82 C48 15.32, 52 15.32, 54.5 12.82" />
                <path d="M45.5 21.82 C48 19.32, 52 19.32, 54.5 21.82" />
            </g>

            {/* Bottom-Left Hexagon (Blue) */}
            <path d="M30 38.1 L45 46.76 L45 64.08 L30 72.74 L15 64.08 L15 46.76 Z" fill="#3B82F6" />
            {/* Target Icon */}
            <g fill="none" stroke="white" strokeWidth="1.5">
                <circle cx="30" cy="55.42" r="6" />
                <circle cx="30" cy="55.42" r="3" />
                <circle cx="30" cy="55.42" r="0.75" fill="white" stroke="none" />
            </g>

            {/* Bottom-Right Hexagon (Green) */}
            <path d="M70 38.1 L85 46.76 L85 64.08 L70 72.74 L55 64.08 L55 46.76 Z" fill="#22C55E" />
            {/* Soccer Ball Icon */}
            <g fill="white" stroke="white" strokeWidth="0.5">
                <circle cx="70" cy="55.42" r="6" fill="none" strokeWidth="1.5"/>
                <path d="M70 51.42 L68 53.42 L70 55.42 L72 53.42 Z" />
                <path d="M68 53.42 L66 53.42 M72 53.42 L74 53.42 M70 55.42 L70 57.42 M67 57.42 L68 55.42 M73 57.42 L72 55.42" strokeLinecap="round"/>
            </g>
        </g>
    </svg>
);


export const RainbowSchoolLogo = (props: SVGProps<SVGSVGElement>) => (
    <svg
        viewBox="0 0 200 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <defs>
            <linearGradient id="background-gradient" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F3E5F5" />
                <stop offset="100%" stopColor="#E1F5FE" />
            </linearGradient>
        </defs>
        
        <g transform="translate(10, 10)">
            <g transform="rotate(-5 80 25)">
                <rect x="5" y="10" width="85" height="28" fill="#2E7D32" />
                <text x="12" y="29" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="16" fill="white">GENIUS'</text>
            </g>

            <g transform="rotate(-5 135 25)">
                <rect x="95" y="12" width="80" height="28" fill="#9C27B0" />
                <text x="100" y="31" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="16" fill="white">PLANET</text>
            </g>

            <text x="50" y="75" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="28" fill="#303F9F">SCHOOL</text>
        </g>
    </svg>
);
