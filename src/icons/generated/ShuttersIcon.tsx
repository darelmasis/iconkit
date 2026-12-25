import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ShuttersIconLight as ShuttersIconLightClassic, ShuttersIconRegular as ShuttersIconRegularClassic, ShuttersIconSolid as ShuttersIconSolidClassic, ShuttersIconThin as ShuttersIconThinClassic } from "../static/classic/s.js";
import { ShuttersIconDefault as ShuttersIconDefaultDuotone, ShuttersIconLight as ShuttersIconLightDuotone, ShuttersIconRegular as ShuttersIconRegularDuotone, ShuttersIconThin as ShuttersIconThinDuotone } from "../static/duotone/s.js";
import { ShuttersIconLight as ShuttersIconLightSharp, ShuttersIconRegular as ShuttersIconRegularSharp, ShuttersIconSolid as ShuttersIconSolidSharp, ShuttersIconThin as ShuttersIconThinSharp } from "../static/sharp/s.js";
import { ShuttersIconLight as ShuttersIconLightSharpDuotone, ShuttersIconRegular as ShuttersIconRegularSharpDuotone, ShuttersIconSolid as ShuttersIconSolidSharpDuotone, ShuttersIconThin as ShuttersIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ShuttersIconLightClassic,
    "regular": ShuttersIconRegularClassic,
    "solid": ShuttersIconSolidClassic,
    "thin": ShuttersIconThinClassic,
  },
  "duotone": {
    "default": ShuttersIconDefaultDuotone,
    "light": ShuttersIconLightDuotone,
    "regular": ShuttersIconRegularDuotone,
    "thin": ShuttersIconThinDuotone,
  },
  "sharp": {
    "light": ShuttersIconLightSharp,
    "regular": ShuttersIconRegularSharp,
    "solid": ShuttersIconSolidSharp,
    "thin": ShuttersIconThinSharp,
  },
  "sharp-duotone": {
    "light": ShuttersIconLightSharpDuotone,
    "regular": ShuttersIconRegularSharpDuotone,
    "solid": ShuttersIconSolidSharpDuotone,
    "thin": ShuttersIconThinSharpDuotone,
  },
};

export const ShuttersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
