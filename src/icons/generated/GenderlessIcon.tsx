import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GenderlessIconLight as GenderlessIconLightClassic, GenderlessIconRegular as GenderlessIconRegularClassic, GenderlessIconSolid as GenderlessIconSolidClassic, GenderlessIconThin as GenderlessIconThinClassic } from "../static/classic/g.js";
import { GenderlessIconDefault as GenderlessIconDefaultDuotone, GenderlessIconLight as GenderlessIconLightDuotone, GenderlessIconRegular as GenderlessIconRegularDuotone, GenderlessIconThin as GenderlessIconThinDuotone } from "../static/duotone/g.js";
import { GenderlessIconLight as GenderlessIconLightSharp, GenderlessIconRegular as GenderlessIconRegularSharp, GenderlessIconSolid as GenderlessIconSolidSharp, GenderlessIconThin as GenderlessIconThinSharp } from "../static/sharp/g.js";
import { GenderlessIconLight as GenderlessIconLightSharpDuotone, GenderlessIconRegular as GenderlessIconRegularSharpDuotone, GenderlessIconSolid as GenderlessIconSolidSharpDuotone, GenderlessIconThin as GenderlessIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GenderlessIconLightClassic,
    "regular": GenderlessIconRegularClassic,
    "solid": GenderlessIconSolidClassic,
    "thin": GenderlessIconThinClassic,
  },
  "duotone": {
    "default": GenderlessIconDefaultDuotone,
    "light": GenderlessIconLightDuotone,
    "regular": GenderlessIconRegularDuotone,
    "thin": GenderlessIconThinDuotone,
  },
  "sharp": {
    "light": GenderlessIconLightSharp,
    "regular": GenderlessIconRegularSharp,
    "solid": GenderlessIconSolidSharp,
    "thin": GenderlessIconThinSharp,
  },
  "sharp-duotone": {
    "light": GenderlessIconLightSharpDuotone,
    "regular": GenderlessIconRegularSharpDuotone,
    "solid": GenderlessIconSolidSharpDuotone,
    "thin": GenderlessIconThinSharpDuotone,
  },
};

export const GenderlessIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
