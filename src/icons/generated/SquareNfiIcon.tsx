import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareNfiIconLight as SquareNfiIconLightClassic, SquareNfiIconRegular as SquareNfiIconRegularClassic, SquareNfiIconSolid as SquareNfiIconSolidClassic, SquareNfiIconThin as SquareNfiIconThinClassic } from "../static/classic/s.js";
import { SquareNfiIconDefault as SquareNfiIconDefaultDuotone, SquareNfiIconLight as SquareNfiIconLightDuotone, SquareNfiIconRegular as SquareNfiIconRegularDuotone, SquareNfiIconThin as SquareNfiIconThinDuotone } from "../static/duotone/s.js";
import { SquareNfiIconLight as SquareNfiIconLightSharp, SquareNfiIconRegular as SquareNfiIconRegularSharp, SquareNfiIconSolid as SquareNfiIconSolidSharp, SquareNfiIconThin as SquareNfiIconThinSharp } from "../static/sharp/s.js";
import { SquareNfiIconLight as SquareNfiIconLightSharpDuotone, SquareNfiIconRegular as SquareNfiIconRegularSharpDuotone, SquareNfiIconSolid as SquareNfiIconSolidSharpDuotone, SquareNfiIconThin as SquareNfiIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareNfiIconLightClassic,
    "regular": SquareNfiIconRegularClassic,
    "solid": SquareNfiIconSolidClassic,
    "thin": SquareNfiIconThinClassic,
  },
  "duotone": {
    "default": SquareNfiIconDefaultDuotone,
    "light": SquareNfiIconLightDuotone,
    "regular": SquareNfiIconRegularDuotone,
    "thin": SquareNfiIconThinDuotone,
  },
  "sharp": {
    "light": SquareNfiIconLightSharp,
    "regular": SquareNfiIconRegularSharp,
    "solid": SquareNfiIconSolidSharp,
    "thin": SquareNfiIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareNfiIconLightSharpDuotone,
    "regular": SquareNfiIconRegularSharpDuotone,
    "solid": SquareNfiIconSolidSharpDuotone,
    "thin": SquareNfiIconThinSharpDuotone,
  },
};

export const SquareNfiIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
