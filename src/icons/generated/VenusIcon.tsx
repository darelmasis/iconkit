import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { VenusIconLight as VenusIconLightClassic, VenusIconRegular as VenusIconRegularClassic, VenusIconSolid as VenusIconSolidClassic, VenusIconThin as VenusIconThinClassic } from "../static/classic/v.js";
import { VenusIconDefault as VenusIconDefaultDuotone, VenusIconLight as VenusIconLightDuotone, VenusIconRegular as VenusIconRegularDuotone, VenusIconThin as VenusIconThinDuotone } from "../static/duotone/v.js";
import { VenusIconLight as VenusIconLightSharp, VenusIconRegular as VenusIconRegularSharp, VenusIconSolid as VenusIconSolidSharp, VenusIconThin as VenusIconThinSharp } from "../static/sharp/v.js";
import { VenusIconLight as VenusIconLightSharpDuotone, VenusIconRegular as VenusIconRegularSharpDuotone, VenusIconSolid as VenusIconSolidSharpDuotone, VenusIconThin as VenusIconThinSharpDuotone } from "../static/sharp-duotone/v.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": VenusIconLightClassic,
    "regular": VenusIconRegularClassic,
    "solid": VenusIconSolidClassic,
    "thin": VenusIconThinClassic,
  },
  "duotone": {
    "default": VenusIconDefaultDuotone,
    "light": VenusIconLightDuotone,
    "regular": VenusIconRegularDuotone,
    "thin": VenusIconThinDuotone,
  },
  "sharp": {
    "light": VenusIconLightSharp,
    "regular": VenusIconRegularSharp,
    "solid": VenusIconSolidSharp,
    "thin": VenusIconThinSharp,
  },
  "sharp-duotone": {
    "light": VenusIconLightSharpDuotone,
    "regular": VenusIconRegularSharpDuotone,
    "solid": VenusIconSolidSharpDuotone,
    "thin": VenusIconThinSharpDuotone,
  },
};

export const VenusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
