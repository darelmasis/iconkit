import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RoadCircleCheckIconLight as RoadCircleCheckIconLightClassic, RoadCircleCheckIconRegular as RoadCircleCheckIconRegularClassic, RoadCircleCheckIconSolid as RoadCircleCheckIconSolidClassic, RoadCircleCheckIconThin as RoadCircleCheckIconThinClassic } from "../static/classic/r.js";
import { RoadCircleCheckIconDefault as RoadCircleCheckIconDefaultDuotone, RoadCircleCheckIconLight as RoadCircleCheckIconLightDuotone, RoadCircleCheckIconRegular as RoadCircleCheckIconRegularDuotone, RoadCircleCheckIconThin as RoadCircleCheckIconThinDuotone } from "../static/duotone/r.js";
import { RoadCircleCheckIconLight as RoadCircleCheckIconLightSharp, RoadCircleCheckIconRegular as RoadCircleCheckIconRegularSharp, RoadCircleCheckIconSolid as RoadCircleCheckIconSolidSharp, RoadCircleCheckIconThin as RoadCircleCheckIconThinSharp } from "../static/sharp/r.js";
import { RoadCircleCheckIconLight as RoadCircleCheckIconLightSharpDuotone, RoadCircleCheckIconRegular as RoadCircleCheckIconRegularSharpDuotone, RoadCircleCheckIconSolid as RoadCircleCheckIconSolidSharpDuotone, RoadCircleCheckIconThin as RoadCircleCheckIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RoadCircleCheckIconLightClassic,
    "regular": RoadCircleCheckIconRegularClassic,
    "solid": RoadCircleCheckIconSolidClassic,
    "thin": RoadCircleCheckIconThinClassic,
  },
  "duotone": {
    "default": RoadCircleCheckIconDefaultDuotone,
    "light": RoadCircleCheckIconLightDuotone,
    "regular": RoadCircleCheckIconRegularDuotone,
    "thin": RoadCircleCheckIconThinDuotone,
  },
  "sharp": {
    "light": RoadCircleCheckIconLightSharp,
    "regular": RoadCircleCheckIconRegularSharp,
    "solid": RoadCircleCheckIconSolidSharp,
    "thin": RoadCircleCheckIconThinSharp,
  },
  "sharp-duotone": {
    "light": RoadCircleCheckIconLightSharpDuotone,
    "regular": RoadCircleCheckIconRegularSharpDuotone,
    "solid": RoadCircleCheckIconSolidSharpDuotone,
    "thin": RoadCircleCheckIconThinSharpDuotone,
  },
};

export const RoadCircleCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
