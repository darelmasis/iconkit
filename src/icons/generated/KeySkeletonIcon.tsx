import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { KeySkeletonIconLight as KeySkeletonIconLightClassic, KeySkeletonIconRegular as KeySkeletonIconRegularClassic, KeySkeletonIconSolid as KeySkeletonIconSolidClassic, KeySkeletonIconThin as KeySkeletonIconThinClassic } from "../static/classic/k.js";
import { KeySkeletonIconDefault as KeySkeletonIconDefaultDuotone, KeySkeletonIconLight as KeySkeletonIconLightDuotone, KeySkeletonIconRegular as KeySkeletonIconRegularDuotone, KeySkeletonIconThin as KeySkeletonIconThinDuotone } from "../static/duotone/k.js";
import { KeySkeletonIconLight as KeySkeletonIconLightSharp, KeySkeletonIconRegular as KeySkeletonIconRegularSharp, KeySkeletonIconSolid as KeySkeletonIconSolidSharp, KeySkeletonIconThin as KeySkeletonIconThinSharp } from "../static/sharp/k.js";
import { KeySkeletonIconLight as KeySkeletonIconLightSharpDuotone, KeySkeletonIconRegular as KeySkeletonIconRegularSharpDuotone, KeySkeletonIconSolid as KeySkeletonIconSolidSharpDuotone, KeySkeletonIconThin as KeySkeletonIconThinSharpDuotone } from "../static/sharp-duotone/k.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": KeySkeletonIconLightClassic,
    "regular": KeySkeletonIconRegularClassic,
    "solid": KeySkeletonIconSolidClassic,
    "thin": KeySkeletonIconThinClassic,
  },
  "duotone": {
    "default": KeySkeletonIconDefaultDuotone,
    "light": KeySkeletonIconLightDuotone,
    "regular": KeySkeletonIconRegularDuotone,
    "thin": KeySkeletonIconThinDuotone,
  },
  "sharp": {
    "light": KeySkeletonIconLightSharp,
    "regular": KeySkeletonIconRegularSharp,
    "solid": KeySkeletonIconSolidSharp,
    "thin": KeySkeletonIconThinSharp,
  },
  "sharp-duotone": {
    "light": KeySkeletonIconLightSharpDuotone,
    "regular": KeySkeletonIconRegularSharpDuotone,
    "solid": KeySkeletonIconSolidSharpDuotone,
    "thin": KeySkeletonIconThinSharpDuotone,
  },
};

export const KeySkeletonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
