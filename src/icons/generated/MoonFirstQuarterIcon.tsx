import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MoonFirstQuarterIconLight as MoonFirstQuarterIconLightClassic, MoonFirstQuarterIconRegular as MoonFirstQuarterIconRegularClassic, MoonFirstQuarterIconSolid as MoonFirstQuarterIconSolidClassic, MoonFirstQuarterIconThin as MoonFirstQuarterIconThinClassic } from "../static/classic/m.js";
import { MoonFirstQuarterIconDefault as MoonFirstQuarterIconDefaultDuotone, MoonFirstQuarterIconLight as MoonFirstQuarterIconLightDuotone, MoonFirstQuarterIconRegular as MoonFirstQuarterIconRegularDuotone, MoonFirstQuarterIconThin as MoonFirstQuarterIconThinDuotone } from "../static/duotone/m.js";
import { MoonFirstQuarterIconLight as MoonFirstQuarterIconLightSharp, MoonFirstQuarterIconRegular as MoonFirstQuarterIconRegularSharp, MoonFirstQuarterIconSolid as MoonFirstQuarterIconSolidSharp, MoonFirstQuarterIconThin as MoonFirstQuarterIconThinSharp } from "../static/sharp/m.js";
import { MoonFirstQuarterIconLight as MoonFirstQuarterIconLightSharpDuotone, MoonFirstQuarterIconRegular as MoonFirstQuarterIconRegularSharpDuotone, MoonFirstQuarterIconSolid as MoonFirstQuarterIconSolidSharpDuotone, MoonFirstQuarterIconThin as MoonFirstQuarterIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MoonFirstQuarterIconLightClassic,
    "regular": MoonFirstQuarterIconRegularClassic,
    "solid": MoonFirstQuarterIconSolidClassic,
    "thin": MoonFirstQuarterIconThinClassic,
  },
  "duotone": {
    "default": MoonFirstQuarterIconDefaultDuotone,
    "light": MoonFirstQuarterIconLightDuotone,
    "regular": MoonFirstQuarterIconRegularDuotone,
    "thin": MoonFirstQuarterIconThinDuotone,
  },
  "sharp": {
    "light": MoonFirstQuarterIconLightSharp,
    "regular": MoonFirstQuarterIconRegularSharp,
    "solid": MoonFirstQuarterIconSolidSharp,
    "thin": MoonFirstQuarterIconThinSharp,
  },
  "sharp-duotone": {
    "light": MoonFirstQuarterIconLightSharpDuotone,
    "regular": MoonFirstQuarterIconRegularSharpDuotone,
    "solid": MoonFirstQuarterIconSolidSharpDuotone,
    "thin": MoonFirstQuarterIconThinSharpDuotone,
  },
};

export const MoonFirstQuarterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
