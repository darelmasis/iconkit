import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BarProgressFullIconLight as BarProgressFullIconLightClassic, BarProgressFullIconRegular as BarProgressFullIconRegularClassic, BarProgressFullIconSolid as BarProgressFullIconSolidClassic, BarProgressFullIconThin as BarProgressFullIconThinClassic } from "../static/classic/b.js";
import { BarProgressFullIconDefault as BarProgressFullIconDefaultDuotone, BarProgressFullIconLight as BarProgressFullIconLightDuotone, BarProgressFullIconRegular as BarProgressFullIconRegularDuotone, BarProgressFullIconThin as BarProgressFullIconThinDuotone } from "../static/duotone/b.js";
import { BarProgressFullIconLight as BarProgressFullIconLightSharp, BarProgressFullIconRegular as BarProgressFullIconRegularSharp, BarProgressFullIconSolid as BarProgressFullIconSolidSharp, BarProgressFullIconThin as BarProgressFullIconThinSharp } from "../static/sharp/b.js";
import { BarProgressFullIconLight as BarProgressFullIconLightSharpDuotone, BarProgressFullIconRegular as BarProgressFullIconRegularSharpDuotone, BarProgressFullIconSolid as BarProgressFullIconSolidSharpDuotone, BarProgressFullIconThin as BarProgressFullIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BarProgressFullIconLightClassic,
    "regular": BarProgressFullIconRegularClassic,
    "solid": BarProgressFullIconSolidClassic,
    "thin": BarProgressFullIconThinClassic,
  },
  "duotone": {
    "default": BarProgressFullIconDefaultDuotone,
    "light": BarProgressFullIconLightDuotone,
    "regular": BarProgressFullIconRegularDuotone,
    "thin": BarProgressFullIconThinDuotone,
  },
  "sharp": {
    "light": BarProgressFullIconLightSharp,
    "regular": BarProgressFullIconRegularSharp,
    "solid": BarProgressFullIconSolidSharp,
    "thin": BarProgressFullIconThinSharp,
  },
  "sharp-duotone": {
    "light": BarProgressFullIconLightSharpDuotone,
    "regular": BarProgressFullIconRegularSharpDuotone,
    "solid": BarProgressFullIconSolidSharpDuotone,
    "thin": BarProgressFullIconThinSharpDuotone,
  },
};

export const BarProgressFullIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
