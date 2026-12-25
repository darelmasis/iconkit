import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ShovelIconLight as ShovelIconLightClassic, ShovelIconRegular as ShovelIconRegularClassic, ShovelIconSolid as ShovelIconSolidClassic, ShovelIconThin as ShovelIconThinClassic } from "../static/classic/s.js";
import { ShovelIconDefault as ShovelIconDefaultDuotone, ShovelIconLight as ShovelIconLightDuotone, ShovelIconRegular as ShovelIconRegularDuotone, ShovelIconThin as ShovelIconThinDuotone } from "../static/duotone/s.js";
import { ShovelIconLight as ShovelIconLightSharp, ShovelIconRegular as ShovelIconRegularSharp, ShovelIconSolid as ShovelIconSolidSharp, ShovelIconThin as ShovelIconThinSharp } from "../static/sharp/s.js";
import { ShovelIconLight as ShovelIconLightSharpDuotone, ShovelIconRegular as ShovelIconRegularSharpDuotone, ShovelIconSolid as ShovelIconSolidSharpDuotone, ShovelIconThin as ShovelIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ShovelIconLightClassic,
    "regular": ShovelIconRegularClassic,
    "solid": ShovelIconSolidClassic,
    "thin": ShovelIconThinClassic,
  },
  "duotone": {
    "default": ShovelIconDefaultDuotone,
    "light": ShovelIconLightDuotone,
    "regular": ShovelIconRegularDuotone,
    "thin": ShovelIconThinDuotone,
  },
  "sharp": {
    "light": ShovelIconLightSharp,
    "regular": ShovelIconRegularSharp,
    "solid": ShovelIconSolidSharp,
    "thin": ShovelIconThinSharp,
  },
  "sharp-duotone": {
    "light": ShovelIconLightSharpDuotone,
    "regular": ShovelIconRegularSharpDuotone,
    "solid": ShovelIconSolidSharpDuotone,
    "thin": ShovelIconThinSharpDuotone,
  },
};

export const ShovelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
