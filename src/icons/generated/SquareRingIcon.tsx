import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareRingIconLight as SquareRingIconLightClassic, SquareRingIconRegular as SquareRingIconRegularClassic, SquareRingIconSolid as SquareRingIconSolidClassic, SquareRingIconThin as SquareRingIconThinClassic } from "../static/classic/s.js";
import { SquareRingIconDefault as SquareRingIconDefaultDuotone, SquareRingIconLight as SquareRingIconLightDuotone, SquareRingIconRegular as SquareRingIconRegularDuotone, SquareRingIconThin as SquareRingIconThinDuotone } from "../static/duotone/s.js";
import { SquareRingIconLight as SquareRingIconLightSharp, SquareRingIconRegular as SquareRingIconRegularSharp, SquareRingIconSolid as SquareRingIconSolidSharp, SquareRingIconThin as SquareRingIconThinSharp } from "../static/sharp/s.js";
import { SquareRingIconLight as SquareRingIconLightSharpDuotone, SquareRingIconRegular as SquareRingIconRegularSharpDuotone, SquareRingIconSolid as SquareRingIconSolidSharpDuotone, SquareRingIconThin as SquareRingIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareRingIconLightClassic,
    "regular": SquareRingIconRegularClassic,
    "solid": SquareRingIconSolidClassic,
    "thin": SquareRingIconThinClassic,
  },
  "duotone": {
    "default": SquareRingIconDefaultDuotone,
    "light": SquareRingIconLightDuotone,
    "regular": SquareRingIconRegularDuotone,
    "thin": SquareRingIconThinDuotone,
  },
  "sharp": {
    "light": SquareRingIconLightSharp,
    "regular": SquareRingIconRegularSharp,
    "solid": SquareRingIconSolidSharp,
    "thin": SquareRingIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareRingIconLightSharpDuotone,
    "regular": SquareRingIconRegularSharpDuotone,
    "solid": SquareRingIconSolidSharpDuotone,
    "thin": SquareRingIconThinSharpDuotone,
  },
};

export const SquareRingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
