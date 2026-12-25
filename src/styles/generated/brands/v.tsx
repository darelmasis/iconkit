import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  VaadinIconDefault,
  VenmoIconDefault,
  VenmoVIconDefault,
  ViacoinIconDefault,
  ViadeoIconDefault,
  ViberIconDefault,
  VimIconDefault,
  VimeoIconDefault,
  VimeoVIconDefault,
  VineIconDefault,
  VisualStudioIconDefault,
  VkIconDefault,
  VnvIconDefault,
  VscoIconDefault,
  VuejsIconDefault,
} from "../../../icons/static/brands/v.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const VaadinVariants = {
  "default": VaadinIconDefault,
};

export const VaadinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VaadinVariants[variant as keyof typeof VaadinVariants]
      ?? VaadinVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VaadinIcon instead. */
export { VaadinIcon as Vaadin };

const VenmoVariants = {
  "default": VenmoIconDefault,
};

export const VenmoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VenmoVariants[variant as keyof typeof VenmoVariants]
      ?? VenmoVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VenmoIcon instead. */
export { VenmoIcon as Venmo };

const VenmoVVariants = {
  "default": VenmoVIconDefault,
};

export const VenmoVIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VenmoVVariants[variant as keyof typeof VenmoVVariants]
      ?? VenmoVVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VenmoVIcon instead. */
export { VenmoVIcon as VenmoV };

const ViacoinVariants = {
  "default": ViacoinIconDefault,
};

export const ViacoinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ViacoinVariants[variant as keyof typeof ViacoinVariants]
      ?? ViacoinVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ViacoinIcon instead. */
export { ViacoinIcon as Viacoin };

const ViadeoVariants = {
  "default": ViadeoIconDefault,
};

export const ViadeoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ViadeoVariants[variant as keyof typeof ViadeoVariants]
      ?? ViadeoVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ViadeoIcon instead. */
export { ViadeoIcon as Viadeo };

const ViberVariants = {
  "default": ViberIconDefault,
};

export const ViberIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ViberVariants[variant as keyof typeof ViberVariants]
      ?? ViberVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ViberIcon instead. */
export { ViberIcon as Viber };

const VimVariants = {
  "default": VimIconDefault,
};

export const VimIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VimVariants[variant as keyof typeof VimVariants]
      ?? VimVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VimIcon instead. */
export { VimIcon as Vim };

const VimeoVariants = {
  "default": VimeoIconDefault,
};

export const VimeoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VimeoVariants[variant as keyof typeof VimeoVariants]
      ?? VimeoVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VimeoIcon instead. */
export { VimeoIcon as Vimeo };

const VimeoVVariants = {
  "default": VimeoVIconDefault,
};

export const VimeoVIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VimeoVVariants[variant as keyof typeof VimeoVVariants]
      ?? VimeoVVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VimeoVIcon instead. */
export { VimeoVIcon as VimeoV };

const VineVariants = {
  "default": VineIconDefault,
};

export const VineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VineVariants[variant as keyof typeof VineVariants]
      ?? VineVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VineIcon instead. */
export { VineIcon as Vine };

const VisualStudioVariants = {
  "default": VisualStudioIconDefault,
};

export const VisualStudioIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VisualStudioVariants[variant as keyof typeof VisualStudioVariants]
      ?? VisualStudioVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VisualStudioIcon instead. */
export { VisualStudioIcon as VisualStudio };

const VkVariants = {
  "default": VkIconDefault,
};

export const VkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VkVariants[variant as keyof typeof VkVariants]
      ?? VkVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VkIcon instead. */
export { VkIcon as Vk };

const VnvVariants = {
  "default": VnvIconDefault,
};

export const VnvIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VnvVariants[variant as keyof typeof VnvVariants]
      ?? VnvVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VnvIcon instead. */
export { VnvIcon as Vnv };

const VscoVariants = {
  "default": VscoIconDefault,
};

export const VscoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VscoVariants[variant as keyof typeof VscoVariants]
      ?? VscoVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VscoIcon instead. */
export { VscoIcon as Vsco };

const VuejsVariants = {
  "default": VuejsIconDefault,
};

export const VuejsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VuejsVariants[variant as keyof typeof VuejsVariants]
      ?? VuejsVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VuejsIcon instead. */
export { VuejsIcon as Vuejs };
