import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareVIconLight as SquareVIconLightClassic, SquareVIconRegular as SquareVIconRegularClassic, SquareVIconSolid as SquareVIconSolidClassic, SquareVIconThin as SquareVIconThinClassic } from "../static/classic/s.js";
import { SquareVIconDefault as SquareVIconDefaultDuotone, SquareVIconLight as SquareVIconLightDuotone, SquareVIconRegular as SquareVIconRegularDuotone, SquareVIconThin as SquareVIconThinDuotone } from "../static/duotone/s.js";
import { SquareVIconLight as SquareVIconLightSharp, SquareVIconRegular as SquareVIconRegularSharp, SquareVIconSolid as SquareVIconSolidSharp, SquareVIconThin as SquareVIconThinSharp } from "../static/sharp/s.js";
import { SquareVIconLight as SquareVIconLightSharpDuotone, SquareVIconRegular as SquareVIconRegularSharpDuotone, SquareVIconSolid as SquareVIconSolidSharpDuotone, SquareVIconThin as SquareVIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareVIconLightClassic,
    "regular": SquareVIconRegularClassic,
    "solid": SquareVIconSolidClassic,
    "thin": SquareVIconThinClassic,
  },
  "duotone": {
    "default": SquareVIconDefaultDuotone,
    "light": SquareVIconLightDuotone,
    "regular": SquareVIconRegularDuotone,
    "thin": SquareVIconThinDuotone,
  },
  "sharp": {
    "light": SquareVIconLightSharp,
    "regular": SquareVIconRegularSharp,
    "solid": SquareVIconSolidSharp,
    "thin": SquareVIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareVIconLightSharpDuotone,
    "regular": SquareVIconRegularSharpDuotone,
    "solid": SquareVIconSolidSharpDuotone,
    "thin": SquareVIconThinSharpDuotone,
  },
};

export const SquareVIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
