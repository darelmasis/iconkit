import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareBoltIconLight as SquareBoltIconLightClassic, SquareBoltIconRegular as SquareBoltIconRegularClassic, SquareBoltIconSolid as SquareBoltIconSolidClassic, SquareBoltIconThin as SquareBoltIconThinClassic } from "../static/classic/s.js";
import { SquareBoltIconDefault as SquareBoltIconDefaultDuotone, SquareBoltIconLight as SquareBoltIconLightDuotone, SquareBoltIconRegular as SquareBoltIconRegularDuotone, SquareBoltIconThin as SquareBoltIconThinDuotone } from "../static/duotone/s.js";
import { SquareBoltIconLight as SquareBoltIconLightSharp, SquareBoltIconRegular as SquareBoltIconRegularSharp, SquareBoltIconSolid as SquareBoltIconSolidSharp, SquareBoltIconThin as SquareBoltIconThinSharp } from "../static/sharp/s.js";
import { SquareBoltIconLight as SquareBoltIconLightSharpDuotone, SquareBoltIconRegular as SquareBoltIconRegularSharpDuotone, SquareBoltIconSolid as SquareBoltIconSolidSharpDuotone, SquareBoltIconThin as SquareBoltIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareBoltIconLightClassic,
    "regular": SquareBoltIconRegularClassic,
    "solid": SquareBoltIconSolidClassic,
    "thin": SquareBoltIconThinClassic,
  },
  "duotone": {
    "default": SquareBoltIconDefaultDuotone,
    "light": SquareBoltIconLightDuotone,
    "regular": SquareBoltIconRegularDuotone,
    "thin": SquareBoltIconThinDuotone,
  },
  "sharp": {
    "light": SquareBoltIconLightSharp,
    "regular": SquareBoltIconRegularSharp,
    "solid": SquareBoltIconSolidSharp,
    "thin": SquareBoltIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareBoltIconLightSharpDuotone,
    "regular": SquareBoltIconRegularSharpDuotone,
    "solid": SquareBoltIconSolidSharpDuotone,
    "thin": SquareBoltIconThinSharpDuotone,
  },
};

export const SquareBoltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
