import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareRIconLight as SquareRIconLightClassic, SquareRIconRegular as SquareRIconRegularClassic, SquareRIconSolid as SquareRIconSolidClassic, SquareRIconThin as SquareRIconThinClassic } from "../static/classic/s.js";
import { SquareRIconDefault as SquareRIconDefaultDuotone, SquareRIconLight as SquareRIconLightDuotone, SquareRIconRegular as SquareRIconRegularDuotone, SquareRIconThin as SquareRIconThinDuotone } from "../static/duotone/s.js";
import { SquareRIconLight as SquareRIconLightSharp, SquareRIconRegular as SquareRIconRegularSharp, SquareRIconSolid as SquareRIconSolidSharp, SquareRIconThin as SquareRIconThinSharp } from "../static/sharp/s.js";
import { SquareRIconLight as SquareRIconLightSharpDuotone, SquareRIconRegular as SquareRIconRegularSharpDuotone, SquareRIconSolid as SquareRIconSolidSharpDuotone, SquareRIconThin as SquareRIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareRIconLightClassic,
    "regular": SquareRIconRegularClassic,
    "solid": SquareRIconSolidClassic,
    "thin": SquareRIconThinClassic,
  },
  "duotone": {
    "default": SquareRIconDefaultDuotone,
    "light": SquareRIconLightDuotone,
    "regular": SquareRIconRegularDuotone,
    "thin": SquareRIconThinDuotone,
  },
  "sharp": {
    "light": SquareRIconLightSharp,
    "regular": SquareRIconRegularSharp,
    "solid": SquareRIconSolidSharp,
    "thin": SquareRIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareRIconLightSharpDuotone,
    "regular": SquareRIconRegularSharpDuotone,
    "solid": SquareRIconSolidSharpDuotone,
    "thin": SquareRIconThinSharpDuotone,
  },
};

export const SquareRIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
