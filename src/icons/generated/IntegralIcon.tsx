import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { IntegralIconLight as IntegralIconLightClassic, IntegralIconRegular as IntegralIconRegularClassic, IntegralIconSolid as IntegralIconSolidClassic, IntegralIconThin as IntegralIconThinClassic } from "../static/classic/i.js";
import { IntegralIconLight as IntegralIconLightDuotone, IntegralIconRegular as IntegralIconRegularDuotone, IntegralIconThin as IntegralIconThinDuotone } from "../static/duotone/i.js";
import { IntegralIconLight as IntegralIconLightSharp, IntegralIconRegular as IntegralIconRegularSharp, IntegralIconSolid as IntegralIconSolidSharp, IntegralIconThin as IntegralIconThinSharp } from "../static/sharp/i.js";
import { IntegralIconLight as IntegralIconLightSharpDuotone, IntegralIconRegular as IntegralIconRegularSharpDuotone, IntegralIconThin as IntegralIconThinSharpDuotone } from "../static/sharp-duotone/i.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": IntegralIconLightClassic,
    "regular": IntegralIconRegularClassic,
    "solid": IntegralIconSolidClassic,
    "thin": IntegralIconThinClassic,
  },
  "duotone": {
    "light": IntegralIconLightDuotone,
    "regular": IntegralIconRegularDuotone,
    "thin": IntegralIconThinDuotone,
  },
  "sharp": {
    "light": IntegralIconLightSharp,
    "regular": IntegralIconRegularSharp,
    "solid": IntegralIconSolidSharp,
    "thin": IntegralIconThinSharp,
  },
  "sharp-duotone": {
    "light": IntegralIconLightSharpDuotone,
    "regular": IntegralIconRegularSharpDuotone,
    "thin": IntegralIconThinSharpDuotone,
  },
};

export const IntegralIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
