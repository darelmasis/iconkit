import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SackIconLight as SackIconLightClassic, SackIconRegular as SackIconRegularClassic, SackIconSolid as SackIconSolidClassic, SackIconThin as SackIconThinClassic } from "../static/classic/s.js";
import { SackIconDefault as SackIconDefaultDuotone, SackIconLight as SackIconLightDuotone, SackIconRegular as SackIconRegularDuotone, SackIconThin as SackIconThinDuotone } from "../static/duotone/s.js";
import { SackIconLight as SackIconLightSharp, SackIconRegular as SackIconRegularSharp, SackIconSolid as SackIconSolidSharp, SackIconThin as SackIconThinSharp } from "../static/sharp/s.js";
import { SackIconLight as SackIconLightSharpDuotone, SackIconRegular as SackIconRegularSharpDuotone, SackIconSolid as SackIconSolidSharpDuotone, SackIconThin as SackIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SackIconLightClassic,
    "regular": SackIconRegularClassic,
    "solid": SackIconSolidClassic,
    "thin": SackIconThinClassic,
  },
  "duotone": {
    "default": SackIconDefaultDuotone,
    "light": SackIconLightDuotone,
    "regular": SackIconRegularDuotone,
    "thin": SackIconThinDuotone,
  },
  "sharp": {
    "light": SackIconLightSharp,
    "regular": SackIconRegularSharp,
    "solid": SackIconSolidSharp,
    "thin": SackIconThinSharp,
  },
  "sharp-duotone": {
    "light": SackIconLightSharpDuotone,
    "regular": SackIconRegularSharpDuotone,
    "solid": SackIconSolidSharpDuotone,
    "thin": SackIconThinSharpDuotone,
  },
};

export const SackIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
