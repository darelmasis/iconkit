import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MarsAndVenusIconLight as MarsAndVenusIconLightClassic, MarsAndVenusIconRegular as MarsAndVenusIconRegularClassic, MarsAndVenusIconSolid as MarsAndVenusIconSolidClassic, MarsAndVenusIconThin as MarsAndVenusIconThinClassic } from "../static/classic/m.js";
import { MarsAndVenusIconDefault as MarsAndVenusIconDefaultDuotone, MarsAndVenusIconLight as MarsAndVenusIconLightDuotone, MarsAndVenusIconRegular as MarsAndVenusIconRegularDuotone, MarsAndVenusIconThin as MarsAndVenusIconThinDuotone } from "../static/duotone/m.js";
import { MarsAndVenusIconLight as MarsAndVenusIconLightSharp, MarsAndVenusIconRegular as MarsAndVenusIconRegularSharp, MarsAndVenusIconSolid as MarsAndVenusIconSolidSharp, MarsAndVenusIconThin as MarsAndVenusIconThinSharp } from "../static/sharp/m.js";
import { MarsAndVenusIconLight as MarsAndVenusIconLightSharpDuotone, MarsAndVenusIconRegular as MarsAndVenusIconRegularSharpDuotone, MarsAndVenusIconSolid as MarsAndVenusIconSolidSharpDuotone, MarsAndVenusIconThin as MarsAndVenusIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MarsAndVenusIconLightClassic,
    "regular": MarsAndVenusIconRegularClassic,
    "solid": MarsAndVenusIconSolidClassic,
    "thin": MarsAndVenusIconThinClassic,
  },
  "duotone": {
    "default": MarsAndVenusIconDefaultDuotone,
    "light": MarsAndVenusIconLightDuotone,
    "regular": MarsAndVenusIconRegularDuotone,
    "thin": MarsAndVenusIconThinDuotone,
  },
  "sharp": {
    "light": MarsAndVenusIconLightSharp,
    "regular": MarsAndVenusIconRegularSharp,
    "solid": MarsAndVenusIconSolidSharp,
    "thin": MarsAndVenusIconThinSharp,
  },
  "sharp-duotone": {
    "light": MarsAndVenusIconLightSharpDuotone,
    "regular": MarsAndVenusIconRegularSharpDuotone,
    "solid": MarsAndVenusIconSolidSharpDuotone,
    "thin": MarsAndVenusIconThinSharpDuotone,
  },
};

export const MarsAndVenusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
