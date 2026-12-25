import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareStarIconLight as SquareStarIconLightClassic, SquareStarIconRegular as SquareStarIconRegularClassic, SquareStarIconSolid as SquareStarIconSolidClassic, SquareStarIconThin as SquareStarIconThinClassic } from "../static/classic/s.js";
import { SquareStarIconDefault as SquareStarIconDefaultDuotone, SquareStarIconLight as SquareStarIconLightDuotone, SquareStarIconRegular as SquareStarIconRegularDuotone, SquareStarIconThin as SquareStarIconThinDuotone } from "../static/duotone/s.js";
import { SquareStarIconLight as SquareStarIconLightSharp, SquareStarIconRegular as SquareStarIconRegularSharp, SquareStarIconSolid as SquareStarIconSolidSharp, SquareStarIconThin as SquareStarIconThinSharp } from "../static/sharp/s.js";
import { SquareStarIconLight as SquareStarIconLightSharpDuotone, SquareStarIconRegular as SquareStarIconRegularSharpDuotone, SquareStarIconSolid as SquareStarIconSolidSharpDuotone, SquareStarIconThin as SquareStarIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareStarIconLightClassic,
    "regular": SquareStarIconRegularClassic,
    "solid": SquareStarIconSolidClassic,
    "thin": SquareStarIconThinClassic,
  },
  "duotone": {
    "default": SquareStarIconDefaultDuotone,
    "light": SquareStarIconLightDuotone,
    "regular": SquareStarIconRegularDuotone,
    "thin": SquareStarIconThinDuotone,
  },
  "sharp": {
    "light": SquareStarIconLightSharp,
    "regular": SquareStarIconRegularSharp,
    "solid": SquareStarIconSolidSharp,
    "thin": SquareStarIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareStarIconLightSharpDuotone,
    "regular": SquareStarIconRegularSharpDuotone,
    "solid": SquareStarIconSolidSharpDuotone,
    "thin": SquareStarIconThinSharpDuotone,
  },
};

export const SquareStarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
