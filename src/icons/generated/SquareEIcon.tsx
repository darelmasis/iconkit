import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareEIconLight as SquareEIconLightClassic, SquareEIconRegular as SquareEIconRegularClassic, SquareEIconSolid as SquareEIconSolidClassic, SquareEIconThin as SquareEIconThinClassic } from "../static/classic/s.js";
import { SquareEIconDefault as SquareEIconDefaultDuotone, SquareEIconLight as SquareEIconLightDuotone, SquareEIconRegular as SquareEIconRegularDuotone, SquareEIconThin as SquareEIconThinDuotone } from "../static/duotone/s.js";
import { SquareEIconLight as SquareEIconLightSharp, SquareEIconRegular as SquareEIconRegularSharp, SquareEIconSolid as SquareEIconSolidSharp, SquareEIconThin as SquareEIconThinSharp } from "../static/sharp/s.js";
import { SquareEIconLight as SquareEIconLightSharpDuotone, SquareEIconRegular as SquareEIconRegularSharpDuotone, SquareEIconSolid as SquareEIconSolidSharpDuotone, SquareEIconThin as SquareEIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareEIconLightClassic,
    "regular": SquareEIconRegularClassic,
    "solid": SquareEIconSolidClassic,
    "thin": SquareEIconThinClassic,
  },
  "duotone": {
    "default": SquareEIconDefaultDuotone,
    "light": SquareEIconLightDuotone,
    "regular": SquareEIconRegularDuotone,
    "thin": SquareEIconThinDuotone,
  },
  "sharp": {
    "light": SquareEIconLightSharp,
    "regular": SquareEIconRegularSharp,
    "solid": SquareEIconSolidSharp,
    "thin": SquareEIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareEIconLightSharpDuotone,
    "regular": SquareEIconRegularSharpDuotone,
    "solid": SquareEIconSolidSharpDuotone,
    "thin": SquareEIconThinSharpDuotone,
  },
};

export const SquareEIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
