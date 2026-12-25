import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareWIconLight as SquareWIconLightClassic, SquareWIconRegular as SquareWIconRegularClassic, SquareWIconSolid as SquareWIconSolidClassic, SquareWIconThin as SquareWIconThinClassic } from "../static/classic/s.js";
import { SquareWIconDefault as SquareWIconDefaultDuotone, SquareWIconLight as SquareWIconLightDuotone, SquareWIconRegular as SquareWIconRegularDuotone, SquareWIconThin as SquareWIconThinDuotone } from "../static/duotone/s.js";
import { SquareWIconLight as SquareWIconLightSharp, SquareWIconRegular as SquareWIconRegularSharp, SquareWIconSolid as SquareWIconSolidSharp, SquareWIconThin as SquareWIconThinSharp } from "../static/sharp/s.js";
import { SquareWIconLight as SquareWIconLightSharpDuotone, SquareWIconRegular as SquareWIconRegularSharpDuotone, SquareWIconSolid as SquareWIconSolidSharpDuotone, SquareWIconThin as SquareWIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareWIconLightClassic,
    "regular": SquareWIconRegularClassic,
    "solid": SquareWIconSolidClassic,
    "thin": SquareWIconThinClassic,
  },
  "duotone": {
    "default": SquareWIconDefaultDuotone,
    "light": SquareWIconLightDuotone,
    "regular": SquareWIconRegularDuotone,
    "thin": SquareWIconThinDuotone,
  },
  "sharp": {
    "light": SquareWIconLightSharp,
    "regular": SquareWIconRegularSharp,
    "solid": SquareWIconSolidSharp,
    "thin": SquareWIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareWIconLightSharpDuotone,
    "regular": SquareWIconRegularSharpDuotone,
    "solid": SquareWIconSolidSharpDuotone,
    "thin": SquareWIconThinSharpDuotone,
  },
};

export const SquareWIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
