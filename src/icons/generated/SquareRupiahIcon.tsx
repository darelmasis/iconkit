import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareRupiahIconLight as SquareRupiahIconLightClassic, SquareRupiahIconRegular as SquareRupiahIconRegularClassic, SquareRupiahIconSolid as SquareRupiahIconSolidClassic, SquareRupiahIconThin as SquareRupiahIconThinClassic } from "../static/classic/s.js";
import { SquareRupiahIconDefault as SquareRupiahIconDefaultDuotone, SquareRupiahIconLight as SquareRupiahIconLightDuotone, SquareRupiahIconRegular as SquareRupiahIconRegularDuotone, SquareRupiahIconThin as SquareRupiahIconThinDuotone } from "../static/duotone/s.js";
import { SquareRupiahIconLight as SquareRupiahIconLightSharp, SquareRupiahIconRegular as SquareRupiahIconRegularSharp, SquareRupiahIconSolid as SquareRupiahIconSolidSharp, SquareRupiahIconThin as SquareRupiahIconThinSharp } from "../static/sharp/s.js";
import { SquareRupiahIconLight as SquareRupiahIconLightSharpDuotone, SquareRupiahIconRegular as SquareRupiahIconRegularSharpDuotone, SquareRupiahIconSolid as SquareRupiahIconSolidSharpDuotone, SquareRupiahIconThin as SquareRupiahIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareRupiahIconLightClassic,
    "regular": SquareRupiahIconRegularClassic,
    "solid": SquareRupiahIconSolidClassic,
    "thin": SquareRupiahIconThinClassic,
  },
  "duotone": {
    "default": SquareRupiahIconDefaultDuotone,
    "light": SquareRupiahIconLightDuotone,
    "regular": SquareRupiahIconRegularDuotone,
    "thin": SquareRupiahIconThinDuotone,
  },
  "sharp": {
    "light": SquareRupiahIconLightSharp,
    "regular": SquareRupiahIconRegularSharp,
    "solid": SquareRupiahIconSolidSharp,
    "thin": SquareRupiahIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareRupiahIconLightSharpDuotone,
    "regular": SquareRupiahIconRegularSharpDuotone,
    "solid": SquareRupiahIconSolidSharpDuotone,
    "thin": SquareRupiahIconThinSharpDuotone,
  },
};

export const SquareRupiahIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
