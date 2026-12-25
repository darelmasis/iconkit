import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareBitcoinIconLight as SquareBitcoinIconLightClassic, SquareBitcoinIconRegular as SquareBitcoinIconRegularClassic, SquareBitcoinIconSolid as SquareBitcoinIconSolidClassic, SquareBitcoinIconThin as SquareBitcoinIconThinClassic } from "../static/classic/s.js";
import { SquareBitcoinIconDefault as SquareBitcoinIconDefaultDuotone, SquareBitcoinIconLight as SquareBitcoinIconLightDuotone, SquareBitcoinIconRegular as SquareBitcoinIconRegularDuotone, SquareBitcoinIconThin as SquareBitcoinIconThinDuotone } from "../static/duotone/s.js";
import { SquareBitcoinIconLight as SquareBitcoinIconLightSharp, SquareBitcoinIconRegular as SquareBitcoinIconRegularSharp, SquareBitcoinIconSolid as SquareBitcoinIconSolidSharp, SquareBitcoinIconThin as SquareBitcoinIconThinSharp } from "../static/sharp/s.js";
import { SquareBitcoinIconLight as SquareBitcoinIconLightSharpDuotone, SquareBitcoinIconRegular as SquareBitcoinIconRegularSharpDuotone, SquareBitcoinIconSolid as SquareBitcoinIconSolidSharpDuotone, SquareBitcoinIconThin as SquareBitcoinIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareBitcoinIconLightClassic,
    "regular": SquareBitcoinIconRegularClassic,
    "solid": SquareBitcoinIconSolidClassic,
    "thin": SquareBitcoinIconThinClassic,
  },
  "duotone": {
    "default": SquareBitcoinIconDefaultDuotone,
    "light": SquareBitcoinIconLightDuotone,
    "regular": SquareBitcoinIconRegularDuotone,
    "thin": SquareBitcoinIconThinDuotone,
  },
  "sharp": {
    "light": SquareBitcoinIconLightSharp,
    "regular": SquareBitcoinIconRegularSharp,
    "solid": SquareBitcoinIconSolidSharp,
    "thin": SquareBitcoinIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareBitcoinIconLightSharpDuotone,
    "regular": SquareBitcoinIconRegularSharpDuotone,
    "solid": SquareBitcoinIconSolidSharpDuotone,
    "thin": SquareBitcoinIconThinSharpDuotone,
  },
};

export const SquareBitcoinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
