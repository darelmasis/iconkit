import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RoadCircleXmarkIconLight as RoadCircleXmarkIconLightClassic, RoadCircleXmarkIconRegular as RoadCircleXmarkIconRegularClassic, RoadCircleXmarkIconSolid as RoadCircleXmarkIconSolidClassic, RoadCircleXmarkIconThin as RoadCircleXmarkIconThinClassic } from "../static/classic/r.js";
import { RoadCircleXmarkIconDefault as RoadCircleXmarkIconDefaultDuotone, RoadCircleXmarkIconLight as RoadCircleXmarkIconLightDuotone, RoadCircleXmarkIconRegular as RoadCircleXmarkIconRegularDuotone, RoadCircleXmarkIconThin as RoadCircleXmarkIconThinDuotone } from "../static/duotone/r.js";
import { RoadCircleXmarkIconLight as RoadCircleXmarkIconLightSharp, RoadCircleXmarkIconRegular as RoadCircleXmarkIconRegularSharp, RoadCircleXmarkIconSolid as RoadCircleXmarkIconSolidSharp, RoadCircleXmarkIconThin as RoadCircleXmarkIconThinSharp } from "../static/sharp/r.js";
import { RoadCircleXmarkIconLight as RoadCircleXmarkIconLightSharpDuotone, RoadCircleXmarkIconRegular as RoadCircleXmarkIconRegularSharpDuotone, RoadCircleXmarkIconSolid as RoadCircleXmarkIconSolidSharpDuotone, RoadCircleXmarkIconThin as RoadCircleXmarkIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RoadCircleXmarkIconLightClassic,
    "regular": RoadCircleXmarkIconRegularClassic,
    "solid": RoadCircleXmarkIconSolidClassic,
    "thin": RoadCircleXmarkIconThinClassic,
  },
  "duotone": {
    "default": RoadCircleXmarkIconDefaultDuotone,
    "light": RoadCircleXmarkIconLightDuotone,
    "regular": RoadCircleXmarkIconRegularDuotone,
    "thin": RoadCircleXmarkIconThinDuotone,
  },
  "sharp": {
    "light": RoadCircleXmarkIconLightSharp,
    "regular": RoadCircleXmarkIconRegularSharp,
    "solid": RoadCircleXmarkIconSolidSharp,
    "thin": RoadCircleXmarkIconThinSharp,
  },
  "sharp-duotone": {
    "light": RoadCircleXmarkIconLightSharpDuotone,
    "regular": RoadCircleXmarkIconRegularSharpDuotone,
    "solid": RoadCircleXmarkIconSolidSharpDuotone,
    "thin": RoadCircleXmarkIconThinSharpDuotone,
  },
};

export const RoadCircleXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
