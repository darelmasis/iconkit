import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BedBunkIconLight as BedBunkIconLightClassic, BedBunkIconRegular as BedBunkIconRegularClassic, BedBunkIconSolid as BedBunkIconSolidClassic, BedBunkIconThin as BedBunkIconThinClassic } from "../static/classic/b.js";
import { BedBunkIconDefault as BedBunkIconDefaultDuotone, BedBunkIconLight as BedBunkIconLightDuotone, BedBunkIconRegular as BedBunkIconRegularDuotone, BedBunkIconThin as BedBunkIconThinDuotone } from "../static/duotone/b.js";
import { BedBunkIconLight as BedBunkIconLightSharp, BedBunkIconRegular as BedBunkIconRegularSharp, BedBunkIconSolid as BedBunkIconSolidSharp, BedBunkIconThin as BedBunkIconThinSharp } from "../static/sharp/b.js";
import { BedBunkIconLight as BedBunkIconLightSharpDuotone, BedBunkIconRegular as BedBunkIconRegularSharpDuotone, BedBunkIconSolid as BedBunkIconSolidSharpDuotone, BedBunkIconThin as BedBunkIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BedBunkIconLightClassic,
    "regular": BedBunkIconRegularClassic,
    "solid": BedBunkIconSolidClassic,
    "thin": BedBunkIconThinClassic,
  },
  "duotone": {
    "default": BedBunkIconDefaultDuotone,
    "light": BedBunkIconLightDuotone,
    "regular": BedBunkIconRegularDuotone,
    "thin": BedBunkIconThinDuotone,
  },
  "sharp": {
    "light": BedBunkIconLightSharp,
    "regular": BedBunkIconRegularSharp,
    "solid": BedBunkIconSolidSharp,
    "thin": BedBunkIconThinSharp,
  },
  "sharp-duotone": {
    "light": BedBunkIconLightSharpDuotone,
    "regular": BedBunkIconRegularSharpDuotone,
    "solid": BedBunkIconSolidSharpDuotone,
    "thin": BedBunkIconThinSharpDuotone,
  },
};

export const BedBunkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
