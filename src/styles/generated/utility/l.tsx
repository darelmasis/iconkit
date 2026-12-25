import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  LandmarkIconDuoSemibold,
  LandmarkIconFillSemibold,
  LandmarkIconSemibold,
  LandmarkAltIconDuoSemibold,
  LandmarkAltIconFillSemibold,
  LandmarkAltIconSemibold,
  LanguageIconDuoSemibold,
  LanguageIconFillSemibold,
  LanguageIconSemibold,
  LaptopIconDuoSemibold,
  LaptopIconFillSemibold,
  LaptopIconSemibold,
  LayerGroupIconDuoSemibold,
  LayerGroupIconFillSemibold,
  LayerGroupIconSemibold,
  LeafIconDuoSemibold,
  LeafIconFillSemibold,
  LeafIconSemibold,
  LifeRingIconDuoSemibold,
  LifeRingIconFillSemibold,
  LifeRingIconSemibold,
  LightbulbIconDuoSemibold,
  LightbulbIconFillSemibold,
  LightbulbIconSemibold,
  LightbulbSlashIconDuoSemibold,
  LightbulbSlashIconFillSemibold,
  LightbulbSlashIconSemibold,
  LinkSimpleIconDuoSemibold,
  LinkSimpleIconFillSemibold,
  LinkSimpleIconSemibold,
  List12IconDuoSemibold,
  List12IconFillSemibold,
  List12IconSemibold,
  ListDotsIconDuoSemibold,
  ListDotsIconFillSemibold,
  ListDotsIconSemibold,
  ListMusicIconDuoSemibold,
  ListMusicIconFillSemibold,
  ListMusicIconSemibold,
  LocationArrowIconDuoSemibold,
  LocationArrowIconFillSemibold,
  LocationArrowIconSemibold,
  LocationDotIconDuoSemibold,
  LocationDotIconFillSemibold,
  LocationDotIconSemibold,
  LockIconDuoSemibold,
  LockIconFillSemibold,
  LockIconSemibold,
  LockOpenIconDuoSemibold,
  LockOpenIconFillSemibold,
  LockOpenIconSemibold,
} from "../../../icons/static/utility/l.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const LandmarkVariants = {
  "duo-semibold": LandmarkIconDuoSemibold,
  "fill-semibold": LandmarkIconFillSemibold,
  "semibold": LandmarkIconSemibold,
};

export const LandmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LandmarkVariants[variant as keyof typeof LandmarkVariants]
      ?? LandmarkVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LandmarkIcon instead. */
export { LandmarkIcon as Landmark };

const LandmarkAltVariants = {
  "duo-semibold": LandmarkAltIconDuoSemibold,
  "fill-semibold": LandmarkAltIconFillSemibold,
  "semibold": LandmarkAltIconSemibold,
};

export const LandmarkAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LandmarkAltVariants[variant as keyof typeof LandmarkAltVariants]
      ?? LandmarkAltVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LandmarkAltIcon instead. */
export { LandmarkAltIcon as LandmarkAlt };

const LanguageVariants = {
  "duo-semibold": LanguageIconDuoSemibold,
  "fill-semibold": LanguageIconFillSemibold,
  "semibold": LanguageIconSemibold,
};

export const LanguageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LanguageVariants[variant as keyof typeof LanguageVariants]
      ?? LanguageVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LanguageIcon instead. */
export { LanguageIcon as Language };

const LaptopVariants = {
  "duo-semibold": LaptopIconDuoSemibold,
  "fill-semibold": LaptopIconFillSemibold,
  "semibold": LaptopIconSemibold,
};

export const LaptopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LaptopVariants[variant as keyof typeof LaptopVariants]
      ?? LaptopVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LaptopIcon instead. */
export { LaptopIcon as Laptop };

const LayerGroupVariants = {
  "duo-semibold": LayerGroupIconDuoSemibold,
  "fill-semibold": LayerGroupIconFillSemibold,
  "semibold": LayerGroupIconSemibold,
};

export const LayerGroupIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LayerGroupVariants[variant as keyof typeof LayerGroupVariants]
      ?? LayerGroupVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LayerGroupIcon instead. */
export { LayerGroupIcon as LayerGroup };

const LeafVariants = {
  "duo-semibold": LeafIconDuoSemibold,
  "fill-semibold": LeafIconFillSemibold,
  "semibold": LeafIconSemibold,
};

export const LeafIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LeafVariants[variant as keyof typeof LeafVariants]
      ?? LeafVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LeafIcon instead. */
