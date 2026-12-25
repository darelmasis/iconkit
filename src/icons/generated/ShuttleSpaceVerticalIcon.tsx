import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ShuttleSpaceVerticalIconLight as ShuttleSpaceVerticalIconLightClassic, ShuttleSpaceVerticalIconRegular as ShuttleSpaceVerticalIconRegularClassic, ShuttleSpaceVerticalIconSolid as ShuttleSpaceVerticalIconSolidClassic, ShuttleSpaceVerticalIconThin as ShuttleSpaceVerticalIconThinClassic } from "../static/classic/s.js";
import { ShuttleSpaceVerticalIconDefault as ShuttleSpaceVerticalIconDefaultDuotone, ShuttleSpaceVerticalIconLight as ShuttleSpaceVerticalIconLightDuotone, ShuttleSpaceVerticalIconRegular as ShuttleSpaceVerticalIconRegularDuotone, ShuttleSpaceVerticalIconThin as ShuttleSpaceVerticalIconThinDuotone } from "../static/duotone/s.js";
import { ShuttleSpaceVerticalIconLight as ShuttleSpaceVerticalIconLightSharp, ShuttleSpaceVerticalIconRegular as ShuttleSpaceVerticalIconRegularSharp, ShuttleSpaceVerticalIconSolid as ShuttleSpaceVerticalIconSolidSharp, ShuttleSpaceVerticalIconThin as ShuttleSpaceVerticalIconThinSharp } from "../static/sharp/s.js";
import { ShuttleSpaceVerticalIconLight as ShuttleSpaceVerticalIconLightSharpDuotone, ShuttleSpaceVerticalIconRegular as ShuttleSpaceVerticalIconRegularSharpDuotone, ShuttleSpaceVerticalIconSolid as ShuttleSpaceVerticalIconSolidSharpDuotone, ShuttleSpaceVerticalIconThin as ShuttleSpaceVerticalIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ShuttleSpaceVerticalIconLightClassic,
    "regular": ShuttleSpaceVerticalIconRegularClassic,
    "solid": ShuttleSpaceVerticalIconSolidClassic,
    "thin": ShuttleSpaceVerticalIconThinClassic,
  },
  "duotone": {
    "default": ShuttleSpaceVerticalIconDefaultDuotone,
    "light": ShuttleSpaceVerticalIconLightDuotone,
    "regular": ShuttleSpaceVerticalIconRegularDuotone,
    "thin": ShuttleSpaceVerticalIconThinDuotone,
  },
  "sharp": {
    "light": ShuttleSpaceVerticalIconLightSharp,
    "regular": ShuttleSpaceVerticalIconRegularSharp,
    "solid": ShuttleSpaceVerticalIconSolidSharp,
    "thin": ShuttleSpaceVerticalIconThinSharp,
  },
  "sharp-duotone": {
    "light": ShuttleSpaceVerticalIconLightSharpDuotone,
    "regular": ShuttleSpaceVerticalIconRegularSharpDuotone,
    "solid": ShuttleSpaceVerticalIconSolidSharpDuotone,
    "thin": ShuttleSpaceVerticalIconThinSharpDuotone,
  },
};

export const ShuttleSpaceVerticalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
