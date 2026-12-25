import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareKIconLight as SquareKIconLightClassic, SquareKIconRegular as SquareKIconRegularClassic, SquareKIconSolid as SquareKIconSolidClassic, SquareKIconThin as SquareKIconThinClassic } from "../static/classic/s.js";
import { SquareKIconDefault as SquareKIconDefaultDuotone, SquareKIconLight as SquareKIconLightDuotone, SquareKIconRegular as SquareKIconRegularDuotone, SquareKIconThin as SquareKIconThinDuotone } from "../static/duotone/s.js";
import { SquareKIconLight as SquareKIconLightSharp, SquareKIconRegular as SquareKIconRegularSharp, SquareKIconSolid as SquareKIconSolidSharp, SquareKIconThin as SquareKIconThinSharp } from "../static/sharp/s.js";
import { SquareKIconLight as SquareKIconLightSharpDuotone, SquareKIconRegular as SquareKIconRegularSharpDuotone, SquareKIconSolid as SquareKIconSolidSharpDuotone, SquareKIconThin as SquareKIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareKIconLightClassic,
    "regular": SquareKIconRegularClassic,
    "solid": SquareKIconSolidClassic,
    "thin": SquareKIconThinClassic,
  },
  "duotone": {
    "default": SquareKIconDefaultDuotone,
    "light": SquareKIconLightDuotone,
    "regular": SquareKIconRegularDuotone,
    "thin": SquareKIconThinDuotone,
  },
  "sharp": {
    "light": SquareKIconLightSharp,
    "regular": SquareKIconRegularSharp,
    "solid": SquareKIconSolidSharp,
    "thin": SquareKIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareKIconLightSharpDuotone,
    "regular": SquareKIconRegularSharpDuotone,
    "solid": SquareKIconSolidSharpDuotone,
    "thin": SquareKIconThinSharpDuotone,
  },
};

export const SquareKIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
