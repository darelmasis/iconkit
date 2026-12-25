import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareFlorinIconLight as SquareFlorinIconLightClassic, SquareFlorinIconRegular as SquareFlorinIconRegularClassic, SquareFlorinIconSolid as SquareFlorinIconSolidClassic, SquareFlorinIconThin as SquareFlorinIconThinClassic } from "../static/classic/s.js";
import { SquareFlorinIconDefault as SquareFlorinIconDefaultDuotone, SquareFlorinIconLight as SquareFlorinIconLightDuotone, SquareFlorinIconRegular as SquareFlorinIconRegularDuotone, SquareFlorinIconThin as SquareFlorinIconThinDuotone } from "../static/duotone/s.js";
import { SquareFlorinIconLight as SquareFlorinIconLightSharp, SquareFlorinIconRegular as SquareFlorinIconRegularSharp, SquareFlorinIconSolid as SquareFlorinIconSolidSharp, SquareFlorinIconThin as SquareFlorinIconThinSharp } from "../static/sharp/s.js";
import { SquareFlorinIconLight as SquareFlorinIconLightSharpDuotone, SquareFlorinIconRegular as SquareFlorinIconRegularSharpDuotone, SquareFlorinIconSolid as SquareFlorinIconSolidSharpDuotone, SquareFlorinIconThin as SquareFlorinIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareFlorinIconLightClassic,
    "regular": SquareFlorinIconRegularClassic,
    "solid": SquareFlorinIconSolidClassic,
    "thin": SquareFlorinIconThinClassic,
  },
  "duotone": {
    "default": SquareFlorinIconDefaultDuotone,
    "light": SquareFlorinIconLightDuotone,
    "regular": SquareFlorinIconRegularDuotone,
    "thin": SquareFlorinIconThinDuotone,
  },
  "sharp": {
    "light": SquareFlorinIconLightSharp,
    "regular": SquareFlorinIconRegularSharp,
    "solid": SquareFlorinIconSolidSharp,
    "thin": SquareFlorinIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareFlorinIconLightSharpDuotone,
    "regular": SquareFlorinIconRegularSharpDuotone,
    "solid": SquareFlorinIconSolidSharpDuotone,
    "thin": SquareFlorinIconThinSharpDuotone,
  },
};

export const SquareFlorinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
