import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { KeySkeletonLeftRightIconLight as KeySkeletonLeftRightIconLightClassic, KeySkeletonLeftRightIconRegular as KeySkeletonLeftRightIconRegularClassic, KeySkeletonLeftRightIconSolid as KeySkeletonLeftRightIconSolidClassic, KeySkeletonLeftRightIconThin as KeySkeletonLeftRightIconThinClassic } from "../static/classic/k.js";
import { KeySkeletonLeftRightIconDefault as KeySkeletonLeftRightIconDefaultDuotone, KeySkeletonLeftRightIconLight as KeySkeletonLeftRightIconLightDuotone, KeySkeletonLeftRightIconRegular as KeySkeletonLeftRightIconRegularDuotone, KeySkeletonLeftRightIconThin as KeySkeletonLeftRightIconThinDuotone } from "../static/duotone/k.js";
import { KeySkeletonLeftRightIconLight as KeySkeletonLeftRightIconLightSharp, KeySkeletonLeftRightIconRegular as KeySkeletonLeftRightIconRegularSharp, KeySkeletonLeftRightIconSolid as KeySkeletonLeftRightIconSolidSharp, KeySkeletonLeftRightIconThin as KeySkeletonLeftRightIconThinSharp } from "../static/sharp/k.js";
import { KeySkeletonLeftRightIconLight as KeySkeletonLeftRightIconLightSharpDuotone, KeySkeletonLeftRightIconRegular as KeySkeletonLeftRightIconRegularSharpDuotone, KeySkeletonLeftRightIconSolid as KeySkeletonLeftRightIconSolidSharpDuotone, KeySkeletonLeftRightIconThin as KeySkeletonLeftRightIconThinSharpDuotone } from "../static/sharp-duotone/k.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": KeySkeletonLeftRightIconLightClassic,
    "regular": KeySkeletonLeftRightIconRegularClassic,
    "solid": KeySkeletonLeftRightIconSolidClassic,
    "thin": KeySkeletonLeftRightIconThinClassic,
  },
  "duotone": {
    "default": KeySkeletonLeftRightIconDefaultDuotone,
    "light": KeySkeletonLeftRightIconLightDuotone,
    "regular": KeySkeletonLeftRightIconRegularDuotone,
    "thin": KeySkeletonLeftRightIconThinDuotone,
  },
  "sharp": {
    "light": KeySkeletonLeftRightIconLightSharp,
    "regular": KeySkeletonLeftRightIconRegularSharp,
    "solid": KeySkeletonLeftRightIconSolidSharp,
    "thin": KeySkeletonLeftRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": KeySkeletonLeftRightIconLightSharpDuotone,
    "regular": KeySkeletonLeftRightIconRegularSharpDuotone,
    "solid": KeySkeletonLeftRightIconSolidSharpDuotone,
    "thin": KeySkeletonLeftRightIconThinSharpDuotone,
  },
};

export const KeySkeletonLeftRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
