import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SteakIconLight as SteakIconLightClassic, SteakIconRegular as SteakIconRegularClassic, SteakIconSolid as SteakIconSolidClassic, SteakIconThin as SteakIconThinClassic } from "../static/classic/s.js";
import { SteakIconDefault as SteakIconDefaultDuotone, SteakIconLight as SteakIconLightDuotone, SteakIconRegular as SteakIconRegularDuotone, SteakIconThin as SteakIconThinDuotone } from "../static/duotone/s.js";
import { SteakIconLight as SteakIconLightSharp, SteakIconRegular as SteakIconRegularSharp, SteakIconSolid as SteakIconSolidSharp, SteakIconThin as SteakIconThinSharp } from "../static/sharp/s.js";
import { SteakIconLight as SteakIconLightSharpDuotone, SteakIconRegular as SteakIconRegularSharpDuotone, SteakIconSolid as SteakIconSolidSharpDuotone, SteakIconThin as SteakIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SteakIconLightClassic,
    "regular": SteakIconRegularClassic,
    "solid": SteakIconSolidClassic,
    "thin": SteakIconThinClassic,
  },
  "duotone": {
    "default": SteakIconDefaultDuotone,
    "light": SteakIconLightDuotone,
    "regular": SteakIconRegularDuotone,
    "thin": SteakIconThinDuotone,
  },
  "sharp": {
    "light": SteakIconLightSharp,
    "regular": SteakIconRegularSharp,
    "solid": SteakIconSolidSharp,
    "thin": SteakIconThinSharp,
  },
  "sharp-duotone": {
    "light": SteakIconLightSharpDuotone,
    "regular": SteakIconRegularSharpDuotone,
    "solid": SteakIconSolidSharpDuotone,
    "thin": SteakIconThinSharpDuotone,
  },
};

export const SteakIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
