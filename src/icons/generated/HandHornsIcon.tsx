import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandHornsIconLight as HandHornsIconLightClassic, HandHornsIconRegular as HandHornsIconRegularClassic, HandHornsIconSolid as HandHornsIconSolidClassic, HandHornsIconThin as HandHornsIconThinClassic } from "../static/classic/h.js";
import { HandHornsIconDefault as HandHornsIconDefaultDuotone, HandHornsIconLight as HandHornsIconLightDuotone, HandHornsIconRegular as HandHornsIconRegularDuotone, HandHornsIconThin as HandHornsIconThinDuotone } from "../static/duotone/h.js";
import { HandHornsIconLight as HandHornsIconLightSharp, HandHornsIconRegular as HandHornsIconRegularSharp, HandHornsIconSolid as HandHornsIconSolidSharp, HandHornsIconThin as HandHornsIconThinSharp } from "../static/sharp/h.js";
import { HandHornsIconLight as HandHornsIconLightSharpDuotone, HandHornsIconRegular as HandHornsIconRegularSharpDuotone, HandHornsIconSolid as HandHornsIconSolidSharpDuotone, HandHornsIconThin as HandHornsIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandHornsIconLightClassic,
    "regular": HandHornsIconRegularClassic,
    "solid": HandHornsIconSolidClassic,
    "thin": HandHornsIconThinClassic,
  },
  "duotone": {
    "default": HandHornsIconDefaultDuotone,
    "light": HandHornsIconLightDuotone,
    "regular": HandHornsIconRegularDuotone,
    "thin": HandHornsIconThinDuotone,
  },
  "sharp": {
    "light": HandHornsIconLightSharp,
    "regular": HandHornsIconRegularSharp,
    "solid": HandHornsIconSolidSharp,
    "thin": HandHornsIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandHornsIconLightSharpDuotone,
    "regular": HandHornsIconRegularSharpDuotone,
    "solid": HandHornsIconSolidSharpDuotone,
    "thin": HandHornsIconThinSharpDuotone,
  },
};

export const HandHornsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
