import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RoadCircleExclamationIconLight as RoadCircleExclamationIconLightClassic, RoadCircleExclamationIconRegular as RoadCircleExclamationIconRegularClassic, RoadCircleExclamationIconSolid as RoadCircleExclamationIconSolidClassic, RoadCircleExclamationIconThin as RoadCircleExclamationIconThinClassic } from "../static/classic/r.js";
import { RoadCircleExclamationIconDefault as RoadCircleExclamationIconDefaultDuotone, RoadCircleExclamationIconLight as RoadCircleExclamationIconLightDuotone, RoadCircleExclamationIconRegular as RoadCircleExclamationIconRegularDuotone, RoadCircleExclamationIconThin as RoadCircleExclamationIconThinDuotone } from "../static/duotone/r.js";
import { RoadCircleExclamationIconLight as RoadCircleExclamationIconLightSharp, RoadCircleExclamationIconRegular as RoadCircleExclamationIconRegularSharp, RoadCircleExclamationIconSolid as RoadCircleExclamationIconSolidSharp, RoadCircleExclamationIconThin as RoadCircleExclamationIconThinSharp } from "../static/sharp/r.js";
import { RoadCircleExclamationIconLight as RoadCircleExclamationIconLightSharpDuotone, RoadCircleExclamationIconRegular as RoadCircleExclamationIconRegularSharpDuotone, RoadCircleExclamationIconSolid as RoadCircleExclamationIconSolidSharpDuotone, RoadCircleExclamationIconThin as RoadCircleExclamationIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RoadCircleExclamationIconLightClassic,
    "regular": RoadCircleExclamationIconRegularClassic,
    "solid": RoadCircleExclamationIconSolidClassic,
    "thin": RoadCircleExclamationIconThinClassic,
  },
  "duotone": {
    "default": RoadCircleExclamationIconDefaultDuotone,
    "light": RoadCircleExclamationIconLightDuotone,
    "regular": RoadCircleExclamationIconRegularDuotone,
    "thin": RoadCircleExclamationIconThinDuotone,
  },
  "sharp": {
    "light": RoadCircleExclamationIconLightSharp,
    "regular": RoadCircleExclamationIconRegularSharp,
    "solid": RoadCircleExclamationIconSolidSharp,
    "thin": RoadCircleExclamationIconThinSharp,
  },
  "sharp-duotone": {
    "light": RoadCircleExclamationIconLightSharpDuotone,
    "regular": RoadCircleExclamationIconRegularSharpDuotone,
    "solid": RoadCircleExclamationIconSolidSharpDuotone,
    "thin": RoadCircleExclamationIconThinSharpDuotone,
  },
};

export const RoadCircleExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
