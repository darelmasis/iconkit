import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CampfireIconLight as CampfireIconLightClassic, CampfireIconRegular as CampfireIconRegularClassic, CampfireIconSolid as CampfireIconSolidClassic, CampfireIconThin as CampfireIconThinClassic } from "../static/classic/c.js";
import { CampfireIconDefault as CampfireIconDefaultDuotone, CampfireIconLight as CampfireIconLightDuotone, CampfireIconRegular as CampfireIconRegularDuotone, CampfireIconThin as CampfireIconThinDuotone } from "../static/duotone/c.js";
import { CampfireIconLight as CampfireIconLightSharp, CampfireIconRegular as CampfireIconRegularSharp, CampfireIconSolid as CampfireIconSolidSharp, CampfireIconThin as CampfireIconThinSharp } from "../static/sharp/c.js";
import { CampfireIconLight as CampfireIconLightSharpDuotone, CampfireIconRegular as CampfireIconRegularSharpDuotone, CampfireIconSolid as CampfireIconSolidSharpDuotone, CampfireIconThin as CampfireIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CampfireIconLightClassic,
    "regular": CampfireIconRegularClassic,
    "solid": CampfireIconSolidClassic,
    "thin": CampfireIconThinClassic,
  },
  "duotone": {
    "default": CampfireIconDefaultDuotone,
    "light": CampfireIconLightDuotone,
    "regular": CampfireIconRegularDuotone,
    "thin": CampfireIconThinDuotone,
  },
  "sharp": {
    "light": CampfireIconLightSharp,
    "regular": CampfireIconRegularSharp,
    "solid": CampfireIconSolidSharp,
    "thin": CampfireIconThinSharp,
  },
  "sharp-duotone": {
    "light": CampfireIconLightSharpDuotone,
    "regular": CampfireIconRegularSharpDuotone,
    "solid": CampfireIconSolidSharpDuotone,
    "thin": CampfireIconThinSharpDuotone,
  },
};

export const CampfireIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
