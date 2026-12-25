import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  LandmarkIconRegular,
  LanguageIconRegular,
  LaptopIconRegular,
  LayerGroupIconRegular,
  LeafIconRegular,
  LifeRingIconRegular,
  LightbulbIconRegular,
  ListIconRegular,
  LocationArrowIconRegular,
  LocationDotIconRegular,
  LockIconRegular,
  LockOpenIconRegular,
} from "../../../icons/static/chisel/l.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const LandmarkVariants = {
  "regular": LandmarkIconRegular,
};

export const LandmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LandmarkVariants[variant as keyof typeof LandmarkVariants]
      ?? LandmarkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LandmarkIcon instead. */
export { LandmarkIcon as Landmark };

const LanguageVariants = {
  "regular": LanguageIconRegular,
};

export const LanguageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LanguageVariants[variant as keyof typeof LanguageVariants]
      ?? LanguageVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LanguageIcon instead. */
export { LanguageIcon as Language };

const LaptopVariants = {
  "regular": LaptopIconRegular,
};

export const LaptopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LaptopVariants[variant as keyof typeof LaptopVariants]
      ?? LaptopVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LaptopIcon instead. */
export { LaptopIcon as Laptop };

const LayerGroupVariants = {
  "regular": LayerGroupIconRegular,
};

export const LayerGroupIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LayerGroupVariants[variant as keyof typeof LayerGroupVariants]
      ?? LayerGroupVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LayerGroupIcon instead. */
export { LayerGroupIcon as LayerGroup };

const LeafVariants = {
  "regular": LeafIconRegular,
};

export const LeafIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LeafVariants[variant as keyof typeof LeafVariants]
      ?? LeafVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LeafIcon instead. */
export { LeafIcon as Leaf };

const LifeRingVariants = {
  "regular": LifeRingIconRegular,
};

export const LifeRingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LifeRingVariants[variant as keyof typeof LifeRingVariants]
      ?? LifeRingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LifeRingIcon instead. */
export { LifeRingIcon as LifeRing };

const LightbulbVariants = {
  "regular": LightbulbIconRegular,
};

export const LightbulbIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LightbulbVariants[variant as keyof typeof LightbulbVariants]
      ?? LightbulbVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LightbulbIcon instead. */
export { LightbulbIcon as Lightbulb };

const ListVariants = {
  "regular": ListIconRegular,
};

export const ListIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ListVariants[variant as keyof typeof ListVariants]
      ?? ListVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ListIcon instead. */
export { ListIcon as List };

const LocationArrowVariants = {
  "regular": LocationArrowIconRegular,
};

export const LocationArrowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LocationArrowVariants[variant as keyof typeof LocationArrowVariants]
      ?? LocationArrowVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LocationArrowIcon instead. */
export { LocationArrowIcon as LocationArrow };

const LocationDotVariants = {
  "regular": LocationDotIconRegular,
};

export const LocationDotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LocationDotVariants[variant as keyof typeof LocationDotVariants]
      ?? LocationDotVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LocationDotIcon instead. */
export { LocationDotIcon as LocationDot };

const LockVariants = {
  "regular": LockIconRegular,
};

export const LockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LockVariants[variant as keyof typeof LockVariants]
      ?? LockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LockIcon instead. */
export { LockIcon as Lock };

const LockOpenVariants = {
  "regular": LockOpenIconRegular,
};

export const LockOpenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LockOpenVariants[variant as keyof typeof LockOpenVariants]
      ?? LockOpenVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LockOpenIcon instead. */
export { LockOpenIcon as LockOpen };
