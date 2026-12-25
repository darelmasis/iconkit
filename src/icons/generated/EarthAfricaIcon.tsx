import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EarthAfricaIconLight as EarthAfricaIconLightClassic, EarthAfricaIconRegular as EarthAfricaIconRegularClassic, EarthAfricaIconSolid as EarthAfricaIconSolidClassic, EarthAfricaIconThin as EarthAfricaIconThinClassic } from "../static/classic/e.js";
import { EarthAfricaIconDefault as EarthAfricaIconDefaultDuotone, EarthAfricaIconLight as EarthAfricaIconLightDuotone, EarthAfricaIconRegular as EarthAfricaIconRegularDuotone, EarthAfricaIconThin as EarthAfricaIconThinDuotone } from "../static/duotone/e.js";
import { EarthAfricaIconLight as EarthAfricaIconLightSharp, EarthAfricaIconRegular as EarthAfricaIconRegularSharp, EarthAfricaIconSolid as EarthAfricaIconSolidSharp, EarthAfricaIconThin as EarthAfricaIconThinSharp } from "../static/sharp/e.js";
import { EarthAfricaIconLight as EarthAfricaIconLightSharpDuotone, EarthAfricaIconRegular as EarthAfricaIconRegularSharpDuotone, EarthAfricaIconSolid as EarthAfricaIconSolidSharpDuotone, EarthAfricaIconThin as EarthAfricaIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": EarthAfricaIconLightClassic,
    "regular": EarthAfricaIconRegularClassic,
    "solid": EarthAfricaIconSolidClassic,
    "thin": EarthAfricaIconThinClassic,
  },
  "duotone": {
    "default": EarthAfricaIconDefaultDuotone,
    "light": EarthAfricaIconLightDuotone,
    "regular": EarthAfricaIconRegularDuotone,
    "thin": EarthAfricaIconThinDuotone,
  },
  "sharp": {
    "light": EarthAfricaIconLightSharp,
    "regular": EarthAfricaIconRegularSharp,
    "solid": EarthAfricaIconSolidSharp,
    "thin": EarthAfricaIconThinSharp,
  },
  "sharp-duotone": {
    "light": EarthAfricaIconLightSharpDuotone,
    "regular": EarthAfricaIconRegularSharpDuotone,
    "solid": EarthAfricaIconSolidSharpDuotone,
    "thin": EarthAfricaIconThinSharpDuotone,
  },
};

export const EarthAfricaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
