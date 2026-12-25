import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  NapsterIconDefault,
  NeosIconDefault,
  NextcloudIconDefault,
  NfcDirectionalIconDefault,
  NfcSymbolIconDefault,
  NimblrIconDefault,
  NodeIconDefault,
  NodeJsIconDefault,
  NotionIconDefault,
  NpmIconDefault,
  Ns8IconDefault,
  NutritionixIconDefault,
} from "../../../icons/static/brands/n.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const NapsterVariants = {
  "default": NapsterIconDefault,
};

export const NapsterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NapsterVariants[variant as keyof typeof NapsterVariants]
      ?? NapsterVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NapsterIcon instead. */
export { NapsterIcon as Napster };

const NeosVariants = {
  "default": NeosIconDefault,
};

export const NeosIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NeosVariants[variant as keyof typeof NeosVariants]
      ?? NeosVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NeosIcon instead. */
export { NeosIcon as Neos };

const NextcloudVariants = {
  "default": NextcloudIconDefault,
};

export const NextcloudIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NextcloudVariants[variant as keyof typeof NextcloudVariants]
      ?? NextcloudVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NextcloudIcon instead. */
export { NextcloudIcon as Nextcloud };

const NfcDirectionalVariants = {
  "default": NfcDirectionalIconDefault,
};

export const NfcDirectionalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NfcDirectionalVariants[variant as keyof typeof NfcDirectionalVariants]
      ?? NfcDirectionalVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NfcDirectionalIcon instead. */
export { NfcDirectionalIcon as NfcDirectional };

const NfcSymbolVariants = {
  "default": NfcSymbolIconDefault,
};

export const NfcSymbolIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NfcSymbolVariants[variant as keyof typeof NfcSymbolVariants]
      ?? NfcSymbolVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NfcSymbolIcon instead. */
export { NfcSymbolIcon as NfcSymbol };

const NimblrVariants = {
  "default": NimblrIconDefault,
};

export const NimblrIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NimblrVariants[variant as keyof typeof NimblrVariants]
      ?? NimblrVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NimblrIcon instead. */
export { NimblrIcon as Nimblr };

const NodeVariants = {
  "default": NodeIconDefault,
};

export const NodeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NodeVariants[variant as keyof typeof NodeVariants]
      ?? NodeVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NodeIcon instead. */
export { NodeIcon as Node };

const NodeJsVariants = {
  "default": NodeJsIconDefault,
};

export const NodeJsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NodeJsVariants[variant as keyof typeof NodeJsVariants]
      ?? NodeJsVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NodeJsIcon instead. */
export { NodeJsIcon as NodeJs };

const NotionVariants = {
  "default": NotionIconDefault,
};

export const NotionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NotionVariants[variant as keyof typeof NotionVariants]
      ?? NotionVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NotionIcon instead. */
export { NotionIcon as Notion };

const NpmVariants = {
  "default": NpmIconDefault,
};

export const NpmIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NpmVariants[variant as keyof typeof NpmVariants]
      ?? NpmVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NpmIcon instead. */
export { NpmIcon as Npm };

const Ns8Variants = {
  "default": Ns8IconDefault,
};

export const Ns8Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Ns8Variants[variant as keyof typeof Ns8Variants]
      ?? Ns8Variants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Ns8Icon instead. */
export { Ns8Icon as Ns8 };

const NutritionixVariants = {
  "default": NutritionixIconDefault,
};

export const NutritionixIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NutritionixVariants[variant as keyof typeof NutritionixVariants]
      ?? NutritionixVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NutritionixIcon instead. */
export { NutritionixIcon as Nutritionix };
