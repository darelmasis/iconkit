import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ShrimpIconLight as ShrimpIconLightClassic, ShrimpIconRegular as ShrimpIconRegularClassic, ShrimpIconSolid as ShrimpIconSolidClassic, ShrimpIconThin as ShrimpIconThinClassic } from "../static/classic/s.js";
import { ShrimpIconDefault as ShrimpIconDefaultDuotone, ShrimpIconLight as ShrimpIconLightDuotone, ShrimpIconRegular as ShrimpIconRegularDuotone, ShrimpIconThin as ShrimpIconThinDuotone } from "../static/duotone/s.js";
import { ShrimpIconLight as ShrimpIconLightSharp, ShrimpIconRegular as ShrimpIconRegularSharp, ShrimpIconSolid as ShrimpIconSolidSharp, ShrimpIconThin as ShrimpIconThinSharp } from "../static/sharp/s.js";
import { ShrimpIconLight as ShrimpIconLightSharpDuotone, ShrimpIconRegular as ShrimpIconRegularSharpDuotone, ShrimpIconSolid as ShrimpIconSolidSharpDuotone, ShrimpIconThin as ShrimpIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ShrimpIconLightClassic,
    "regular": ShrimpIconRegularClassic,
    "solid": ShrimpIconSolidClassic,
    "thin": ShrimpIconThinClassic,
  },
  "duotone": {
    "default": ShrimpIconDefaultDuotone,
    "light": ShrimpIconLightDuotone,
    "regular": ShrimpIconRegularDuotone,
    "thin": ShrimpIconThinDuotone,
  },
  "sharp": {
    "light": ShrimpIconLightSharp,
    "regular": ShrimpIconRegularSharp,
    "solid": ShrimpIconSolidSharp,
    "thin": ShrimpIconThinSharp,
  },
  "sharp-duotone": {
    "light": ShrimpIconLightSharpDuotone,
    "regular": ShrimpIconRegularSharpDuotone,
    "solid": ShrimpIconSolidSharpDuotone,
    "thin": ShrimpIconThinSharpDuotone,
  },
};

export const ShrimpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
