import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  LandmarkIconSolid,
  LanguageIconSolid,
  LaptopIconSolid,
  LayerGroupIconSolid,
  LeafIconSolid,
  LifeRingIconSolid,
  LightbulbIconSolid,
  LipsIconSolid,
  ListIconSolid,
  LocationArrowIconSolid,
  LocationDotIconSolid,
  LockIconSolid,
  LockOpenIconSolid,
  LotusIconSolid,
} from "../../../icons/static/vellum/l.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const LandmarkVariants = {
  "solid": LandmarkIconSolid,
};

export const LandmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LandmarkVariants[variant as keyof typeof LandmarkVariants]
      ?? LandmarkVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LandmarkIcon instead. */
export { LandmarkIcon as Landmark };

const LanguageVariants = {
  "solid": LanguageIconSolid,
};

export const LanguageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LanguageVariants[variant as keyof typeof LanguageVariants]
      ?? LanguageVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LanguageIcon instead. */
export { LanguageIcon as Language };

const LaptopVariants = {
  "solid": LaptopIconSolid,
};

export const LaptopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LaptopVariants[variant as keyof typeof LaptopVariants]
      ?? LaptopVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LaptopIcon instead. */
export { LaptopIcon as Laptop };

const LayerGroupVariants = {
  "solid": LayerGroupIconSolid,
};

export const LayerGroupIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LayerGroupVariants[variant as keyof typeof LayerGroupVariants]
      ?? LayerGroupVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LayerGroupIcon instead. */
export { LayerGroupIcon as LayerGroup };

const LeafVariants = {
  "solid": LeafIconSolid,
};

export const LeafIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LeafVariants[variant as keyof typeof LeafVariants]
      ?? LeafVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LeafIcon instead. */
export { LeafIcon as Leaf };

const LifeRingVariants = {
  "solid": LifeRingIconSolid,
};

export const LifeRingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LifeRingVariants[variant as keyof typeof LifeRingVariants]
      ?? LifeRingVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LifeRingIcon instead. */
export { LifeRingIcon as LifeRing };

const LightbulbVariants = {
  "solid": LightbulbIconSolid,
};

export const LightbulbIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LightbulbVariants[variant as keyof typeof LightbulbVariants]
      ?? LightbulbVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LightbulbIcon instead. */
export { LightbulbIcon as Lightbulb };

const LipsVariants = {
  "solid": LipsIconSolid,
};

export const LipsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LipsVariants[variant as keyof typeof LipsVariants]
      ?? LipsVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LipsIcon instead. */
export { LipsIcon as Lips };

const ListVariants = {
  "solid": ListIconSolid,
};

export const ListIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ListVariants[variant as keyof typeof ListVariants]
      ?? ListVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ListIcon instead. */
export { ListIcon as List };

const LocationArrowVariants = {
  "solid": LocationArrowIconSolid,
};

export const LocationArrowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LocationArrowVariants[variant as keyof typeof LocationArrowVariants]
      ?? LocationArrowVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LocationArrowIcon instead. */
export { LocationArrowIcon as LocationArrow };

const LocationDotVariants = {
  "solid": LocationDotIconSolid,
};

export const LocationDotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LocationDotVariants[variant as keyof typeof LocationDotVariants]
      ?? LocationDotVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LocationDotIcon instead. */
export { LocationDotIcon as LocationDot };

const LockVariants = {
  "solid": LockIconSolid,
};

export const LockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LockVariants[variant as keyof typeof LockVariants]
      ?? LockVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LockIcon instead. */
export { LockIcon as Lock };

const LockOpenVariants = {
  "solid": LockOpenIconSolid,
};

export const LockOpenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LockOpenVariants[variant as keyof typeof LockOpenVariants]
      ?? LockOpenVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LockOpenIcon instead. */
export { LockOpenIcon as LockOpen };

const LotusVariants = {
  "solid": LotusIconSolid,
};

export const LotusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LotusVariants[variant as keyof typeof LotusVariants]
      ?? LotusVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LotusIcon instead. */
export { LotusIcon as Lotus };
