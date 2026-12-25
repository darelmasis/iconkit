import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  LandmarkIconDuoSolid,
  LandmarkIconSolid,
  LanguageIconDuoSolid,
  LanguageIconSolid,
  LaptopIconDuoSolid,
  LaptopIconSolid,
  LayerGroupIconDuoSolid,
  LayerGroupIconSolid,
  LeafIconDuoSolid,
  LeafIconSolid,
  LifeRingIconDuoSolid,
  LifeRingIconSolid,
  LightbulbIconDuoSolid,
  LightbulbIconSolid,
  ListIconDuoSolid,
  ListIconSolid,
  LocationArrowIconDuoSolid,
  LocationArrowIconSolid,
  LocationDotIconDuoSolid,
  LocationDotIconSolid,
  LockIconDuoSolid,
  LockIconSolid,
  LockOpenIconDuoSolid,
  LockOpenIconSolid,
} from "../../../icons/static/notdog/l.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const LandmarkVariants = {
  "duo-solid": LandmarkIconDuoSolid,
  "solid": LandmarkIconSolid,
};

export const LandmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LandmarkVariants[variant as keyof typeof LandmarkVariants]
      ?? LandmarkVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LandmarkIcon instead. */
export { LandmarkIcon as Landmark };

const LanguageVariants = {
  "duo-solid": LanguageIconDuoSolid,
  "solid": LanguageIconSolid,
};

export const LanguageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LanguageVariants[variant as keyof typeof LanguageVariants]
      ?? LanguageVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LanguageIcon instead. */
export { LanguageIcon as Language };

const LaptopVariants = {
  "duo-solid": LaptopIconDuoSolid,
  "solid": LaptopIconSolid,
};

export const LaptopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LaptopVariants[variant as keyof typeof LaptopVariants]
      ?? LaptopVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LaptopIcon instead. */
export { LaptopIcon as Laptop };

const LayerGroupVariants = {
  "duo-solid": LayerGroupIconDuoSolid,
  "solid": LayerGroupIconSolid,
};

export const LayerGroupIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LayerGroupVariants[variant as keyof typeof LayerGroupVariants]
      ?? LayerGroupVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LayerGroupIcon instead. */
export { LayerGroupIcon as LayerGroup };

const LeafVariants = {
  "duo-solid": LeafIconDuoSolid,
  "solid": LeafIconSolid,
};

export const LeafIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LeafVariants[variant as keyof typeof LeafVariants]
      ?? LeafVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LeafIcon instead. */
export { LeafIcon as Leaf };

const LifeRingVariants = {
  "duo-solid": LifeRingIconDuoSolid,
  "solid": LifeRingIconSolid,
};

export const LifeRingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LifeRingVariants[variant as keyof typeof LifeRingVariants]
      ?? LifeRingVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LifeRingIcon instead. */
export { LifeRingIcon as LifeRing };

const LightbulbVariants = {
  "duo-solid": LightbulbIconDuoSolid,
  "solid": LightbulbIconSolid,
};

export const LightbulbIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LightbulbVariants[variant as keyof typeof LightbulbVariants]
      ?? LightbulbVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LightbulbIcon instead. */
export { LightbulbIcon as Lightbulb };

const ListVariants = {
  "duo-solid": ListIconDuoSolid,
  "solid": ListIconSolid,
};

export const ListIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ListVariants[variant as keyof typeof ListVariants]
      ?? ListVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ListIcon instead. */
export { ListIcon as List };

const LocationArrowVariants = {
  "duo-solid": LocationArrowIconDuoSolid,
  "solid": LocationArrowIconSolid,
};

export const LocationArrowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LocationArrowVariants[variant as keyof typeof LocationArrowVariants]
      ?? LocationArrowVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LocationArrowIcon instead. */
export { LocationArrowIcon as LocationArrow };

const LocationDotVariants = {
  "duo-solid": LocationDotIconDuoSolid,
  "solid": LocationDotIconSolid,
};

export const LocationDotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LocationDotVariants[variant as keyof typeof LocationDotVariants]
      ?? LocationDotVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LocationDotIcon instead. */
export { LocationDotIcon as LocationDot };

const LockVariants = {
  "duo-solid": LockIconDuoSolid,
  "solid": LockIconSolid,
};

export const LockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LockVariants[variant as keyof typeof LockVariants]
      ?? LockVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LockIcon instead. */
export { LockIcon as Lock };

const LockOpenVariants = {
  "duo-solid": LockOpenIconDuoSolid,
  "solid": LockOpenIconSolid,
};

export const LockOpenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LockOpenVariants[variant as keyof typeof LockOpenVariants]
      ?? LockOpenVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LockOpenIcon instead. */
export { LockOpenIcon as LockOpen };
