import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChairOfficeIconLight as ChairOfficeIconLightClassic, ChairOfficeIconRegular as ChairOfficeIconRegularClassic, ChairOfficeIconSolid as ChairOfficeIconSolidClassic, ChairOfficeIconThin as ChairOfficeIconThinClassic } from "../static/classic/c.js";
import { ChairOfficeIconDefault as ChairOfficeIconDefaultDuotone, ChairOfficeIconLight as ChairOfficeIconLightDuotone, ChairOfficeIconRegular as ChairOfficeIconRegularDuotone, ChairOfficeIconThin as ChairOfficeIconThinDuotone } from "../static/duotone/c.js";
import { ChairOfficeIconLight as ChairOfficeIconLightSharp, ChairOfficeIconRegular as ChairOfficeIconRegularSharp, ChairOfficeIconSolid as ChairOfficeIconSolidSharp, ChairOfficeIconThin as ChairOfficeIconThinSharp } from "../static/sharp/c.js";
import { ChairOfficeIconLight as ChairOfficeIconLightSharpDuotone, ChairOfficeIconRegular as ChairOfficeIconRegularSharpDuotone, ChairOfficeIconSolid as ChairOfficeIconSolidSharpDuotone, ChairOfficeIconThin as ChairOfficeIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChairOfficeIconLightClassic,
    "regular": ChairOfficeIconRegularClassic,
    "solid": ChairOfficeIconSolidClassic,
    "thin": ChairOfficeIconThinClassic,
  },
  "duotone": {
    "default": ChairOfficeIconDefaultDuotone,
    "light": ChairOfficeIconLightDuotone,
    "regular": ChairOfficeIconRegularDuotone,
    "thin": ChairOfficeIconThinDuotone,
  },
  "sharp": {
    "light": ChairOfficeIconLightSharp,
    "regular": ChairOfficeIconRegularSharp,
    "solid": ChairOfficeIconSolidSharp,
    "thin": ChairOfficeIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChairOfficeIconLightSharpDuotone,
    "regular": ChairOfficeIconRegularSharpDuotone,
    "solid": ChairOfficeIconSolidSharpDuotone,
    "thin": ChairOfficeIconThinSharpDuotone,
  },
};

export const ChairOfficeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
