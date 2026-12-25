import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SmokeIconLight as SmokeIconLightClassic, SmokeIconRegular as SmokeIconRegularClassic, SmokeIconSolid as SmokeIconSolidClassic, SmokeIconThin as SmokeIconThinClassic } from "../static/classic/s.js";
import { SmokeIconDefault as SmokeIconDefaultDuotone, SmokeIconLight as SmokeIconLightDuotone, SmokeIconRegular as SmokeIconRegularDuotone, SmokeIconThin as SmokeIconThinDuotone } from "../static/duotone/s.js";
import { SmokeIconLight as SmokeIconLightSharp, SmokeIconRegular as SmokeIconRegularSharp, SmokeIconSolid as SmokeIconSolidSharp, SmokeIconThin as SmokeIconThinSharp } from "../static/sharp/s.js";
import { SmokeIconLight as SmokeIconLightSharpDuotone, SmokeIconRegular as SmokeIconRegularSharpDuotone, SmokeIconSolid as SmokeIconSolidSharpDuotone, SmokeIconThin as SmokeIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SmokeIconLightClassic,
    "regular": SmokeIconRegularClassic,
    "solid": SmokeIconSolidClassic,
    "thin": SmokeIconThinClassic,
  },
  "duotone": {
    "default": SmokeIconDefaultDuotone,
    "light": SmokeIconLightDuotone,
    "regular": SmokeIconRegularDuotone,
    "thin": SmokeIconThinDuotone,
  },
  "sharp": {
    "light": SmokeIconLightSharp,
    "regular": SmokeIconRegularSharp,
    "solid": SmokeIconSolidSharp,
    "thin": SmokeIconThinSharp,
  },
  "sharp-duotone": {
    "light": SmokeIconLightSharpDuotone,
    "regular": SmokeIconRegularSharpDuotone,
    "solid": SmokeIconSolidSharpDuotone,
    "thin": SmokeIconThinSharpDuotone,
  },
};

export const SmokeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
