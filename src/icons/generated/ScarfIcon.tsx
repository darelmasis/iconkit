import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ScarfIconLight as ScarfIconLightClassic, ScarfIconRegular as ScarfIconRegularClassic, ScarfIconSolid as ScarfIconSolidClassic, ScarfIconThin as ScarfIconThinClassic } from "../static/classic/s.js";
import { ScarfIconDefault as ScarfIconDefaultDuotone, ScarfIconLight as ScarfIconLightDuotone, ScarfIconRegular as ScarfIconRegularDuotone, ScarfIconThin as ScarfIconThinDuotone } from "../static/duotone/s.js";
import { ScarfIconLight as ScarfIconLightSharp, ScarfIconRegular as ScarfIconRegularSharp, ScarfIconSolid as ScarfIconSolidSharp, ScarfIconThin as ScarfIconThinSharp } from "../static/sharp/s.js";
import { ScarfIconLight as ScarfIconLightSharpDuotone, ScarfIconRegular as ScarfIconRegularSharpDuotone, ScarfIconSolid as ScarfIconSolidSharpDuotone, ScarfIconThin as ScarfIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ScarfIconLightClassic,
    "regular": ScarfIconRegularClassic,
    "solid": ScarfIconSolidClassic,
    "thin": ScarfIconThinClassic,
  },
  "duotone": {
    "default": ScarfIconDefaultDuotone,
    "light": ScarfIconLightDuotone,
    "regular": ScarfIconRegularDuotone,
    "thin": ScarfIconThinDuotone,
  },
  "sharp": {
    "light": ScarfIconLightSharp,
    "regular": ScarfIconRegularSharp,
    "solid": ScarfIconSolidSharp,
    "thin": ScarfIconThinSharp,
  },
  "sharp-duotone": {
    "light": ScarfIconLightSharpDuotone,
    "regular": ScarfIconRegularSharpDuotone,
    "solid": ScarfIconSolidSharpDuotone,
    "thin": ScarfIconThinSharpDuotone,
  },
};

export const ScarfIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
