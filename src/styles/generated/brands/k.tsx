import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  KaggleIconDefault,
  KakaoTalkIconDefault,
  KeybaseIconDefault,
  KeycdnIconDefault,
  KickstarterIconDefault,
  KickstarterKIconDefault,
  KoFiIconDefault,
  KorvueIconDefault,
  KubernetesIconDefault,
} from "../../../icons/static/brands/k.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const KaggleVariants = {
  "default": KaggleIconDefault,
};

export const KaggleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = KaggleVariants[variant as keyof typeof KaggleVariants]
      ?? KaggleVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use KaggleIcon instead. */
export { KaggleIcon as Kaggle };

const KakaoTalkVariants = {
  "default": KakaoTalkIconDefault,
};

export const KakaoTalkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = KakaoTalkVariants[variant as keyof typeof KakaoTalkVariants]
      ?? KakaoTalkVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use KakaoTalkIcon instead. */
export { KakaoTalkIcon as KakaoTalk };

const KeybaseVariants = {
  "default": KeybaseIconDefault,
};

export const KeybaseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = KeybaseVariants[variant as keyof typeof KeybaseVariants]
      ?? KeybaseVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use KeybaseIcon instead. */
export { KeybaseIcon as Keybase };

const KeycdnVariants = {
  "default": KeycdnIconDefault,
};

export const KeycdnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = KeycdnVariants[variant as keyof typeof KeycdnVariants]
      ?? KeycdnVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use KeycdnIcon instead. */
export { KeycdnIcon as Keycdn };

const KickstarterVariants = {
  "default": KickstarterIconDefault,
};

export const KickstarterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = KickstarterVariants[variant as keyof typeof KickstarterVariants]
      ?? KickstarterVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use KickstarterIcon instead. */
export { KickstarterIcon as Kickstarter };

const KickstarterKVariants = {
  "default": KickstarterKIconDefault,
};

export const KickstarterKIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = KickstarterKVariants[variant as keyof typeof KickstarterKVariants]
      ?? KickstarterKVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use KickstarterKIcon instead. */
export { KickstarterKIcon as KickstarterK };

const KoFiVariants = {
  "default": KoFiIconDefault,
};

export const KoFiIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = KoFiVariants[variant as keyof typeof KoFiVariants]
      ?? KoFiVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use KoFiIcon instead. */
export { KoFiIcon as KoFi };

const KorvueVariants = {
  "default": KorvueIconDefault,
};

export const KorvueIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = KorvueVariants[variant as keyof typeof KorvueVariants]
      ?? KorvueVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use KorvueIcon instead. */
export { KorvueIcon as Korvue };

const KubernetesVariants = {
  "default": KubernetesIconDefault,
};

export const KubernetesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = KubernetesVariants[variant as keyof typeof KubernetesVariants]
      ?? KubernetesVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use KubernetesIcon instead. */
export { KubernetesIcon as Kubernetes };
