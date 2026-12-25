import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RodAsclepiusIconLight as RodAsclepiusIconLightClassic, RodAsclepiusIconRegular as RodAsclepiusIconRegularClassic, RodAsclepiusIconSolid as RodAsclepiusIconSolidClassic, RodAsclepiusIconThin as RodAsclepiusIconThinClassic } from "../static/classic/r.js";
import { RodAsclepiusIconDefault as RodAsclepiusIconDefaultDuotone, RodAsclepiusIconLight as RodAsclepiusIconLightDuotone, RodAsclepiusIconRegular as RodAsclepiusIconRegularDuotone, RodAsclepiusIconThin as RodAsclepiusIconThinDuotone } from "../static/duotone/r.js";
import { RodAsclepiusIconLight as RodAsclepiusIconLightSharp, RodAsclepiusIconRegular as RodAsclepiusIconRegularSharp, RodAsclepiusIconSolid as RodAsclepiusIconSolidSharp, RodAsclepiusIconThin as RodAsclepiusIconThinSharp } from "../static/sharp/r.js";
import { RodAsclepiusIconLight as RodAsclepiusIconLightSharpDuotone, RodAsclepiusIconRegular as RodAsclepiusIconRegularSharpDuotone, RodAsclepiusIconSolid as RodAsclepiusIconSolidSharpDuotone, RodAsclepiusIconThin as RodAsclepiusIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RodAsclepiusIconLightClassic,
    "regular": RodAsclepiusIconRegularClassic,
    "solid": RodAsclepiusIconSolidClassic,
    "thin": RodAsclepiusIconThinClassic,
  },
  "duotone": {
    "default": RodAsclepiusIconDefaultDuotone,
    "light": RodAsclepiusIconLightDuotone,
    "regular": RodAsclepiusIconRegularDuotone,
    "thin": RodAsclepiusIconThinDuotone,
  },
  "sharp": {
    "light": RodAsclepiusIconLightSharp,
    "regular": RodAsclepiusIconRegularSharp,
    "solid": RodAsclepiusIconSolidSharp,
    "thin": RodAsclepiusIconThinSharp,
  },
  "sharp-duotone": {
    "light": RodAsclepiusIconLightSharpDuotone,
    "regular": RodAsclepiusIconRegularSharpDuotone,
    "solid": RodAsclepiusIconSolidSharpDuotone,
    "thin": RodAsclepiusIconThinSharpDuotone,
  },
};

export const RodAsclepiusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
