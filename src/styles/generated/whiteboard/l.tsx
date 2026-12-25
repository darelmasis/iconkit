import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  LandmarkIconSemibold,
  LandmarkAltIconSemibold,
  LanguageIconSemibold,
  LaptopIconSemibold,
  LayerGroupIconSemibold,
  LeafIconSemibold,
  LifeRingIconSemibold,
  LightbulbIconSemibold,
  LightbulbSlashIconSemibold,
  LinkSimpleIconSemibold,
  List12IconSemibold,
  ListDotsIconSemibold,
  ListMusicIconSemibold,
  LocationArrowIconSemibold,
  LocationDotIconSemibold,
  LockIconSemibold,
  LockOpenIconSemibold,
} from "../../../icons/static/whiteboard/l.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const LandmarkVariants = {
  "semibold": LandmarkIconSemibold,
};

export const LandmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LandmarkVariants[variant as keyof typeof LandmarkVariants]
      ?? LandmarkVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LandmarkIcon instead. */
export { LandmarkIcon as Landmark };

const LandmarkAltVariants = {
  "semibold": LandmarkAltIconSemibold,
};

export const LandmarkAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LandmarkAltVariants[variant as keyof typeof LandmarkAltVariants]
      ?? LandmarkAltVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LandmarkAltIcon instead. */
export { LandmarkAltIcon as LandmarkAlt };

const LanguageVariants = {
  "semibold": LanguageIconSemibold,
};

export const LanguageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LanguageVariants[variant as keyof typeof LanguageVariants]
      ?? LanguageVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LanguageIcon instead. */
export { LanguageIcon as Language };

const LaptopVariants = {
  "semibold": LaptopIconSemibold,
};

export const LaptopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LaptopVariants[variant as keyof typeof LaptopVariants]
      ?? LaptopVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LaptopIcon instead. */
export { LaptopIcon as Laptop };

const LayerGroupVariants = {
  "semibold": LayerGroupIconSemibold,
};

export const LayerGroupIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LayerGroupVariants[variant as keyof typeof LayerGroupVariants]
      ?? LayerGroupVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LayerGroupIcon instead. */
export { LayerGroupIcon as LayerGroup };

const LeafVariants = {
  "semibold": LeafIconSemibold,
};

export const LeafIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LeafVariants[variant as keyof typeof LeafVariants]
      ?? LeafVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LeafIcon instead. */
export { LeafIcon as Leaf };

const LifeRingVariants = {
  "semibold": LifeRingIconSemibold,
};

export const LifeRingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LifeRingVariants[variant as keyof typeof LifeRingVariants]
      ?? LifeRingVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LifeRingIcon instead. */
export { LifeRingIcon as LifeRing };

const LightbulbVariants = {
  "semibold": LightbulbIconSemibold,
};

export const LightbulbIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LightbulbVariants[variant as keyof typeof LightbulbVariants]
      ?? LightbulbVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LightbulbIcon instead. */
export { LightbulbIcon as Lightbulb };

const LightbulbSlashVariants = {
  "semibold": LightbulbSlashIconSemibold,
};

export const LightbulbSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LightbulbSlashVariants[variant as keyof typeof LightbulbSlashVariants]
      ?? LightbulbSlashVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LightbulbSlashIcon instead. */
export { LightbulbSlashIcon as LightbulbSlash };

const LinkSimpleVariants = {
  "semibold": LinkSimpleIconSemibold,
};

export const LinkSimpleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LinkSimpleVariants[variant as keyof typeof LinkSimpleVariants]
      ?? LinkSimpleVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LinkSimpleIcon instead. */
export { LinkSimpleIcon as LinkSimple };

const List12Variants = {
  "semibold": List12IconSemibold,
};

export const List12Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = List12Variants[variant as keyof typeof List12Variants]
      ?? List12Variants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use List12Icon instead. */
export { List12Icon as List12 };

const ListDotsVariants = {
  "semibold": ListDotsIconSemibold,
};

export const ListDotsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ListDotsVariants[variant as keyof typeof ListDotsVariants]
      ?? ListDotsVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ListDotsIcon instead. */
export { ListDotsIcon as ListDots };

const ListMusicVariants = {
  "semibold": ListMusicIconSemibold,
};

export const ListMusicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ListMusicVariants[variant as keyof typeof ListMusicVariants]
      ?? ListMusicVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ListMusicIcon instead. */
export { ListMusicIcon as ListMusic };

const LocationArrowVariants = {
  "semibold": LocationArrowIconSemibold,
};

export const LocationArrowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LocationArrowVariants[variant as keyof typeof LocationArrowVariants]
      ?? LocationArrowVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LocationArrowIcon instead. */
export { LocationArrowIcon as LocationArrow };

const LocationDotVariants = {
  "semibold": LocationDotIconSemibold,
};

export const LocationDotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LocationDotVariants[variant as keyof typeof LocationDotVariants]
      ?? LocationDotVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LocationDotIcon instead. */
export { LocationDotIcon as LocationDot };

const LockVariants = {
  "semibold": LockIconSemibold,
};

export const LockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LockVariants[variant as keyof typeof LockVariants]
      ?? LockVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LockIcon instead. */
export { LockIcon as Lock };

const LockOpenVariants = {
  "semibold": LockOpenIconSemibold,
};

export const LockOpenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LockOpenVariants[variant as keyof typeof LockOpenVariants]
      ?? LockOpenVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LockOpenIcon instead. */
export { LockOpenIcon as LockOpen };
