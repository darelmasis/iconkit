import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  LandmarkIconDuoRegular,
  LandmarkIconPressDuoRegular,
  LandmarkIconPressRegular,
  LandmarkIconRegular,
  LanguageIconDuoRegular,
  LanguageIconPressDuoRegular,
  LanguageIconPressRegular,
  LanguageIconRegular,
  LaptopIconDuoRegular,
  LaptopIconPressDuoRegular,
  LaptopIconPressRegular,
  LaptopIconRegular,
  LayerGroupIconDuoRegular,
  LayerGroupIconPressDuoRegular,
  LayerGroupIconPressRegular,
  LayerGroupIconRegular,
  LeafIconDuoRegular,
  LeafIconPressDuoRegular,
  LeafIconPressRegular,
  LeafIconRegular,
  LifeRingIconDuoRegular,
  LifeRingIconPressDuoRegular,
  LifeRingIconPressRegular,
  LifeRingIconRegular,
  LightbulbIconDuoRegular,
  LightbulbIconPressDuoRegular,
  LightbulbIconPressRegular,
  LightbulbIconRegular,
  ListIconDuoRegular,
  ListIconPressDuoRegular,
  ListIconPressRegular,
  ListIconRegular,
  LocationArrowIconDuoRegular,
  LocationArrowIconPressDuoRegular,
  LocationArrowIconPressRegular,
  LocationArrowIconRegular,
  LocationDotIconDuoRegular,
  LocationDotIconPressDuoRegular,
  LocationDotIconPressRegular,
  LocationDotIconRegular,
  LockIconDuoRegular,
  LockIconPressDuoRegular,
  LockIconPressRegular,
  LockIconRegular,
  LockOpenIconDuoRegular,
  LockOpenIconPressDuoRegular,
  LockOpenIconPressRegular,
  LockOpenIconRegular,
} from "../../../icons/static/slab/l.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const LandmarkVariants = {
  "duo-regular": LandmarkIconDuoRegular,
  "press-duo-regular": LandmarkIconPressDuoRegular,
  "press-regular": LandmarkIconPressRegular,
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
  "duo-regular": LanguageIconDuoRegular,
  "press-duo-regular": LanguageIconPressDuoRegular,
  "press-regular": LanguageIconPressRegular,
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
  "duo-regular": LaptopIconDuoRegular,
  "press-duo-regular": LaptopIconPressDuoRegular,
  "press-regular": LaptopIconPressRegular,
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
  "duo-regular": LayerGroupIconDuoRegular,
  "press-duo-regular": LayerGroupIconPressDuoRegular,
  "press-regular": LayerGroupIconPressRegular,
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
  "duo-regular": LeafIconDuoRegular,
  "press-duo-regular": LeafIconPressDuoRegular,
  "press-regular": LeafIconPressRegular,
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
  "duo-regular": LifeRingIconDuoRegular,
  "press-duo-regular": LifeRingIconPressDuoRegular,
  "press-regular": LifeRingIconPressRegular,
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
  "duo-regular": LightbulbIconDuoRegular,
  "press-duo-regular": LightbulbIconPressDuoRegular,
  "press-regular": LightbulbIconPressRegular,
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
  "duo-regular": ListIconDuoRegular,
  "press-duo-regular": ListIconPressDuoRegular,
  "press-regular": ListIconPressRegular,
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
  "duo-regular": LocationArrowIconDuoRegular,
  "press-duo-regular": LocationArrowIconPressDuoRegular,
  "press-regular": LocationArrowIconPressRegular,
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
  "duo-regular": LocationDotIconDuoRegular,
  "press-duo-regular": LocationDotIconPressDuoRegular,
  "press-regular": LocationDotIconPressRegular,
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
  "duo-regular": LockIconDuoRegular,
  "press-duo-regular": LockIconPressDuoRegular,
  "press-regular": LockIconPressRegular,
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
  "duo-regular": LockOpenIconDuoRegular,
  "press-duo-regular": LockOpenIconPressDuoRegular,
  "press-regular": LockOpenIconPressRegular,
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
