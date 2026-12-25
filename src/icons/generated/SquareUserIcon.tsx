import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareUserIconLight as SquareUserIconLightClassic, SquareUserIconRegular as SquareUserIconRegularClassic, SquareUserIconSolid as SquareUserIconSolidClassic, SquareUserIconThin as SquareUserIconThinClassic } from "../static/classic/s.js";
import { SquareUserIconDefault as SquareUserIconDefaultDuotone, SquareUserIconLight as SquareUserIconLightDuotone, SquareUserIconRegular as SquareUserIconRegularDuotone, SquareUserIconThin as SquareUserIconThinDuotone } from "../static/duotone/s.js";
import { SquareUserIconLight as SquareUserIconLightSharp, SquareUserIconRegular as SquareUserIconRegularSharp, SquareUserIconSolid as SquareUserIconSolidSharp, SquareUserIconThin as SquareUserIconThinSharp } from "../static/sharp/s.js";
import { SquareUserIconLight as SquareUserIconLightSharpDuotone, SquareUserIconRegular as SquareUserIconRegularSharpDuotone, SquareUserIconSolid as SquareUserIconSolidSharpDuotone, SquareUserIconThin as SquareUserIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareUserIconLightClassic,
    "regular": SquareUserIconRegularClassic,
    "solid": SquareUserIconSolidClassic,
    "thin": SquareUserIconThinClassic,
  },
  "duotone": {
    "default": SquareUserIconDefaultDuotone,
    "light": SquareUserIconLightDuotone,
    "regular": SquareUserIconRegularDuotone,
    "thin": SquareUserIconThinDuotone,
  },
  "sharp": {
    "light": SquareUserIconLightSharp,
    "regular": SquareUserIconRegularSharp,
    "solid": SquareUserIconSolidSharp,
    "thin": SquareUserIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareUserIconLightSharpDuotone,
    "regular": SquareUserIconRegularSharpDuotone,
    "solid": SquareUserIconSolidSharpDuotone,
    "thin": SquareUserIconThinSharpDuotone,
  },
};

export const SquareUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
