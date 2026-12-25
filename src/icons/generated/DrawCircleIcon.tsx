import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DrawCircleIconLight as DrawCircleIconLightClassic, DrawCircleIconRegular as DrawCircleIconRegularClassic, DrawCircleIconSolid as DrawCircleIconSolidClassic, DrawCircleIconThin as DrawCircleIconThinClassic } from "../static/classic/d.js";
import { DrawCircleIconDefault as DrawCircleIconDefaultDuotone, DrawCircleIconLight as DrawCircleIconLightDuotone, DrawCircleIconRegular as DrawCircleIconRegularDuotone, DrawCircleIconThin as DrawCircleIconThinDuotone } from "../static/duotone/d.js";
import { DrawCircleIconLight as DrawCircleIconLightSharp, DrawCircleIconRegular as DrawCircleIconRegularSharp, DrawCircleIconSolid as DrawCircleIconSolidSharp, DrawCircleIconThin as DrawCircleIconThinSharp } from "../static/sharp/d.js";
import { DrawCircleIconLight as DrawCircleIconLightSharpDuotone, DrawCircleIconRegular as DrawCircleIconRegularSharpDuotone, DrawCircleIconSolid as DrawCircleIconSolidSharpDuotone, DrawCircleIconThin as DrawCircleIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DrawCircleIconLightClassic,
    "regular": DrawCircleIconRegularClassic,
    "solid": DrawCircleIconSolidClassic,
    "thin": DrawCircleIconThinClassic,
  },
  "duotone": {
    "default": DrawCircleIconDefaultDuotone,
    "light": DrawCircleIconLightDuotone,
    "regular": DrawCircleIconRegularDuotone,
    "thin": DrawCircleIconThinDuotone,
  },
  "sharp": {
    "light": DrawCircleIconLightSharp,
    "regular": DrawCircleIconRegularSharp,
    "solid": DrawCircleIconSolidSharp,
    "thin": DrawCircleIconThinSharp,
  },
  "sharp-duotone": {
    "light": DrawCircleIconLightSharpDuotone,
    "regular": DrawCircleIconRegularSharpDuotone,
    "solid": DrawCircleIconSolidSharpDuotone,
    "thin": DrawCircleIconThinSharpDuotone,
  },
};

export const DrawCircleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
