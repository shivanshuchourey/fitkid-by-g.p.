
import type { SVGProps } from "react";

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
