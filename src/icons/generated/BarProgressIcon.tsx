import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BarProgressIconLight as BarProgressIconLightClassic, BarProgressIconRegular as BarProgressIconRegularClassic, BarProgressIconSolid as BarProgressIconSolidClassic, BarProgressIconThin as BarProgressIconThinClassic } from "../static/classic/b.js";
import { BarProgressIconDefault as BarProgressIconDefaultDuotone, BarProgressIconLight as BarProgressIconLightDuotone, BarProgressIconRegular as BarProgressIconRegularDuotone, BarProgressIconThin as BarProgressIconThinDuotone } from "../static/duotone/b.js";
import { BarProgressIconLight as BarProgressIconLightSharp, BarProgressIconRegular as BarProgressIconRegularSharp, BarProgressIconSolid as BarProgressIconSolidSharp, BarProgressIconThin as BarProgressIconThinSharp } from "../static/sharp/b.js";
import { BarProgressIconLight as BarProgressIconLightSharpDuotone, BarProgressIconRegular as BarProgressIconRegularSharpDuotone, BarProgressIconSolid as BarProgressIconSolidSharpDuotone, BarProgressIconThin as BarProgressIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BarProgressIconLightClassic,
    "regular": BarProgressIconRegularClassic,
    "solid": BarProgressIconSolidClassic,
    "thin": BarProgressIconThinClassic,
  },
  "duotone": {
    "default": BarProgressIconDefaultDuotone,
    "light": BarProgressIconLightDuotone,
    "regular": BarProgressIconRegularDuotone,
    "thin": BarProgressIconThinDuotone,
  },
  "sharp": {
    "light": BarProgressIconLightSharp,
    "regular": BarProgressIconRegularSharp,
    "solid": BarProgressIconSolidSharp,
    "thin": BarProgressIconThinSharp,
  },
  "sharp-duotone": {
    "light": BarProgressIconLightSharpDuotone,
    "regular": BarProgressIconRegularSharpDuotone,
    "solid": BarProgressIconSolidSharpDuotone,
    "thin": BarProgressIconThinSharpDuotone,
  },
};

export const BarProgressIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
