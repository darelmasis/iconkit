import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareIIconLight as SquareIIconLightClassic, SquareIIconRegular as SquareIIconRegularClassic, SquareIIconSolid as SquareIIconSolidClassic, SquareIIconThin as SquareIIconThinClassic } from "../static/classic/s.js";
import { SquareIIconDefault as SquareIIconDefaultDuotone, SquareIIconLight as SquareIIconLightDuotone, SquareIIconRegular as SquareIIconRegularDuotone, SquareIIconThin as SquareIIconThinDuotone } from "../static/duotone/s.js";
import { SquareIIconLight as SquareIIconLightSharp, SquareIIconRegular as SquareIIconRegularSharp, SquareIIconSolid as SquareIIconSolidSharp, SquareIIconThin as SquareIIconThinSharp } from "../static/sharp/s.js";
import { SquareIIconLight as SquareIIconLightSharpDuotone, SquareIIconRegular as SquareIIconRegularSharpDuotone, SquareIIconSolid as SquareIIconSolidSharpDuotone, SquareIIconThin as SquareIIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareIIconLightClassic,
    "regular": SquareIIconRegularClassic,
    "solid": SquareIIconSolidClassic,
    "thin": SquareIIconThinClassic,
  },
  "duotone": {
    "default": SquareIIconDefaultDuotone,
    "light": SquareIIconLightDuotone,
    "regular": SquareIIconRegularDuotone,
    "thin": SquareIIconThinDuotone,
  },
  "sharp": {
    "light": SquareIIconLightSharp,
    "regular": SquareIIconRegularSharp,
    "solid": SquareIIconSolidSharp,
    "thin": SquareIIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareIIconLightSharpDuotone,
    "regular": SquareIIconRegularSharpDuotone,
    "solid": SquareIIconSolidSharpDuotone,
    "thin": SquareIIconThinSharpDuotone,
  },
};

export const SquareIIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
