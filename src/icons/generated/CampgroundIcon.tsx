import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CampgroundIconLight as CampgroundIconLightClassic, CampgroundIconRegular as CampgroundIconRegularClassic, CampgroundIconSolid as CampgroundIconSolidClassic, CampgroundIconThin as CampgroundIconThinClassic } from "../static/classic/c.js";
import { CampgroundIconDefault as CampgroundIconDefaultDuotone, CampgroundIconLight as CampgroundIconLightDuotone, CampgroundIconRegular as CampgroundIconRegularDuotone, CampgroundIconThin as CampgroundIconThinDuotone } from "../static/duotone/c.js";
import { CampgroundIconLight as CampgroundIconLightSharp, CampgroundIconRegular as CampgroundIconRegularSharp, CampgroundIconSolid as CampgroundIconSolidSharp, CampgroundIconThin as CampgroundIconThinSharp } from "../static/sharp/c.js";
import { CampgroundIconLight as CampgroundIconLightSharpDuotone, CampgroundIconRegular as CampgroundIconRegularSharpDuotone, CampgroundIconSolid as CampgroundIconSolidSharpDuotone, CampgroundIconThin as CampgroundIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CampgroundIconLightClassic,
    "regular": CampgroundIconRegularClassic,
    "solid": CampgroundIconSolidClassic,
    "thin": CampgroundIconThinClassic,
  },
  "duotone": {
    "default": CampgroundIconDefaultDuotone,
    "light": CampgroundIconLightDuotone,
    "regular": CampgroundIconRegularDuotone,
    "thin": CampgroundIconThinDuotone,
  },
  "sharp": {
    "light": CampgroundIconLightSharp,
    "regular": CampgroundIconRegularSharp,
    "solid": CampgroundIconSolidSharp,
    "thin": CampgroundIconThinSharp,
  },
  "sharp-duotone": {
    "light": CampgroundIconLightSharpDuotone,
    "regular": CampgroundIconRegularSharpDuotone,
    "solid": CampgroundIconSolidSharpDuotone,
    "thin": CampgroundIconThinSharpDuotone,
  },
};

export const CampgroundIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
