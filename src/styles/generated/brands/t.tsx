import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  TailwindCssIconDefault,
  TeamspeakIconDefault,
  TelegramIconDefault,
  TencentWeiboIconDefault,
  TeslaIconDefault,
  TexIconDefault,
  TheRedYetiIconDefault,
  ThemecoIconDefault,
  ThemeisleIconDefault,
  ThinkPeaksIconDefault,
  ThreadsIconDefault,
  ThreemaIconDefault,
  TidalIconDefault,
  TiktokIconDefault,
  TorBrowserIconDefault,
  TradeFederationIconDefault,
  TrelloIconDefault,
  TumblrIconDefault,
  TwitchIconDefault,
  TwitterIconDefault,
  TypescriptIconDefault,
  Typo3IconDefault,
} from "../../../icons/static/brands/t.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const TailwindCssVariants = {
  "default": TailwindCssIconDefault,
};

export const TailwindCssIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TailwindCssVariants[variant as keyof typeof TailwindCssVariants]
      ?? TailwindCssVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TailwindCssIcon instead. */
export { TailwindCssIcon as TailwindCss };

const TeamspeakVariants = {
  "default": TeamspeakIconDefault,
};

export const TeamspeakIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TeamspeakVariants[variant as keyof typeof TeamspeakVariants]
      ?? TeamspeakVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TeamspeakIcon instead. */
export { TeamspeakIcon as Teamspeak };

const TelegramVariants = {
  "default": TelegramIconDefault,
};

export const TelegramIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TelegramVariants[variant as keyof typeof TelegramVariants]
      ?? TelegramVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TelegramIcon instead. */
export { TelegramIcon as Telegram };

const TencentWeiboVariants = {
  "default": TencentWeiboIconDefault,
};

export const TencentWeiboIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TencentWeiboVariants[variant as keyof typeof TencentWeiboVariants]
      ?? TencentWeiboVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TencentWeiboIcon instead. */
export { TencentWeiboIcon as TencentWeibo };

const TeslaVariants = {
  "default": TeslaIconDefault,
};

export const TeslaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TeslaVariants[variant as keyof typeof TeslaVariants]
      ?? TeslaVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TeslaIcon instead. */
export { TeslaIcon as Tesla };

const TexVariants = {
  "default": TexIconDefault,
};

export const TexIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TexVariants[variant as keyof typeof TexVariants]
      ?? TexVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TexIcon instead. */
export { TexIcon as Tex };

const TheRedYetiVariants = {
  "default": TheRedYetiIconDefault,
};

export const TheRedYetiIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TheRedYetiVariants[variant as keyof typeof TheRedYetiVariants]
      ?? TheRedYetiVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TheRedYetiIcon instead. */
export { TheRedYetiIcon as TheRedYeti };

const ThemecoVariants = {
  "default": ThemecoIconDefault,
};

export const ThemecoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ThemecoVariants[variant as keyof typeof ThemecoVariants]
      ?? ThemecoVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ThemecoIcon instead. */
export { ThemecoIcon as Themeco };

const ThemeisleVariants = {
  "default": ThemeisleIconDefault,
};

export const ThemeisleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ThemeisleVariants[variant as keyof typeof ThemeisleVariants]
      ?? ThemeisleVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ThemeisleIcon instead. */
export { ThemeisleIcon as Themeisle };

const ThinkPeaksVariants = {
  "default": ThinkPeaksIconDefault,
};

export const ThinkPeaksIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ThinkPeaksVariants[variant as keyof typeof ThinkPeaksVariants]
      ?? ThinkPeaksVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ThinkPeaksIcon instead. */
export { ThinkPeaksIcon as ThinkPeaks };

const ThreadsVariants = {
  "default": ThreadsIconDefault,
};

export const ThreadsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ThreadsVariants[variant as keyof typeof ThreadsVariants]
      ?? ThreadsVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ThreadsIcon instead. */
export { ThreadsIcon as Threads };

const ThreemaVariants = {
  "default": ThreemaIconDefault,
};

export const ThreemaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ThreemaVariants[variant as keyof typeof ThreemaVariants]
      ?? ThreemaVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ThreemaIcon instead. */
export { ThreemaIcon as Threema };

const TidalVariants = {
  "default": TidalIconDefault,
};

export const TidalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TidalVariants[variant as keyof typeof TidalVariants]
      ?? TidalVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TidalIcon instead. */
export { TidalIcon as Tidal };

const TiktokVariants = {
  "default": TiktokIconDefault,
};

export const TiktokIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TiktokVariants[variant as keyof typeof TiktokVariants]
      ?? TiktokVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TiktokIcon instead. */
export { TiktokIcon as Tiktok };

const TorBrowserVariants = {
  "default": TorBrowserIconDefault,
};

export const TorBrowserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TorBrowserVariants[variant as keyof typeof TorBrowserVariants]
      ?? TorBrowserVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TorBrowserIcon instead. */
export { TorBrowserIcon as TorBrowser };

const TradeFederationVariants = {
  "default": TradeFederationIconDefault,
};

export const TradeFederationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TradeFederationVariants[variant as keyof typeof TradeFederationVariants]
      ?? TradeFederationVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TradeFederationIcon instead. */
export { TradeFederationIcon as TradeFederation };

const TrelloVariants = {
  "default": TrelloIconDefault,
};

export const TrelloIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrelloVariants[variant as keyof typeof TrelloVariants]
      ?? TrelloVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrelloIcon instead. */
export { TrelloIcon as Trello };

const TumblrVariants = {
  "default": TumblrIconDefault,
};

export const TumblrIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TumblrVariants[variant as keyof typeof TumblrVariants]
      ?? TumblrVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TumblrIcon instead. */
export { TumblrIcon as Tumblr };

const TwitchVariants = {
  "default": TwitchIconDefault,
};

export const TwitchIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TwitchVariants[variant as keyof typeof TwitchVariants]
      ?? TwitchVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TwitchIcon instead. */
export { TwitchIcon as Twitch };

const TwitterVariants = {
  "default": TwitterIconDefault,
};

export const TwitterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TwitterVariants[variant as keyof typeof TwitterVariants]
      ?? TwitterVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TwitterIcon instead. */
export { TwitterIcon as Twitter };

const TypescriptVariants = {
  "default": TypescriptIconDefault,
};

export const TypescriptIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TypescriptVariants[variant as keyof typeof TypescriptVariants]
      ?? TypescriptVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TypescriptIcon instead. */
export { TypescriptIcon as Typescript };

const Typo3Variants = {
  "default": Typo3IconDefault,
};

export const Typo3Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Typo3Variants[variant as keyof typeof Typo3Variants]
      ?? Typo3Variants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Typo3Icon instead. */
export { Typo3Icon as Typo3 };
