import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LampFloorIconLight as LampFloorIconLightClassic, LampFloorIconRegular as LampFloorIconRegularClassic, LampFloorIconSolid as LampFloorIconSolidClassic, LampFloorIconThin as LampFloorIconThinClassic } from "../static/classic/l.js";
import { LampFloorIconDefault as LampFloorIconDefaultDuotone, LampFloorIconLight as LampFloorIconLightDuotone, LampFloorIconRegular as LampFloorIconRegularDuotone, LampFloorIconThin as LampFloorIconThinDuotone } from "../static/duotone/l.js";
import { LampFloorIconLight as LampFloorIconLightSharp, LampFloorIconRegular as LampFloorIconRegularSharp, LampFloorIconSolid as LampFloorIconSolidSharp, LampFloorIconThin as LampFloorIconThinSharp } from "../static/sharp/l.js";
import { LampFloorIconLight as LampFloorIconLightSharpDuotone, LampFloorIconRegular as LampFloorIconRegularSharpDuotone, LampFloorIconSolid as LampFloorIconSolidSharpDuotone, LampFloorIconThin as LampFloorIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LampFloorIconLightClassic,
    "regular": LampFloorIconRegularClassic,
    "solid": LampFloorIconSolidClassic,
    "thin": LampFloorIconThinClassic,
  },
  "duotone": {
    "default": LampFloorIconDefaultDuotone,
    "light": LampFloorIconLightDuotone,
    "regular": LampFloorIconRegularDuotone,
    "thin": LampFloorIconThinDuotone,
  },
  "sharp": {
    "light": LampFloorIconLightSharp,
    "regular": LampFloorIconRegularSharp,
    "solid": LampFloorIconSolidSharp,
    "thin": LampFloorIconThinSharp,
  },
  "sharp-duotone": {
    "light": LampFloorIconLightSharpDuotone,
    "regular": LampFloorIconRegularSharpDuotone,
    "solid": LampFloorIconSolidSharpDuotone,
    "thin": LampFloorIconThinSharpDuotone,
  },
};

export const LampFloorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
