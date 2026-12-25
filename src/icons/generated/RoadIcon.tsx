import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RoadIconLight as RoadIconLightClassic, RoadIconRegular as RoadIconRegularClassic, RoadIconSolid as RoadIconSolidClassic, RoadIconThin as RoadIconThinClassic } from "../static/classic/r.js";
import { RoadIconDefault as RoadIconDefaultDuotone, RoadIconLight as RoadIconLightDuotone, RoadIconRegular as RoadIconRegularDuotone, RoadIconThin as RoadIconThinDuotone } from "../static/duotone/r.js";
import { RoadIconLight as RoadIconLightSharp, RoadIconRegular as RoadIconRegularSharp, RoadIconSolid as RoadIconSolidSharp, RoadIconThin as RoadIconThinSharp } from "../static/sharp/r.js";
import { RoadIconLight as RoadIconLightSharpDuotone, RoadIconRegular as RoadIconRegularSharpDuotone, RoadIconSolid as RoadIconSolidSharpDuotone, RoadIconThin as RoadIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RoadIconLightClassic,
    "regular": RoadIconRegularClassic,
    "solid": RoadIconSolidClassic,
    "thin": RoadIconThinClassic,
  },
  "duotone": {
    "default": RoadIconDefaultDuotone,
    "light": RoadIconLightDuotone,
    "regular": RoadIconRegularDuotone,
    "thin": RoadIconThinDuotone,
  },
  "sharp": {
    "light": RoadIconLightSharp,
    "regular": RoadIconRegularSharp,
    "solid": RoadIconSolidSharp,
    "thin": RoadIconThinSharp,
  },
  "sharp-duotone": {
    "light": RoadIconLightSharpDuotone,
    "regular": RoadIconRegularSharpDuotone,
    "solid": RoadIconSolidSharpDuotone,
    "thin": RoadIconThinSharpDuotone,
  },
};

export const RoadIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
