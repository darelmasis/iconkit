import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RoadLockIconLight as RoadLockIconLightClassic, RoadLockIconRegular as RoadLockIconRegularClassic, RoadLockIconSolid as RoadLockIconSolidClassic, RoadLockIconThin as RoadLockIconThinClassic } from "../static/classic/r.js";
import { RoadLockIconDefault as RoadLockIconDefaultDuotone, RoadLockIconLight as RoadLockIconLightDuotone, RoadLockIconRegular as RoadLockIconRegularDuotone, RoadLockIconThin as RoadLockIconThinDuotone } from "../static/duotone/r.js";
import { RoadLockIconLight as RoadLockIconLightSharp, RoadLockIconRegular as RoadLockIconRegularSharp, RoadLockIconSolid as RoadLockIconSolidSharp, RoadLockIconThin as RoadLockIconThinSharp } from "../static/sharp/r.js";
import { RoadLockIconLight as RoadLockIconLightSharpDuotone, RoadLockIconRegular as RoadLockIconRegularSharpDuotone, RoadLockIconSolid as RoadLockIconSolidSharpDuotone, RoadLockIconThin as RoadLockIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RoadLockIconLightClassic,
    "regular": RoadLockIconRegularClassic,
    "solid": RoadLockIconSolidClassic,
    "thin": RoadLockIconThinClassic,
  },
  "duotone": {
    "default": RoadLockIconDefaultDuotone,
    "light": RoadLockIconLightDuotone,
    "regular": RoadLockIconRegularDuotone,
    "thin": RoadLockIconThinDuotone,
  },
  "sharp": {
    "light": RoadLockIconLightSharp,
    "regular": RoadLockIconRegularSharp,
    "solid": RoadLockIconSolidSharp,
    "thin": RoadLockIconThinSharp,
  },
  "sharp-duotone": {
    "light": RoadLockIconLightSharpDuotone,
    "regular": RoadLockIconRegularSharpDuotone,
    "solid": RoadLockIconSolidSharpDuotone,
    "thin": RoadLockIconThinSharpDuotone,
  },
};

export const RoadLockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
