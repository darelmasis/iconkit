import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareNairaIconLight as SquareNairaIconLightClassic, SquareNairaIconRegular as SquareNairaIconRegularClassic, SquareNairaIconSolid as SquareNairaIconSolidClassic, SquareNairaIconThin as SquareNairaIconThinClassic } from "../static/classic/s.js";
import { SquareNairaIconDefault as SquareNairaIconDefaultDuotone, SquareNairaIconLight as SquareNairaIconLightDuotone, SquareNairaIconRegular as SquareNairaIconRegularDuotone, SquareNairaIconThin as SquareNairaIconThinDuotone } from "../static/duotone/s.js";
import { SquareNairaIconLight as SquareNairaIconLightSharp, SquareNairaIconRegular as SquareNairaIconRegularSharp, SquareNairaIconSolid as SquareNairaIconSolidSharp, SquareNairaIconThin as SquareNairaIconThinSharp } from "../static/sharp/s.js";
import { SquareNairaIconLight as SquareNairaIconLightSharpDuotone, SquareNairaIconRegular as SquareNairaIconRegularSharpDuotone, SquareNairaIconSolid as SquareNairaIconSolidSharpDuotone, SquareNairaIconThin as SquareNairaIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareNairaIconLightClassic,
    "regular": SquareNairaIconRegularClassic,
    "solid": SquareNairaIconSolidClassic,
    "thin": SquareNairaIconThinClassic,
  },
  "duotone": {
    "default": SquareNairaIconDefaultDuotone,
    "light": SquareNairaIconLightDuotone,
    "regular": SquareNairaIconRegularDuotone,
    "thin": SquareNairaIconThinDuotone,
  },
  "sharp": {
    "light": SquareNairaIconLightSharp,
    "regular": SquareNairaIconRegularSharp,
    "solid": SquareNairaIconSolidSharp,
    "thin": SquareNairaIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareNairaIconLightSharpDuotone,
    "regular": SquareNairaIconRegularSharpDuotone,
    "solid": SquareNairaIconSolidSharpDuotone,
    "thin": SquareNairaIconThinSharpDuotone,
  },
};

export const SquareNairaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
