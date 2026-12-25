import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareRubleIconLight as SquareRubleIconLightClassic, SquareRubleIconRegular as SquareRubleIconRegularClassic, SquareRubleIconSolid as SquareRubleIconSolidClassic, SquareRubleIconThin as SquareRubleIconThinClassic } from "../static/classic/s.js";
import { SquareRubleIconDefault as SquareRubleIconDefaultDuotone, SquareRubleIconLight as SquareRubleIconLightDuotone, SquareRubleIconRegular as SquareRubleIconRegularDuotone, SquareRubleIconThin as SquareRubleIconThinDuotone } from "../static/duotone/s.js";
import { SquareRubleIconLight as SquareRubleIconLightSharp, SquareRubleIconRegular as SquareRubleIconRegularSharp, SquareRubleIconSolid as SquareRubleIconSolidSharp, SquareRubleIconThin as SquareRubleIconThinSharp } from "../static/sharp/s.js";
import { SquareRubleIconLight as SquareRubleIconLightSharpDuotone, SquareRubleIconRegular as SquareRubleIconRegularSharpDuotone, SquareRubleIconSolid as SquareRubleIconSolidSharpDuotone, SquareRubleIconThin as SquareRubleIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareRubleIconLightClassic,
    "regular": SquareRubleIconRegularClassic,
    "solid": SquareRubleIconSolidClassic,
    "thin": SquareRubleIconThinClassic,
  },
  "duotone": {
    "default": SquareRubleIconDefaultDuotone,
    "light": SquareRubleIconLightDuotone,
    "regular": SquareRubleIconRegularDuotone,
    "thin": SquareRubleIconThinDuotone,
  },
  "sharp": {
    "light": SquareRubleIconLightSharp,
    "regular": SquareRubleIconRegularSharp,
    "solid": SquareRubleIconSolidSharp,
    "thin": SquareRubleIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareRubleIconLightSharpDuotone,
    "regular": SquareRubleIconRegularSharpDuotone,
    "solid": SquareRubleIconSolidSharpDuotone,
    "thin": SquareRubleIconThinSharpDuotone,
  },
};

export const SquareRubleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
