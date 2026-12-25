import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  UberIconDefault,
  UbuntuIconDefault,
  UikitIconDefault,
  UltralyticsIconDefault,
  UltralyticsHubIconDefault,
  UltralyticsYoloIconDefault,
  UmbracoIconDefault,
  UnchartedIconDefault,
  UniregistryIconDefault,
  UnisonIconDefault,
  UnityIconDefault,
  UnrealEngineIconDefault,
  UnsplashIconDefault,
  UntappdIconDefault,
  UpsIconDefault,
  UpworkIconDefault,
  UsbIconDefault,
  UspsIconDefault,
  UssunnahIconDefault,
} from "../../../icons/static/brands/u.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const UberVariants = {
  "default": UberIconDefault,
};

export const UberIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UberVariants[variant as keyof typeof UberVariants]
      ?? UberVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UberIcon instead. */
export { UberIcon as Uber };

const UbuntuVariants = {
  "default": UbuntuIconDefault,
};

export const UbuntuIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UbuntuVariants[variant as keyof typeof UbuntuVariants]
      ?? UbuntuVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UbuntuIcon instead. */
export { UbuntuIcon as Ubuntu };

const UikitVariants = {
  "default": UikitIconDefault,
};

export const UikitIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UikitVariants[variant as keyof typeof UikitVariants]
      ?? UikitVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UikitIcon instead. */
export { UikitIcon as Uikit };

const UltralyticsVariants = {
  "default": UltralyticsIconDefault,
};

export const UltralyticsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UltralyticsVariants[variant as keyof typeof UltralyticsVariants]
      ?? UltralyticsVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UltralyticsIcon instead. */
export { UltralyticsIcon as Ultralytics };

const UltralyticsHubVariants = {
  "default": UltralyticsHubIconDefault,
};

export const UltralyticsHubIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UltralyticsHubVariants[variant as keyof typeof UltralyticsHubVariants]
      ?? UltralyticsHubVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UltralyticsHubIcon instead. */
export { UltralyticsHubIcon as UltralyticsHub };

const UltralyticsYoloVariants = {
  "default": UltralyticsYoloIconDefault,
};

export const UltralyticsYoloIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UltralyticsYoloVariants[variant as keyof typeof UltralyticsYoloVariants]
      ?? UltralyticsYoloVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UltralyticsYoloIcon instead. */
export { UltralyticsYoloIcon as UltralyticsYolo };

const UmbracoVariants = {
  "default": UmbracoIconDefault,
};

export const UmbracoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UmbracoVariants[variant as keyof typeof UmbracoVariants]
      ?? UmbracoVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UmbracoIcon instead. */
export { UmbracoIcon as Umbraco };

const UnchartedVariants = {
  "default": UnchartedIconDefault,
};

export const UnchartedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UnchartedVariants[variant as keyof typeof UnchartedVariants]
      ?? UnchartedVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UnchartedIcon instead. */
export { UnchartedIcon as Uncharted };

const UniregistryVariants = {
  "default": UniregistryIconDefault,
};

export const UniregistryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UniregistryVariants[variant as keyof typeof UniregistryVariants]
      ?? UniregistryVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UniregistryIcon instead. */
export { UniregistryIcon as Uniregistry };

const UnisonVariants = {
  "default": UnisonIconDefault,
};

export const UnisonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UnisonVariants[variant as keyof typeof UnisonVariants]
      ?? UnisonVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UnisonIcon instead. */
export { UnisonIcon as Unison };

const UnityVariants = {
  "default": UnityIconDefault,
};

export const UnityIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UnityVariants[variant as keyof typeof UnityVariants]
      ?? UnityVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UnityIcon instead. */
export { UnityIcon as Unity };

const UnrealEngineVariants = {
  "default": UnrealEngineIconDefault,
};

export const UnrealEngineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UnrealEngineVariants[variant as keyof typeof UnrealEngineVariants]
      ?? UnrealEngineVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UnrealEngineIcon instead. */
export { UnrealEngineIcon as UnrealEngine };

const UnsplashVariants = {
  "default": UnsplashIconDefault,
};

export const UnsplashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UnsplashVariants[variant as keyof typeof UnsplashVariants]
      ?? UnsplashVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UnsplashIcon instead. */
export { UnsplashIcon as Unsplash };

const UntappdVariants = {
  "default": UntappdIconDefault,
};

export const UntappdIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UntappdVariants[variant as keyof typeof UntappdVariants]
      ?? UntappdVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UntappdIcon instead. */
export { UntappdIcon as Untappd };

const UpsVariants = {
  "default": UpsIconDefault,
};

export const UpsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UpsVariants[variant as keyof typeof UpsVariants]
      ?? UpsVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UpsIcon instead. */
export { UpsIcon as Ups };

const UpworkVariants = {
  "default": UpworkIconDefault,
};

export const UpworkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UpworkVariants[variant as keyof typeof UpworkVariants]
      ?? UpworkVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UpworkIcon instead. */
export { UpworkIcon as Upwork };

const UsbVariants = {
  "default": UsbIconDefault,
};

export const UsbIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UsbVariants[variant as keyof typeof UsbVariants]
      ?? UsbVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UsbIcon instead. */
export { UsbIcon as Usb };

const UspsVariants = {
  "default": UspsIconDefault,
};

export const UspsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UspsVariants[variant as keyof typeof UspsVariants]
      ?? UspsVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UspsIcon instead. */
export { UspsIcon as Usps };

const UssunnahVariants = {
  "default": UssunnahIconDefault,
};

export const UssunnahIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UssunnahVariants[variant as keyof typeof UssunnahVariants]
      ?? UssunnahVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UssunnahIcon instead. */
export { UssunnahIcon as Ussunnah };
