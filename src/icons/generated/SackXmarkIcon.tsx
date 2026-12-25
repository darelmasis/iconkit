import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SackXmarkIconLight as SackXmarkIconLightClassic, SackXmarkIconRegular as SackXmarkIconRegularClassic, SackXmarkIconSolid as SackXmarkIconSolidClassic, SackXmarkIconThin as SackXmarkIconThinClassic } from "../static/classic/s.js";
import { SackXmarkIconDefault as SackXmarkIconDefaultDuotone, SackXmarkIconLight as SackXmarkIconLightDuotone, SackXmarkIconRegular as SackXmarkIconRegularDuotone, SackXmarkIconThin as SackXmarkIconThinDuotone } from "../static/duotone/s.js";
import { SackXmarkIconLight as SackXmarkIconLightSharp, SackXmarkIconRegular as SackXmarkIconRegularSharp, SackXmarkIconSolid as SackXmarkIconSolidSharp, SackXmarkIconThin as SackXmarkIconThinSharp } from "../static/sharp/s.js";
import { SackXmarkIconLight as SackXmarkIconLightSharpDuotone, SackXmarkIconRegular as SackXmarkIconRegularSharpDuotone, SackXmarkIconSolid as SackXmarkIconSolidSharpDuotone, SackXmarkIconThin as SackXmarkIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SackXmarkIconLightClassic,
    "regular": SackXmarkIconRegularClassic,
    "solid": SackXmarkIconSolidClassic,
    "thin": SackXmarkIconThinClassic,
  },
  "duotone": {
    "default": SackXmarkIconDefaultDuotone,
    "light": SackXmarkIconLightDuotone,
    "regular": SackXmarkIconRegularDuotone,
    "thin": SackXmarkIconThinDuotone,
  },
  "sharp": {
    "light": SackXmarkIconLightSharp,
    "regular": SackXmarkIconRegularSharp,
    "solid": SackXmarkIconSolidSharp,
    "thin": SackXmarkIconThinSharp,
  },
  "sharp-duotone": {
    "light": SackXmarkIconLightSharpDuotone,
    "regular": SackXmarkIconRegularSharpDuotone,
    "solid": SackXmarkIconSolidSharpDuotone,
    "thin": SackXmarkIconThinSharpDuotone,
  },
};

export const SackXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
