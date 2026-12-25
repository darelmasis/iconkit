import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareEqualsIconLight as SquareEqualsIconLightClassic, SquareEqualsIconRegular as SquareEqualsIconRegularClassic, SquareEqualsIconSolid as SquareEqualsIconSolidClassic, SquareEqualsIconThin as SquareEqualsIconThinClassic } from "../static/classic/s.js";
import { SquareEqualsIconDefault as SquareEqualsIconDefaultDuotone, SquareEqualsIconLight as SquareEqualsIconLightDuotone, SquareEqualsIconRegular as SquareEqualsIconRegularDuotone, SquareEqualsIconThin as SquareEqualsIconThinDuotone } from "../static/duotone/s.js";
import { SquareEqualsIconLight as SquareEqualsIconLightSharp, SquareEqualsIconRegular as SquareEqualsIconRegularSharp, SquareEqualsIconSolid as SquareEqualsIconSolidSharp, SquareEqualsIconThin as SquareEqualsIconThinSharp } from "../static/sharp/s.js";
import { SquareEqualsIconLight as SquareEqualsIconLightSharpDuotone, SquareEqualsIconRegular as SquareEqualsIconRegularSharpDuotone, SquareEqualsIconSolid as SquareEqualsIconSolidSharpDuotone, SquareEqualsIconThin as SquareEqualsIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareEqualsIconLightClassic,
    "regular": SquareEqualsIconRegularClassic,
    "solid": SquareEqualsIconSolidClassic,
    "thin": SquareEqualsIconThinClassic,
  },
  "duotone": {
    "default": SquareEqualsIconDefaultDuotone,
    "light": SquareEqualsIconLightDuotone,
    "regular": SquareEqualsIconRegularDuotone,
    "thin": SquareEqualsIconThinDuotone,
  },
  "sharp": {
    "light": SquareEqualsIconLightSharp,
    "regular": SquareEqualsIconRegularSharp,
    "solid": SquareEqualsIconSolidSharp,
    "thin": SquareEqualsIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareEqualsIconLightSharpDuotone,
    "regular": SquareEqualsIconRegularSharpDuotone,
    "solid": SquareEqualsIconSolidSharpDuotone,
    "thin": SquareEqualsIconThinSharpDuotone,
  },
};

export const SquareEqualsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
