import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RoadBarrierIconLight as RoadBarrierIconLightClassic, RoadBarrierIconRegular as RoadBarrierIconRegularClassic, RoadBarrierIconSolid as RoadBarrierIconSolidClassic, RoadBarrierIconThin as RoadBarrierIconThinClassic } from "../static/classic/r.js";
import { RoadBarrierIconDefault as RoadBarrierIconDefaultDuotone, RoadBarrierIconLight as RoadBarrierIconLightDuotone, RoadBarrierIconRegular as RoadBarrierIconRegularDuotone, RoadBarrierIconThin as RoadBarrierIconThinDuotone } from "../static/duotone/r.js";
import { RoadBarrierIconLight as RoadBarrierIconLightSharp, RoadBarrierIconRegular as RoadBarrierIconRegularSharp, RoadBarrierIconSolid as RoadBarrierIconSolidSharp, RoadBarrierIconThin as RoadBarrierIconThinSharp } from "../static/sharp/r.js";
import { RoadBarrierIconLight as RoadBarrierIconLightSharpDuotone, RoadBarrierIconRegular as RoadBarrierIconRegularSharpDuotone, RoadBarrierIconSolid as RoadBarrierIconSolidSharpDuotone, RoadBarrierIconThin as RoadBarrierIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RoadBarrierIconLightClassic,
    "regular": RoadBarrierIconRegularClassic,
    "solid": RoadBarrierIconSolidClassic,
    "thin": RoadBarrierIconThinClassic,
  },
  "duotone": {
    "default": RoadBarrierIconDefaultDuotone,
    "light": RoadBarrierIconLightDuotone,
    "regular": RoadBarrierIconRegularDuotone,
    "thin": RoadBarrierIconThinDuotone,
  },
  "sharp": {
    "light": RoadBarrierIconLightSharp,
    "regular": RoadBarrierIconRegularSharp,
    "solid": RoadBarrierIconSolidSharp,
    "thin": RoadBarrierIconThinSharp,
  },
  "sharp-duotone": {
    "light": RoadBarrierIconLightSharpDuotone,
    "regular": RoadBarrierIconRegularSharpDuotone,
    "solid": RoadBarrierIconSolidSharpDuotone,
    "thin": RoadBarrierIconThinSharpDuotone,
  },
};

export const RoadBarrierIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
