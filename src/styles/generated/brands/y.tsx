import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  YCombinatorIconDefault,
  YahooIconDefault,
  YammerIconDefault,
  YandexIconDefault,
  YandexInternationalIconDefault,
  YarnIconDefault,
  YelpIconDefault,
  YoastIconDefault,
  YoutubeIconDefault,
  YoutubeShortsIconDefault,
} from "../../../icons/static/brands/y.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const YCombinatorVariants = {
  "default": YCombinatorIconDefault,
};

export const YCombinatorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = YCombinatorVariants[variant as keyof typeof YCombinatorVariants]
      ?? YCombinatorVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use YCombinatorIcon instead. */
export { YCombinatorIcon as YCombinator };

const YahooVariants = {
  "default": YahooIconDefault,
};

export const YahooIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = YahooVariants[variant as keyof typeof YahooVariants]
      ?? YahooVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use YahooIcon instead. */
export { YahooIcon as Yahoo };

const YammerVariants = {
  "default": YammerIconDefault,
};

export const YammerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = YammerVariants[variant as keyof typeof YammerVariants]
      ?? YammerVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use YammerIcon instead. */
export { YammerIcon as Yammer };

const YandexVariants = {
  "default": YandexIconDefault,
};

export const YandexIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = YandexVariants[variant as keyof typeof YandexVariants]
      ?? YandexVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use YandexIcon instead. */
export { YandexIcon as Yandex };

const YandexInternationalVariants = {
  "default": YandexInternationalIconDefault,
};

export const YandexInternationalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = YandexInternationalVariants[variant as keyof typeof YandexInternationalVariants]
      ?? YandexInternationalVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use YandexInternationalIcon instead. */
export { YandexInternationalIcon as YandexInternational };

const YarnVariants = {
  "default": YarnIconDefault,
};

export const YarnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = YarnVariants[variant as keyof typeof YarnVariants]
      ?? YarnVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use YarnIcon instead. */
export { YarnIcon as Yarn };

const YelpVariants = {
  "default": YelpIconDefault,
};

export const YelpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = YelpVariants[variant as keyof typeof YelpVariants]
      ?? YelpVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use YelpIcon instead. */
export { YelpIcon as Yelp };

const YoastVariants = {
  "default": YoastIconDefault,
};

export const YoastIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = YoastVariants[variant as keyof typeof YoastVariants]
      ?? YoastVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use YoastIcon instead. */
export { YoastIcon as Yoast };

const YoutubeVariants = {
  "default": YoutubeIconDefault,
};

export const YoutubeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = YoutubeVariants[variant as keyof typeof YoutubeVariants]
      ?? YoutubeVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use YoutubeIcon instead. */
export { YoutubeIcon as Youtube };

const YoutubeShortsVariants = {
  "default": YoutubeShortsIconDefault,
};

export const YoutubeShortsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = YoutubeShortsVariants[variant as keyof typeof YoutubeShortsVariants]
      ?? YoutubeShortsVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use YoutubeShortsIcon instead. */
export { YoutubeShortsIcon as YoutubeShorts };