export { LeafIcon as Leaf };

const LifeRingVariants = {
  "duo-semibold": LifeRingIconDuoSemibold,
  "fill-semibold": LifeRingIconFillSemibold,
  "semibold": LifeRingIconSemibold,
};

export const LifeRingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LifeRingVariants[variant as keyof typeof LifeRingVariants]
      ?? LifeRingVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LifeRingIcon instead. */
export { LifeRingIcon as LifeRing };

const LightbulbVariants = {
  "duo-semibold": LightbulbIconDuoSemibold,
  "fill-semibold": LightbulbIconFillSemibold,
  "semibold": LightbulbIconSemibold,
};

export const LightbulbIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LightbulbVariants[variant as keyof typeof LightbulbVariants]
      ?? LightbulbVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LightbulbIcon instead. */
export { LightbulbIcon as Lightbulb };

const LightbulbSlashVariants = {
  "duo-semibold": LightbulbSlashIconDuoSemibold,
  "fill-semibold": LightbulbSlashIconFillSemibold,
  "semibold": LightbulbSlashIconSemibold,
};

export const LightbulbSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LightbulbSlashVariants[variant as keyof typeof LightbulbSlashVariants]
      ?? LightbulbSlashVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LightbulbSlashIcon instead. */
export { LightbulbSlashIcon as LightbulbSlash };

const LinkSimpleVariants = {
  "duo-semibold": LinkSimpleIconDuoSemibold,
  "fill-semibold": LinkSimpleIconFillSemibold,
  "semibold": LinkSimpleIconSemibold,
};

export const LinkSimpleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LinkSimpleVariants[variant as keyof typeof LinkSimpleVariants]
      ?? LinkSimpleVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LinkSimpleIcon instead. */
export { LinkSimpleIcon as LinkSimple };

const List12Variants = {
  "duo-semibold": List12IconDuoSemibold,
  "fill-semibold": List12IconFillSemibold,
  "semibold": List12IconSemibold,
};

export const List12Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = List12Variants[variant as keyof typeof List12Variants]
      ?? List12Variants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use List12Icon instead. */
export { List12Icon as List12 };

const ListDotsVariants = {
  "duo-semibold": ListDotsIconDuoSemibold,
  "fill-semibold": ListDotsIconFillSemibold,
  "semibold": ListDotsIconSemibold,
};

export const ListDotsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ListDotsVariants[variant as keyof typeof ListDotsVariants]
      ?? ListDotsVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ListDotsIcon instead. */
export { ListDotsIcon as ListDots };

const ListMusicVariants = {
  "duo-semibold": ListMusicIconDuoSemibold,
  "fill-semibold": ListMusicIconFillSemibold,
  "semibold": ListMusicIconSemibold,
};

export const ListMusicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ListMusicVariants[variant as keyof typeof ListMusicVariants]
      ?? ListMusicVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ListMusicIcon instead. */
export { ListMusicIcon as ListMusic };

const LocationArrowVariants = {
  "duo-semibold": LocationArrowIconDuoSemibold,
  "fill-semibold": LocationArrowIconFillSemibold,
  "semibold": LocationArrowIconSemibold,
};

export const LocationArrowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LocationArrowVariants[variant as keyof typeof LocationArrowVariants]
      ?? LocationArrowVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LocationArrowIcon instead. */
export { LocationArrowIcon as LocationArrow };

const LocationDotVariants = {
  "duo-semibold": LocationDotIconDuoSemibold,
  "fill-semibold": LocationDotIconFillSemibold,
  "semibold": LocationDotIconSemibold,
};

export const LocationDotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LocationDotVariants[variant as keyof typeof LocationDotVariants]
      ?? LocationDotVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LocationDotIcon instead. */
export { LocationDotIcon as LocationDot };

const LockVariants = {
  "duo-semibold": LockIconDuoSemibold,
  "fill-semibold": LockIconFillSemibold,
  "semibold": LockIconSemibold,
};

export const LockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LockVariants[variant as keyof typeof LockVariants]
      ?? LockVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LockIcon instead. */
export { LockIcon as Lock };

const LockOpenVariants = {
  "duo-semibold": LockOpenIconDuoSemibold,
  "fill-semibold": LockOpenIconFillSemibold,
  "semibold": LockOpenIconSemibold,
};

export const LockOpenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LockOpenVariants[variant as keyof typeof LockOpenVariants]
      ?? LockOpenVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LockOpenIcon instead. */
export { LockOpenIcon as LockOpen };
