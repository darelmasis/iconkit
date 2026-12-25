import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  EarlybirdsIconDefault,
  EbayIconDefault,
  EdgeIconDefault,
  EdgeLegacyIconDefault,
  ElementorIconDefault,
  ElloIconDefault,
  EmberIconDefault,
  EmpireIconDefault,
  EnviraIconDefault,
  ErlangIconDefault,
  EthereumIconDefault,
  EtsyIconDefault,
  EvernoteIconDefault,
  ExpeditedsslIconDefault,
} from "../../../icons/static/brands/e.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const EarlybirdsVariants = {
  "default": EarlybirdsIconDefault,
};

export const EarlybirdsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EarlybirdsVariants[variant as keyof typeof EarlybirdsVariants]
      ?? EarlybirdsVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EarlybirdsIcon instead. */
export { EarlybirdsIcon as Earlybirds };

const EbayVariants = {
  "default": EbayIconDefault,
};

export const EbayIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EbayVariants[variant as keyof typeof EbayVariants]
      ?? EbayVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EbayIcon instead. */
export { EbayIcon as Ebay };

const EdgeVariants = {
  "default": EdgeIconDefault,
};

export const EdgeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EdgeVariants[variant as keyof typeof EdgeVariants]
      ?? EdgeVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EdgeIcon instead. */
export { EdgeIcon as Edge };

const EdgeLegacyVariants = {
  "default": EdgeLegacyIconDefault,
};

export const EdgeLegacyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EdgeLegacyVariants[variant as keyof typeof EdgeLegacyVariants]
      ?? EdgeLegacyVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EdgeLegacyIcon instead. */
export { EdgeLegacyIcon as EdgeLegacy };

const ElementorVariants = {
  "default": ElementorIconDefault,
};

export const ElementorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ElementorVariants[variant as keyof typeof ElementorVariants]
      ?? ElementorVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ElementorIcon instead. */
export { ElementorIcon as Elementor };

const ElloVariants = {
  "default": ElloIconDefault,
};

export const ElloIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ElloVariants[variant as keyof typeof ElloVariants]
      ?? ElloVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ElloIcon instead. */
export { ElloIcon as Ello };

const EmberVariants = {
  "default": EmberIconDefault,
};

export const EmberIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EmberVariants[variant as keyof typeof EmberVariants]
      ?? EmberVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EmberIcon instead. */
export { EmberIcon as Ember };

const EmpireVariants = {
  "default": EmpireIconDefault,
};

export const EmpireIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EmpireVariants[variant as keyof typeof EmpireVariants]
      ?? EmpireVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EmpireIcon instead. */
export { EmpireIcon as Empire };

const EnviraVariants = {
  "default": EnviraIconDefault,
};

export const EnviraIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EnviraVariants[variant as keyof typeof EnviraVariants]
      ?? EnviraVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EnviraIcon instead. */
export { EnviraIcon as Envira };

const ErlangVariants = {
  "default": ErlangIconDefault,
};

export const ErlangIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ErlangVariants[variant as keyof typeof ErlangVariants]
      ?? ErlangVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ErlangIcon instead. */
export { ErlangIcon as Erlang };

const EthereumVariants = {
  "default": EthereumIconDefault,
};

export const EthereumIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EthereumVariants[variant as keyof typeof EthereumVariants]
      ?? EthereumVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EthereumIcon instead. */
export { EthereumIcon as Ethereum };

const EtsyVariants = {
  "default": EtsyIconDefault,
};

export const EtsyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EtsyVariants[variant as keyof typeof EtsyVariants]
      ?? EtsyVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EtsyIcon instead. */
export { EtsyIcon as Etsy };

const EvernoteVariants = {
  "default": EvernoteIconDefault,
};

export const EvernoteIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EvernoteVariants[variant as keyof typeof EvernoteVariants]
      ?? EvernoteVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EvernoteIcon instead. */
export { EvernoteIcon as Evernote };

const ExpeditedsslVariants = {
  "default": ExpeditedsslIconDefault,
};

export const ExpeditedsslIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ExpeditedsslVariants[variant as keyof typeof ExpeditedsslVariants]
      ?? ExpeditedsslVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ExpeditedsslIcon instead. */
export { ExpeditedsslIcon as Expeditedssl };
