import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareXIconLight as SquareXIconLightClassic, SquareXIconRegular as SquareXIconRegularClassic, SquareXIconSolid as SquareXIconSolidClassic, SquareXIconThin as SquareXIconThinClassic } from "../static/classic/s.js";
import { SquareXIconDefault as SquareXIconDefaultDuotone, SquareXIconLight as SquareXIconLightDuotone, SquareXIconRegular as SquareXIconRegularDuotone, SquareXIconThin as SquareXIconThinDuotone } from "../static/duotone/s.js";
import { SquareXIconLight as SquareXIconLightSharp, SquareXIconRegular as SquareXIconRegularSharp, SquareXIconSolid as SquareXIconSolidSharp, SquareXIconThin as SquareXIconThinSharp } from "../static/sharp/s.js";
import { SquareXIconLight as SquareXIconLightSharpDuotone, SquareXIconRegular as SquareXIconRegularSharpDuotone, SquareXIconSolid as SquareXIconSolidSharpDuotone, SquareXIconThin as SquareXIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareXIconLightClassic,
    "regular": SquareXIconRegularClassic,
    "solid": SquareXIconSolidClassic,
    "thin": SquareXIconThinClassic,
  },
  "duotone": {
    "default": SquareXIconDefaultDuotone,
    "light": SquareXIconLightDuotone,
    "regular": SquareXIconRegularDuotone,
    "thin": SquareXIconThinDuotone,
  },
  "sharp": {
    "light": SquareXIconLightSharp,
    "regular": SquareXIconRegularSharp,
    "solid": SquareXIconSolidSharp,
    "thin": SquareXIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareXIconLightSharpDuotone,
    "regular": SquareXIconRegularSharpDuotone,
    "solid": SquareXIconSolidSharpDuotone,
    "thin": SquareXIconThinSharpDuotone,
  },
};

export const SquareXIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
