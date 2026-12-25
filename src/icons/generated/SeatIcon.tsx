import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SeatIconLight as SeatIconLightClassic, SeatIconRegular as SeatIconRegularClassic, SeatIconSolid as SeatIconSolidClassic, SeatIconThin as SeatIconThinClassic } from "../static/classic/s.js";
import { SeatIconDefault as SeatIconDefaultDuotone, SeatIconLight as SeatIconLightDuotone, SeatIconRegular as SeatIconRegularDuotone, SeatIconThin as SeatIconThinDuotone } from "../static/duotone/s.js";
import { SeatIconLight as SeatIconLightSharp, SeatIconRegular as SeatIconRegularSharp, SeatIconSolid as SeatIconSolidSharp, SeatIconThin as SeatIconThinSharp } from "../static/sharp/s.js";
import { SeatIconLight as SeatIconLightSharpDuotone, SeatIconRegular as SeatIconRegularSharpDuotone, SeatIconSolid as SeatIconSolidSharpDuotone, SeatIconThin as SeatIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SeatIconLightClassic,
    "regular": SeatIconRegularClassic,
    "solid": SeatIconSolidClassic,
    "thin": SeatIconThinClassic,
  },
  "duotone": {
    "default": SeatIconDefaultDuotone,
    "light": SeatIconLightDuotone,
    "regular": SeatIconRegularDuotone,
    "thin": SeatIconThinDuotone,
  },
  "sharp": {
    "light": SeatIconLightSharp,
    "regular": SeatIconRegularSharp,
    "solid": SeatIconSolidSharp,
    "thin": SeatIconThinSharp,
  },
  "sharp-duotone": {
    "light": SeatIconLightSharpDuotone,
    "regular": SeatIconRegularSharpDuotone,
    "solid": SeatIconSolidSharpDuotone,
    "thin": SeatIconThinSharpDuotone,
  },
};

export const SeatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
