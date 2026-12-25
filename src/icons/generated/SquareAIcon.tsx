import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareAIconLight as SquareAIconLightClassic, SquareAIconRegular as SquareAIconRegularClassic, SquareAIconSolid as SquareAIconSolidClassic, SquareAIconThin as SquareAIconThinClassic } from "../static/classic/s.js";
import { SquareAIconDefault as SquareAIconDefaultDuotone, SquareAIconLight as SquareAIconLightDuotone, SquareAIconRegular as SquareAIconRegularDuotone, SquareAIconThin as SquareAIconThinDuotone } from "../static/duotone/s.js";
import { SquareAIconLight as SquareAIconLightSharp, SquareAIconRegular as SquareAIconRegularSharp, SquareAIconSolid as SquareAIconSolidSharp, SquareAIconThin as SquareAIconThinSharp } from "../static/sharp/s.js";
import { SquareAIconLight as SquareAIconLightSharpDuotone, SquareAIconRegular as SquareAIconRegularSharpDuotone, SquareAIconSolid as SquareAIconSolidSharpDuotone, SquareAIconThin as SquareAIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareAIconLightClassic,
    "regular": SquareAIconRegularClassic,
    "solid": SquareAIconSolidClassic,
    "thin": SquareAIconThinClassic,
  },
  "duotone": {
    "default": SquareAIconDefaultDuotone,
    "light": SquareAIconLightDuotone,
    "regular": SquareAIconRegularDuotone,
    "thin": SquareAIconThinDuotone,
  },
  "sharp": {
    "light": SquareAIconLightSharp,
    "regular": SquareAIconRegularSharp,
    "solid": SquareAIconSolidSharp,
    "thin": SquareAIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareAIconLightSharpDuotone,
    "regular": SquareAIconRegularSharpDuotone,
    "solid": SquareAIconSolidSharpDuotone,
    "thin": SquareAIconThinSharpDuotone,
  },
};

export const SquareAIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
