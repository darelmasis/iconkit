import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RoadSpikesIconLight as RoadSpikesIconLightClassic, RoadSpikesIconRegular as RoadSpikesIconRegularClassic, RoadSpikesIconSolid as RoadSpikesIconSolidClassic, RoadSpikesIconThin as RoadSpikesIconThinClassic } from "../static/classic/r.js";
import { RoadSpikesIconDefault as RoadSpikesIconDefaultDuotone, RoadSpikesIconLight as RoadSpikesIconLightDuotone, RoadSpikesIconRegular as RoadSpikesIconRegularDuotone, RoadSpikesIconThin as RoadSpikesIconThinDuotone } from "../static/duotone/r.js";
import { RoadSpikesIconLight as RoadSpikesIconLightSharp, RoadSpikesIconRegular as RoadSpikesIconRegularSharp, RoadSpikesIconSolid as RoadSpikesIconSolidSharp, RoadSpikesIconThin as RoadSpikesIconThinSharp } from "../static/sharp/r.js";
import { RoadSpikesIconLight as RoadSpikesIconLightSharpDuotone, RoadSpikesIconRegular as RoadSpikesIconRegularSharpDuotone, RoadSpikesIconSolid as RoadSpikesIconSolidSharpDuotone, RoadSpikesIconThin as RoadSpikesIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RoadSpikesIconLightClassic,
    "regular": RoadSpikesIconRegularClassic,
    "solid": RoadSpikesIconSolidClassic,
    "thin": RoadSpikesIconThinClassic,
  },
  "duotone": {
    "default": RoadSpikesIconDefaultDuotone,
    "light": RoadSpikesIconLightDuotone,
    "regular": RoadSpikesIconRegularDuotone,
    "thin": RoadSpikesIconThinDuotone,
  },
  "sharp": {
    "light": RoadSpikesIconLightSharp,
    "regular": RoadSpikesIconRegularSharp,
    "solid": RoadSpikesIconSolidSharp,
    "thin": RoadSpikesIconThinSharp,
  },
  "sharp-duotone": {
    "light": RoadSpikesIconLightSharpDuotone,
    "regular": RoadSpikesIconRegularSharpDuotone,
    "solid": RoadSpikesIconSolidSharpDuotone,
    "thin": RoadSpikesIconThinSharpDuotone,
  },
};

export const RoadSpikesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
