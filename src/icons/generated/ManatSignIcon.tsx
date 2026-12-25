import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ManatSignIconLight as ManatSignIconLightClassic, ManatSignIconRegular as ManatSignIconRegularClassic, ManatSignIconSolid as ManatSignIconSolidClassic, ManatSignIconThin as ManatSignIconThinClassic } from "../static/classic/m.js";
import { ManatSignIconDefault as ManatSignIconDefaultDuotone, ManatSignIconLight as ManatSignIconLightDuotone, ManatSignIconRegular as ManatSignIconRegularDuotone, ManatSignIconThin as ManatSignIconThinDuotone } from "../static/duotone/m.js";
import { ManatSignIconLight as ManatSignIconLightSharp, ManatSignIconRegular as ManatSignIconRegularSharp, ManatSignIconSolid as ManatSignIconSolidSharp, ManatSignIconThin as ManatSignIconThinSharp } from "../static/sharp/m.js";
import { ManatSignIconLight as ManatSignIconLightSharpDuotone, ManatSignIconRegular as ManatSignIconRegularSharpDuotone, ManatSignIconSolid as ManatSignIconSolidSharpDuotone, ManatSignIconThin as ManatSignIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ManatSignIconLightClassic,
    "regular": ManatSignIconRegularClassic,
    "solid": ManatSignIconSolidClassic,
    "thin": ManatSignIconThinClassic,
  },
  "duotone": {
    "default": ManatSignIconDefaultDuotone,
    "light": ManatSignIconLightDuotone,
    "regular": ManatSignIconRegularDuotone,
    "thin": ManatSignIconThinDuotone,
  },
  "sharp": {
    "light": ManatSignIconLightSharp,
    "regular": ManatSignIconRegularSharp,
    "solid": ManatSignIconSolidSharp,
    "thin": ManatSignIconThinSharp,
  },
  "sharp-duotone": {
    "light": ManatSignIconLightSharpDuotone,
    "regular": ManatSignIconRegularSharpDuotone,
    "solid": ManatSignIconSolidSharpDuotone,
    "thin": ManatSignIconThinSharpDuotone,
  },
};

export const ManatSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
