import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareBIconLight as SquareBIconLightClassic, SquareBIconRegular as SquareBIconRegularClassic, SquareBIconSolid as SquareBIconSolidClassic, SquareBIconThin as SquareBIconThinClassic } from "../static/classic/s.js";
import { SquareBIconDefault as SquareBIconDefaultDuotone, SquareBIconLight as SquareBIconLightDuotone, SquareBIconRegular as SquareBIconRegularDuotone, SquareBIconThin as SquareBIconThinDuotone } from "../static/duotone/s.js";
import { SquareBIconLight as SquareBIconLightSharp, SquareBIconRegular as SquareBIconRegularSharp, SquareBIconSolid as SquareBIconSolidSharp, SquareBIconThin as SquareBIconThinSharp } from "../static/sharp/s.js";
import { SquareBIconLight as SquareBIconLightSharpDuotone, SquareBIconRegular as SquareBIconRegularSharpDuotone, SquareBIconSolid as SquareBIconSolidSharpDuotone, SquareBIconThin as SquareBIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareBIconLightClassic,
    "regular": SquareBIconRegularClassic,
    "solid": SquareBIconSolidClassic,
    "thin": SquareBIconThinClassic,
  },
  "duotone": {
    "default": SquareBIconDefaultDuotone,
    "light": SquareBIconLightDuotone,
    "regular": SquareBIconRegularDuotone,
    "thin": SquareBIconThinDuotone,
  },
  "sharp": {
    "light": SquareBIconLightSharp,
    "regular": SquareBIconRegularSharp,
    "solid": SquareBIconSolidSharp,
    "thin": SquareBIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareBIconLightSharpDuotone,
    "regular": SquareBIconRegularSharpDuotone,
    "solid": SquareBIconSolidSharpDuotone,
    "thin": SquareBIconThinSharpDuotone,
  },
};

export const SquareBIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
