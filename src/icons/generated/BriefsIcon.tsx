import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BriefsIconLight as BriefsIconLightClassic, BriefsIconRegular as BriefsIconRegularClassic, BriefsIconSolid as BriefsIconSolidClassic, BriefsIconThin as BriefsIconThinClassic } from "../static/classic/b.js";
import { BriefsIconDefault as BriefsIconDefaultDuotone, BriefsIconLight as BriefsIconLightDuotone, BriefsIconRegular as BriefsIconRegularDuotone, BriefsIconThin as BriefsIconThinDuotone } from "../static/duotone/b.js";
import { BriefsIconLight as BriefsIconLightSharp, BriefsIconRegular as BriefsIconRegularSharp, BriefsIconSolid as BriefsIconSolidSharp, BriefsIconThin as BriefsIconThinSharp } from "../static/sharp/b.js";
import { BriefsIconLight as BriefsIconLightSharpDuotone, BriefsIconRegular as BriefsIconRegularSharpDuotone, BriefsIconSolid as BriefsIconSolidSharpDuotone, BriefsIconThin as BriefsIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BriefsIconLightClassic,
    "regular": BriefsIconRegularClassic,
    "solid": BriefsIconSolidClassic,
    "thin": BriefsIconThinClassic,
  },
  "duotone": {
    "default": BriefsIconDefaultDuotone,
    "light": BriefsIconLightDuotone,
    "regular": BriefsIconRegularDuotone,
    "thin": BriefsIconThinDuotone,
  },
  "sharp": {
    "light": BriefsIconLightSharp,
    "regular": BriefsIconRegularSharp,
    "solid": BriefsIconSolidSharp,
    "thin": BriefsIconThinSharp,
  },
  "sharp-duotone": {
    "light": BriefsIconLightSharpDuotone,
    "regular": BriefsIconRegularSharpDuotone,
    "solid": BriefsIconSolidSharpDuotone,
    "thin": BriefsIconThinSharpDuotone,
  },
};

export const BriefsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
