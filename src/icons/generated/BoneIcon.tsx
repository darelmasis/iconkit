import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BoneIconLight as BoneIconLightClassic, BoneIconRegular as BoneIconRegularClassic, BoneIconSolid as BoneIconSolidClassic, BoneIconThin as BoneIconThinClassic } from "../static/classic/b.js";
import { BoneIconLight as BoneIconLightDuotone, BoneIconRegular as BoneIconRegularDuotone, BoneIconThin as BoneIconThinDuotone } from "../static/duotone/b.js";
import { BoneIconLight as BoneIconLightSharp, BoneIconRegular as BoneIconRegularSharp, BoneIconSolid as BoneIconSolidSharp, BoneIconThin as BoneIconThinSharp } from "../static/sharp/b.js";
import { BoneIconLight as BoneIconLightSharpDuotone, BoneIconRegular as BoneIconRegularSharpDuotone, BoneIconThin as BoneIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BoneIconLightClassic,
    "regular": BoneIconRegularClassic,
    "solid": BoneIconSolidClassic,
    "thin": BoneIconThinClassic,
  },
  "duotone": {
    "light": BoneIconLightDuotone,
    "regular": BoneIconRegularDuotone,
    "thin": BoneIconThinDuotone,
  },
  "sharp": {
    "light": BoneIconLightSharp,
    "regular": BoneIconRegularSharp,
    "solid": BoneIconSolidSharp,
    "thin": BoneIconThinSharp,
  },
  "sharp-duotone": {
    "light": BoneIconLightSharpDuotone,
    "regular": BoneIconRegularSharpDuotone,
    "thin": BoneIconThinSharpDuotone,
  },
};

export const BoneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
