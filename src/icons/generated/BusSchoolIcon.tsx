import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BusSchoolIconLight as BusSchoolIconLightClassic, BusSchoolIconRegular as BusSchoolIconRegularClassic, BusSchoolIconSolid as BusSchoolIconSolidClassic, BusSchoolIconThin as BusSchoolIconThinClassic } from "../static/classic/b.js";
import { BusSchoolIconDefault as BusSchoolIconDefaultDuotone, BusSchoolIconLight as BusSchoolIconLightDuotone, BusSchoolIconRegular as BusSchoolIconRegularDuotone, BusSchoolIconThin as BusSchoolIconThinDuotone } from "../static/duotone/b.js";
import { BusSchoolIconLight as BusSchoolIconLightSharp, BusSchoolIconRegular as BusSchoolIconRegularSharp, BusSchoolIconSolid as BusSchoolIconSolidSharp, BusSchoolIconThin as BusSchoolIconThinSharp } from "../static/sharp/b.js";
import { BusSchoolIconLight as BusSchoolIconLightSharpDuotone, BusSchoolIconRegular as BusSchoolIconRegularSharpDuotone, BusSchoolIconSolid as BusSchoolIconSolidSharpDuotone, BusSchoolIconThin as BusSchoolIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BusSchoolIconLightClassic,
    "regular": BusSchoolIconRegularClassic,
    "solid": BusSchoolIconSolidClassic,
    "thin": BusSchoolIconThinClassic,
  },
  "duotone": {
    "default": BusSchoolIconDefaultDuotone,
    "light": BusSchoolIconLightDuotone,
    "regular": BusSchoolIconRegularDuotone,
    "thin": BusSchoolIconThinDuotone,
  },
  "sharp": {
    "light": BusSchoolIconLightSharp,
    "regular": BusSchoolIconRegularSharp,
    "solid": BusSchoolIconSolidSharp,
    "thin": BusSchoolIconThinSharp,
  },
  "sharp-duotone": {
    "light": BusSchoolIconLightSharpDuotone,
    "regular": BusSchoolIconRegularSharpDuotone,
    "solid": BusSchoolIconSolidSharpDuotone,
    "thin": BusSchoolIconThinSharpDuotone,
  },
};

export const BusSchoolIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
