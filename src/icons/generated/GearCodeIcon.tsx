import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GearCodeIconLight as GearCodeIconLightClassic, GearCodeIconRegular as GearCodeIconRegularClassic, GearCodeIconSolid as GearCodeIconSolidClassic, GearCodeIconThin as GearCodeIconThinClassic } from "../static/classic/g.js";
import { GearCodeIconDefault as GearCodeIconDefaultDuotone, GearCodeIconLight as GearCodeIconLightDuotone, GearCodeIconRegular as GearCodeIconRegularDuotone, GearCodeIconThin as GearCodeIconThinDuotone } from "../static/duotone/g.js";
import { GearCodeIconLight as GearCodeIconLightSharp, GearCodeIconRegular as GearCodeIconRegularSharp, GearCodeIconSolid as GearCodeIconSolidSharp, GearCodeIconThin as GearCodeIconThinSharp } from "../static/sharp/g.js";
import { GearCodeIconLight as GearCodeIconLightSharpDuotone, GearCodeIconRegular as GearCodeIconRegularSharpDuotone, GearCodeIconSolid as GearCodeIconSolidSharpDuotone, GearCodeIconThin as GearCodeIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GearCodeIconLightClassic,
    "regular": GearCodeIconRegularClassic,
    "solid": GearCodeIconSolidClassic,
    "thin": GearCodeIconThinClassic,
  },
  "duotone": {
    "default": GearCodeIconDefaultDuotone,
    "light": GearCodeIconLightDuotone,
    "regular": GearCodeIconRegularDuotone,
    "thin": GearCodeIconThinDuotone,
  },
  "sharp": {
    "light": GearCodeIconLightSharp,
    "regular": GearCodeIconRegularSharp,
    "solid": GearCodeIconSolidSharp,
    "thin": GearCodeIconThinSharp,
  },
  "sharp-duotone": {
    "light": GearCodeIconLightSharpDuotone,
    "regular": GearCodeIconRegularSharpDuotone,
    "solid": GearCodeIconSolidSharpDuotone,
    "thin": GearCodeIconThinSharpDuotone,
  },
};

export const GearCodeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
