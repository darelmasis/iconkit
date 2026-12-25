import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareYIconLight as SquareYIconLightClassic, SquareYIconRegular as SquareYIconRegularClassic, SquareYIconSolid as SquareYIconSolidClassic, SquareYIconThin as SquareYIconThinClassic } from "../static/classic/s.js";
import { SquareYIconDefault as SquareYIconDefaultDuotone, SquareYIconLight as SquareYIconLightDuotone, SquareYIconRegular as SquareYIconRegularDuotone, SquareYIconThin as SquareYIconThinDuotone } from "../static/duotone/s.js";
import { SquareYIconLight as SquareYIconLightSharp, SquareYIconRegular as SquareYIconRegularSharp, SquareYIconSolid as SquareYIconSolidSharp, SquareYIconThin as SquareYIconThinSharp } from "../static/sharp/s.js";
import { SquareYIconLight as SquareYIconLightSharpDuotone, SquareYIconRegular as SquareYIconRegularSharpDuotone, SquareYIconSolid as SquareYIconSolidSharpDuotone, SquareYIconThin as SquareYIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareYIconLightClassic,
    "regular": SquareYIconRegularClassic,
    "solid": SquareYIconSolidClassic,
    "thin": SquareYIconThinClassic,
  },
  "duotone": {
    "default": SquareYIconDefaultDuotone,
    "light": SquareYIconLightDuotone,
    "regular": SquareYIconRegularDuotone,
    "thin": SquareYIconThinDuotone,
  },
  "sharp": {
    "light": SquareYIconLightSharp,
    "regular": SquareYIconRegularSharp,
    "solid": SquareYIconSolidSharp,
    "thin": SquareYIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareYIconLightSharpDuotone,
    "regular": SquareYIconRegularSharpDuotone,
    "solid": SquareYIconSolidSharpDuotone,
    "thin": SquareYIconThinSharpDuotone,
  },
};

export const SquareYIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
