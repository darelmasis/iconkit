import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareUIconLight as SquareUIconLightClassic, SquareUIconRegular as SquareUIconRegularClassic, SquareUIconSolid as SquareUIconSolidClassic, SquareUIconThin as SquareUIconThinClassic } from "../static/classic/s.js";
import { SquareUIconDefault as SquareUIconDefaultDuotone, SquareUIconLight as SquareUIconLightDuotone, SquareUIconRegular as SquareUIconRegularDuotone, SquareUIconThin as SquareUIconThinDuotone } from "../static/duotone/s.js";
import { SquareUIconLight as SquareUIconLightSharp, SquareUIconRegular as SquareUIconRegularSharp, SquareUIconSolid as SquareUIconSolidSharp, SquareUIconThin as SquareUIconThinSharp } from "../static/sharp/s.js";
import { SquareUIconLight as SquareUIconLightSharpDuotone, SquareUIconRegular as SquareUIconRegularSharpDuotone, SquareUIconSolid as SquareUIconSolidSharpDuotone, SquareUIconThin as SquareUIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareUIconLightClassic,
    "regular": SquareUIconRegularClassic,
    "solid": SquareUIconSolidClassic,
    "thin": SquareUIconThinClassic,
  },
  "duotone": {
    "default": SquareUIconDefaultDuotone,
    "light": SquareUIconLightDuotone,
    "regular": SquareUIconRegularDuotone,
    "thin": SquareUIconThinDuotone,
  },
  "sharp": {
    "light": SquareUIconLightSharp,
    "regular": SquareUIconRegularSharp,
    "solid": SquareUIconSolidSharp,
    "thin": SquareUIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareUIconLightSharpDuotone,
    "regular": SquareUIconRegularSharpDuotone,
    "solid": SquareUIconSolidSharpDuotone,
    "thin": SquareUIconThinSharpDuotone,
  },
};

export const SquareUIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
