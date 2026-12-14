import * as React from "react";
import { cn } from "@/utils/cn";
import type { IconProps } from "./types";

/**
 * Google "G" in brand colours, for sign-in buttons. It ignores `currentColor`;
 * use {@link GoogleIcon} for a single-colour mark.
 *
 * @example
 * ```tsx
 * <GoogleColorIcon className="size-5" />
 * ```
 */
export const GoogleColorIcon = React.forwardRef<SVGSVGElement, IconProps>(
  ({ className, ...props }, ref) => {
    const id = `gci-${Array.from(React.useId(), (c) => (c.codePointAt(0) ?? 0).toString(16).padStart(6, "0")).join("")}`;

    return (
      <svg
        ref={ref}
        viewBox="0 0 24.8281 25.1838"
        fill="none"
        aria-hidden="true"
        className={cn("size-6", className)}
        {...props}
      >
        <g>
          <g filter={`url(#${id}-filter0_f_0_59)`}>
            <path
              d="M0.237487 12.854C0.250214 14.7655 0.794887 16.7377 1.61934 18.3298V18.3407C2.21505 19.4969 3.02921 20.4102 3.95652 21.3152L9.55727 19.2716C8.49764 18.7333 8.33595 18.4035 7.57637 17.8017C6.80015 17.019 6.22162 16.1204 5.86134 15.0668H5.84682L5.86134 15.0558C5.62431 14.3601 5.60094 13.6215 5.59219 12.854H0.237487Z"
              fill={`url(#${id}-paint0_radial_0_59)`}
            />
          </g>
          <g filter={`url(#${id}-filter1_f_0_59)`}>
            <path
              d="M12.6698 0.68625C12.1162 2.63104 12.3279 4.52145 12.6698 5.62137C13.309 5.62184 13.9249 5.69804 14.5088 5.84985C15.8474 6.19786 16.7942 6.8833 17.3744 7.42546L20.9649 3.90934C18.8379 1.95908 16.2781 0.689323 12.6698 0.68625Z"
              fill={`url(#${id}-paint1_radial_0_59)`}
            />
          </g>
          <g filter={`url(#${id}-filter2_f_0_59)`}>
            <path
              d="M12.6578 0.670872C9.94246 0.670813 7.43558 1.51683 5.38126 2.94662C4.61849 3.47751 3.91852 4.09076 3.29523 4.77272C3.13194 6.30458 4.51755 8.18739 7.26147 8.17181C8.59281 6.62316 10.5618 5.62119 12.7533 5.62119C12.7553 5.62119 12.7573 5.62136 12.7593 5.62137L12.6698 0.671222C12.6657 0.671219 12.6618 0.670872 12.6578 0.670872Z"
              fill={`url(#${id}-paint2_radial_0_59)`}
            />
          </g>
          <g filter={`url(#${id}-filter3_f_0_59)`}>
            <path
              d="M21.6198 13.4083L19.1962 15.0733C19.0899 15.7262 18.8509 16.3685 18.5012 16.9542C18.1005 17.6253 17.6052 18.1361 17.0975 18.5252C15.5798 19.6882 13.8114 19.9276 12.5803 19.9286C11.3079 22.0958 11.0848 23.1814 12.6698 24.9305C14.6311 24.929 16.3699 24.575 17.9036 23.912C19.0122 23.4327 19.9945 22.8076 20.8838 22.0043C22.0589 20.9428 22.9794 19.6297 23.6075 18.1191C24.2357 16.6085 24.5716 14.9003 24.5716 13.0482L21.6198 13.4083Z"
              fill={`url(#${id}-paint3_radial_0_59)`}
            />
          </g>
          <g filter={`url(#${id}-filter4_f_0_59)`}>
            <path
              d="M12.4908 10.372V15.3362H24.1513C24.2539 14.6563 24.5931 13.7765 24.5931 13.0482C24.5931 12.1971 24.5076 11.1576 24.3627 10.372H12.4908Z"
              fill="#3086FF"
            />
          </g>
          <g filter={`url(#${id}-filter5_f_0_59)`}>
            <path
              d="M3.35086 4.59747C2.63129 5.38478 2.01655 6.26601 1.52913 7.21904C0.69291 8.84895 0.23504 10.8305 0.23504 12.7725C0.23504 12.7999 0.237305 12.8267 0.237487 12.854C0.607824 13.5641 5.35301 13.4281 5.59219 12.854C5.59189 12.8272 5.58887 12.8011 5.58887 12.7742C5.58887 11.9777 5.72344 11.3906 5.96873 10.6704C6.27133 9.78217 6.74513 8.96419 7.35098 8.25944C7.48832 8.0841 7.85466 7.70715 7.96154 7.48105C8.00225 7.39493 7.88763 7.34659 7.88121 7.31628C7.87405 7.28237 7.72036 7.30964 7.68592 7.28438C7.5766 7.20419 7.36012 7.16232 7.22866 7.1251C6.94769 7.04554 6.48204 6.8701 6.2234 6.68823C5.40585 6.11335 4.13 5.42666 3.35086 4.59747Z"
              fill={`url(#${id}-paint4_radial_0_59)`}
            />
          </g>
          <g filter={`url(#${id}-filter6_f_0_59)`}>
            <path
              d="M6.24096 7.31967C8.13677 8.46806 8.68196 6.74001 9.94241 6.19927L7.74982 1.65243C6.94327 1.99142 6.18124 2.41259 5.47418 2.90469C4.41827 3.6396 3.48581 4.53641 2.71554 5.55699L6.24096 7.31967Z"
              fill={`url(#${id}-paint5_radial_0_59)`}
            />
          </g>
          <g filter={`url(#${id}-filter7_f_0_59)`}>
            <path
              d="M7.01256 18.9203C4.46768 19.839 4.06927 19.872 3.83502 21.4491C4.28267 21.886 4.76364 22.2901 5.27474 22.6564C6.64618 23.6395 9.28424 24.9488 12.6581 24.9488C12.662 24.9488 12.6658 24.9485 12.6698 24.9485V19.841C12.6672 19.841 12.6643 19.8412 12.6617 19.8412C11.3984 19.8412 10.3888 19.5093 9.35367 18.9323C9.09845 18.79 8.63542 19.1721 8.40004 19.0013C8.0754 18.7657 7.29413 19.2042 7.01256 18.9203Z"
              fill={`url(#${id}-paint6_radial_0_59)`}
            />
          </g>
          <g opacity="0.5" filter={`url(#${id}-filter8_f_0_59)`}>
            <path
              d="M11.1794 19.6801V24.86C11.6514 24.9152 12.1427 24.9488 12.6581 24.9488C13.1747 24.9488 13.6745 24.9223 14.1602 24.8735V19.715C13.6159 19.8081 13.1033 19.8412 12.6617 19.8412C12.1532 19.8412 11.6586 19.782 11.1794 19.6801Z"
              fill={`url(#${id}-paint7_linear_0_59)`}
            />
          </g>
        </g>
        <defs>
          <filter
            id={`${id}-filter0_f_0_59`}
            x="0.0024473"
            y="12.6189"
            width="9.78986"
            height="8.93126"
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur stdDeviation="0.11752" result="effect1_foregroundBlur_0_59" />
          </filter>
          <filter
            id={`${id}-filter1_f_0_59`}
            x="12.0944"
            y="0.451211"
            width="9.10559"
            height="7.20929"
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur stdDeviation="0.11752" result="effect1_foregroundBlur_0_59" />
          </filter>
          <filter
            id={`${id}-filter2_f_0_59`}
            x="3.04725"
            y="0.435832"
            width="9.94708"
            height="7.97112"
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur stdDeviation="0.11752" result="effect1_foregroundBlur_0_59" />
          </filter>
          <filter
            id={`${id}-filter3_f_0_59`}
            x="11.3179"
            y="12.8132"
            width="13.4888"
            height="12.3523"
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur stdDeviation="0.11752" result="effect1_foregroundBlur_0_59" />
          </filter>
          <filter
            id={`${id}-filter4_f_0_59`}
            x="12.2557"
            y="10.1369"
            width="12.5724"
            height="5.43427"
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur stdDeviation="0.11752" result="effect1_foregroundBlur_0_59" />
          </filter>
          <filter
            id={`${id}-filter5_f_0_59`}
            x="-4.63209e-09"
            y="4.36243"
            width="8.2053"
            height="9.20951"
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur stdDeviation="0.11752" result="effect1_foregroundBlur_0_59" />
          </filter>
          <filter
            id={`${id}-filter6_f_0_59`}
            x="1.06311"
            y="0"
            width="10.5317"
            height="9.35807"
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur stdDeviation="0.826213" result="effect1_foregroundBlur_0_59" />
          </filter>
          <filter
            id={`${id}-filter7_f_0_59`}
            x="3.59998"
            y="18.6648"
            width="9.30485"
            height="6.51904"
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur stdDeviation="0.11752" result="effect1_foregroundBlur_0_59" />
          </filter>
          <filter
            id={`${id}-filter8_f_0_59`}
            x="10.9443"
            y="19.4451"
            width="3.45089"
            height="5.73876"
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur stdDeviation="0.11752" result="effect1_foregroundBlur_0_59" />
          </filter>
          <radialGradient
            id={`${id}-paint0_radial_0_59`}
            cx="0"
            cy="0"
            r="1"
            gradientTransform="matrix(-0.498722 -11.9519 17.9311 -0.717223 9.44515 21.1351)"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0.141612" stopColor="#1ABD4D" />
            <stop offset="0.247515" stopColor="#6EC30D" />
            <stop offset="0.311547" stopColor="#8AC502" />
            <stop offset="0.366013" stopColor="#A2C600" />
            <stop offset="0.445673" stopColor="#C8C903" />
            <stop offset="0.540305" stopColor="#EBCB03" />
            <stop offset="0.615636" stopColor="#F7CD07" />
            <stop offset="0.699345" stopColor="#FDCD04" />
            <stop offset="0.771242" stopColor="#FDCE05" />
            <stop offset="0.860566" stopColor="#FFCE0A" />
          </radialGradient>
          <radialGradient
            id={`${id}-paint1_radial_0_59`}
            cx="0"
            cy="0"
            r="1"
            gradientTransform="matrix(8.46967 -2.03557e-05 -1.19045e-05 10.7093 20.629 7.17105)"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0.408458" stopColor="#FB4E5A" />
            <stop offset="1" stopColor="#FF4540" />
          </radialGradient>
          <radialGradient
            id={`${id}-paint2_radial_0_59`}
            cx="0"
            cy="0"
            r="1"
            gradientTransform="matrix(-11.8666 6.43492 8.91875 15.766 16.0037 -0.879332)"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0.231273" stopColor="#FF4541" />
            <stop offset="0.311547" stopColor="#FF4540" />
            <stop offset="0.457516" stopColor="#FF4640" />
            <stop offset="0.540305" stopColor="#FF473F" />
            <stop offset="0.699346" stopColor="#FF5138" />
            <stop offset="0.771242" stopColor="#FF5B33" />
            <stop offset="0.860566" stopColor="#FF6C29" />
            <stop offset="1" stopColor="#FF8C18" />
          </radialGradient>
          <radialGradient
            id={`${id}-paint3_radial_0_59`}
            cx="0"
            cy="0"
            r="1"
            gradientTransform="matrix(-21.5204 -27.5047 -10.3696 7.77752 12.8462 23.3772)"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0.131546" stopColor="#0CBA65" />
            <stop offset="0.209784" stopColor="#0BB86D" />
            <stop offset="0.297297" stopColor="#09B479" />
            <stop offset="0.396257" stopColor="#08AD93" />
            <stop offset="0.477124" stopColor="#0AA6A9" />
            <stop offset="0.568425" stopColor="#0D9CC6" />
            <stop offset="0.667385" stopColor="#1893DD" />
            <stop offset="0.768727" stopColor="#258BF1" />
            <stop offset="0.858506" stopColor="#3086FF" />
          </radialGradient>
          <radialGradient
            id={`${id}-paint4_radial_0_59`}
            cx="0"
            cy="0"
            r="1"
            gradientTransform="matrix(-1.52295 12.8522 18.1501 2.06168 11.6181 2.9376)"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0.366013" stopColor="#FF4E3A" />
            <stop offset="0.457516" stopColor="#FF8A1B" />
            <stop offset="0.540305" stopColor="#FFA312" />
            <stop offset="0.615636" stopColor="#FFB60C" />
            <stop offset="0.771242" stopColor="#FFCD0A" />
            <stop offset="0.860566" stopColor="#FECF0A" />
            <stop offset="0.915033" stopColor="#FECF08" />
            <stop offset="1" stopColor="#FDCD01" />
          </radialGradient>
          <radialGradient
            id={`${id}-paint5_radial_0_59`}
            cx="0"
            cy="0"
            r="1"
            gradientTransform="matrix(-4.40212 4.76677 -13.7322 -12.1566 9.47646 2.80428)"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0.315904" stopColor="#FF4C3C" />
            <stop offset="0.603818" stopColor="#FF692C" />
            <stop offset="0.726837" stopColor="#FF7825" />
            <stop offset="0.884534" stopColor="#FF8D1B" />
            <stop offset="1" stopColor="#FF9F13" />
          </radialGradient>
          <radialGradient
            id={`${id}-paint6_radial_0_59`}
            cx="0"
            cy="0"
            r="1"
            gradientTransform="matrix(-11.8666 -6.43492 8.91876 -15.766 16.0037 26.4261)"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0.231273" stopColor="#0FBC5F" />
            <stop offset="0.311547" stopColor="#0FBC5F" />
            <stop offset="0.366013" stopColor="#0FBC5E" />
            <stop offset="0.457516" stopColor="#0FBC5D" />
            <stop offset="0.540305" stopColor="#12BC58" />
            <stop offset="0.699346" stopColor="#28BF3C" />
            <stop offset="0.771242" stopColor="#38C02B" />
            <stop offset="0.860566" stopColor="#52C218" />
            <stop offset="0.915033" stopColor="#67C30F" />
            <stop offset="1" stopColor="#86C504" />
          </radialGradient>
          <linearGradient
            id={`${id}-paint7_linear_0_59`}
            x1="11.1794"
            y1="22.3145"
            x2="14.1602"
            y2="22.3145"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#0FBC5C" />
            <stop offset="1" stopColor="#0CBA65" />
          </linearGradient>
        </defs>
      </svg>
    );
  },
);

GoogleColorIcon.displayName = "GoogleColorIcon";
