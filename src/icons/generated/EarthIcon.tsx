import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EarthIconLight as EarthIconLightClassic, EarthIconRegular as EarthIconRegularClassic, EarthIconSolid as EarthIconSolidClassic, EarthIconThin as EarthIconThinClassic } from "../static/classic/e.js";
import { EarthIconDefault as EarthIconDefaultDuotone, EarthIconLight as EarthIconLightDuotone, EarthIconRegular as EarthIconRegularDuotone, EarthIconThin as EarthIconThinDuotone } from "../static/duotone/e.js";
import { EarthIconLight as EarthIconLightSharp, EarthIconRegular as EarthIconRegularSharp, EarthIconSolid as EarthIconSolidSharp, EarthIconThin as EarthIconThinSharp } from "../static/sharp/e.js";
import { EarthIconLight as EarthIconLightSharpDuotone, EarthIconRegular as EarthIconRegularSharpDuotone, EarthIconSolid as EarthIconSolidSharpDuotone, EarthIconThin as EarthIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": EarthIconLightClassic,
    "regular": EarthIconRegularClassic,
    "solid": EarthIconSolidClassic,
    "thin": EarthIconThinClassic,
  },
  "duotone": {
    "default": EarthIconDefaultDuotone,
    "light": EarthIconLightDuotone,
    "regular": EarthIconRegularDuotone,
    "thin": EarthIconThinDuotone,
  },
  "sharp": {
    "light": EarthIconLightSharp,
    "regular": EarthIconRegularSharp,
    "solid": EarthIconSolidSharp,
    "thin": EarthIconThinSharp,
  },
  "sharp-duotone": {
    "light": EarthIconLightSharpDuotone,
    "regular": EarthIconRegularSharpDuotone,
    "solid": EarthIconSolidSharpDuotone,
    "thin": EarthIconThinSharpDuotone,
  },
};

export const EarthIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
