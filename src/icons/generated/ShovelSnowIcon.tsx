import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ShovelSnowIconLight as ShovelSnowIconLightClassic, ShovelSnowIconRegular as ShovelSnowIconRegularClassic, ShovelSnowIconSolid as ShovelSnowIconSolidClassic, ShovelSnowIconThin as ShovelSnowIconThinClassic } from "../static/classic/s.js";
import { ShovelSnowIconDefault as ShovelSnowIconDefaultDuotone, ShovelSnowIconLight as ShovelSnowIconLightDuotone, ShovelSnowIconRegular as ShovelSnowIconRegularDuotone, ShovelSnowIconThin as ShovelSnowIconThinDuotone } from "../static/duotone/s.js";
import { ShovelSnowIconLight as ShovelSnowIconLightSharp, ShovelSnowIconRegular as ShovelSnowIconRegularSharp, ShovelSnowIconSolid as ShovelSnowIconSolidSharp, ShovelSnowIconThin as ShovelSnowIconThinSharp } from "../static/sharp/s.js";
import { ShovelSnowIconLight as ShovelSnowIconLightSharpDuotone, ShovelSnowIconRegular as ShovelSnowIconRegularSharpDuotone, ShovelSnowIconSolid as ShovelSnowIconSolidSharpDuotone, ShovelSnowIconThin as ShovelSnowIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ShovelSnowIconLightClassic,
    "regular": ShovelSnowIconRegularClassic,
    "solid": ShovelSnowIconSolidClassic,
    "thin": ShovelSnowIconThinClassic,
  },
  "duotone": {
    "default": ShovelSnowIconDefaultDuotone,
    "light": ShovelSnowIconLightDuotone,
    "regular": ShovelSnowIconRegularDuotone,
    "thin": ShovelSnowIconThinDuotone,
  },
  "sharp": {
    "light": ShovelSnowIconLightSharp,
    "regular": ShovelSnowIconRegularSharp,
    "solid": ShovelSnowIconSolidSharp,
    "thin": ShovelSnowIconThinSharp,
  },
  "sharp-duotone": {
    "light": ShovelSnowIconLightSharpDuotone,
    "regular": ShovelSnowIconRegularSharpDuotone,
    "solid": ShovelSnowIconSolidSharpDuotone,
    "thin": ShovelSnowIconThinSharpDuotone,
  },
};

export const ShovelSnowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
