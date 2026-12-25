import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareAmpersandIconLight as SquareAmpersandIconLightClassic, SquareAmpersandIconRegular as SquareAmpersandIconRegularClassic, SquareAmpersandIconSolid as SquareAmpersandIconSolidClassic, SquareAmpersandIconThin as SquareAmpersandIconThinClassic } from "../static/classic/s.js";
import { SquareAmpersandIconDefault as SquareAmpersandIconDefaultDuotone, SquareAmpersandIconLight as SquareAmpersandIconLightDuotone, SquareAmpersandIconRegular as SquareAmpersandIconRegularDuotone, SquareAmpersandIconThin as SquareAmpersandIconThinDuotone } from "../static/duotone/s.js";
import { SquareAmpersandIconLight as SquareAmpersandIconLightSharp, SquareAmpersandIconRegular as SquareAmpersandIconRegularSharp, SquareAmpersandIconSolid as SquareAmpersandIconSolidSharp, SquareAmpersandIconThin as SquareAmpersandIconThinSharp } from "../static/sharp/s.js";
import { SquareAmpersandIconLight as SquareAmpersandIconLightSharpDuotone, SquareAmpersandIconRegular as SquareAmpersandIconRegularSharpDuotone, SquareAmpersandIconSolid as SquareAmpersandIconSolidSharpDuotone, SquareAmpersandIconThin as SquareAmpersandIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareAmpersandIconLightClassic,
    "regular": SquareAmpersandIconRegularClassic,
    "solid": SquareAmpersandIconSolidClassic,
    "thin": SquareAmpersandIconThinClassic,
  },
  "duotone": {
    "default": SquareAmpersandIconDefaultDuotone,
    "light": SquareAmpersandIconLightDuotone,
    "regular": SquareAmpersandIconRegularDuotone,
    "thin": SquareAmpersandIconThinDuotone,
  },
  "sharp": {
    "light": SquareAmpersandIconLightSharp,
    "regular": SquareAmpersandIconRegularSharp,
    "solid": SquareAmpersandIconSolidSharp,
    "thin": SquareAmpersandIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareAmpersandIconLightSharpDuotone,
    "regular": SquareAmpersandIconRegularSharpDuotone,
    "solid": SquareAmpersandIconSolidSharpDuotone,
    "thin": SquareAmpersandIconThinSharpDuotone,
  },
};

export const SquareAmpersandIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
