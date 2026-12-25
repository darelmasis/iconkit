import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BedAltIconLight as BedAltIconLightClassic, BedAltIconRegular as BedAltIconRegularClassic, BedAltIconSolid as BedAltIconSolidClassic, BedAltIconThin as BedAltIconThinClassic } from "../static/classic/b.js";
import { BedAltIconDefault as BedAltIconDefaultDuotone, BedAltIconLight as BedAltIconLightDuotone, BedAltIconRegular as BedAltIconRegularDuotone, BedAltIconThin as BedAltIconThinDuotone } from "../static/duotone/b.js";
import { BedAltIconLight as BedAltIconLightSharp, BedAltIconRegular as BedAltIconRegularSharp, BedAltIconSolid as BedAltIconSolidSharp, BedAltIconThin as BedAltIconThinSharp } from "../static/sharp/b.js";
import { BedAltIconLight as BedAltIconLightSharpDuotone, BedAltIconRegular as BedAltIconRegularSharpDuotone, BedAltIconSolid as BedAltIconSolidSharpDuotone, BedAltIconThin as BedAltIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BedAltIconLightClassic,
    "regular": BedAltIconRegularClassic,
    "solid": BedAltIconSolidClassic,
    "thin": BedAltIconThinClassic,
  },
  "duotone": {
    "default": BedAltIconDefaultDuotone,
    "light": BedAltIconLightDuotone,
    "regular": BedAltIconRegularDuotone,
    "thin": BedAltIconThinDuotone,
  },
  "sharp": {
    "light": BedAltIconLightSharp,
    "regular": BedAltIconRegularSharp,
    "solid": BedAltIconSolidSharp,
    "thin": BedAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": BedAltIconLightSharpDuotone,
    "regular": BedAltIconRegularSharpDuotone,
    "solid": BedAltIconSolidSharpDuotone,
    "thin": BedAltIconThinSharpDuotone,
  },
};

export const BedAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
