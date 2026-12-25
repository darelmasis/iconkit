import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  LandmarkIconDuoRegular,
  LandmarkIconFillRegular,
  LandmarkIconRegular,
  LanguageIconDuoRegular,
  LanguageIconFillRegular,
  LanguageIconRegular,
  LaptopIconDuoRegular,
  LaptopIconFillRegular,
  LaptopIconRegular,
  LayerGroupIconDuoRegular,
  LayerGroupIconFillRegular,
  LayerGroupIconRegular,
  LeafIconDuoRegular,
  LeafIconFillRegular,
  LeafIconRegular,
  LifeRingIconDuoRegular,
  LifeRingIconFillRegular,
  LifeRingIconRegular,
  LightbulbIconDuoRegular,
  LightbulbIconFillRegular,
  LightbulbIconRegular,
  ListIconDuoRegular,
  ListIconFillRegular,
  ListIconRegular,
  List12IconDuoRegular,
  List12IconFillRegular,
  List12IconRegular,
  LocationArrowIconDuoRegular,
  LocationArrowIconFillRegular,
  LocationArrowIconRegular,
  LocationDotIconDuoRegular,
  LocationDotIconFillRegular,
  LocationDotIconRegular,
  LockIconDuoRegular,
  LockIconFillRegular,
  LockIconRegular,
  LockOpenIconDuoRegular,
  LockOpenIconFillRegular,
  LockOpenIconRegular,
} from "../../../icons/static/jelly/l.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const LandmarkVariants = {
  "duo-regular": LandmarkIconDuoRegular,
  "fill-regular": LandmarkIconFillRegular,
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
  "fill-regular": LanguageIconFillRegular,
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
  "fill-regular": LaptopIconFillRegular,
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
  "fill-regular": LayerGroupIconFillRegular,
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
  "fill-regular": LeafIconFillRegular,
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
  "fill-regular": LifeRingIconFillRegular,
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
  "fill-regular": LightbulbIconFillRegular,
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
  "fill-regular": ListIconFillRegular,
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

const List12Variants = {
  "duo-regular": List12IconDuoRegular,
  "fill-regular": List12IconFillRegular,
  "regular": List12IconRegular,
};

export const List12Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = List12Variants[variant as keyof typeof List12Variants]
      ?? List12Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use List12Icon instead. */
export { List12Icon as List12 };

const LocationArrowVariants = {
  "duo-regular": LocationArrowIconDuoRegular,
  "fill-regular": LocationArrowIconFillRegular,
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
  "fill-regular": LocationDotIconFillRegular,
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
  "fill-regular": LockIconFillRegular,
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
  "fill-regular": LockOpenIconFillRegular,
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
