import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BarProgressEmptyIconLight as BarProgressEmptyIconLightClassic, BarProgressEmptyIconRegular as BarProgressEmptyIconRegularClassic, BarProgressEmptyIconSolid as BarProgressEmptyIconSolidClassic, BarProgressEmptyIconThin as BarProgressEmptyIconThinClassic } from "../static/classic/b.js";
import { BarProgressEmptyIconLight as BarProgressEmptyIconLightDuotone, BarProgressEmptyIconRegular as BarProgressEmptyIconRegularDuotone, BarProgressEmptyIconThin as BarProgressEmptyIconThinDuotone } from "../static/duotone/b.js";
import { BarProgressEmptyIconLight as BarProgressEmptyIconLightSharp, BarProgressEmptyIconRegular as BarProgressEmptyIconRegularSharp, BarProgressEmptyIconSolid as BarProgressEmptyIconSolidSharp, BarProgressEmptyIconThin as BarProgressEmptyIconThinSharp } from "../static/sharp/b.js";
import { BarProgressEmptyIconLight as BarProgressEmptyIconLightSharpDuotone, BarProgressEmptyIconRegular as BarProgressEmptyIconRegularSharpDuotone, BarProgressEmptyIconThin as BarProgressEmptyIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BarProgressEmptyIconLightClassic,
    "regular": BarProgressEmptyIconRegularClassic,
    "solid": BarProgressEmptyIconSolidClassic,
    "thin": BarProgressEmptyIconThinClassic,
  },
  "duotone": {
    "light": BarProgressEmptyIconLightDuotone,
    "regular": BarProgressEmptyIconRegularDuotone,
    "thin": BarProgressEmptyIconThinDuotone,
  },
  "sharp": {
    "light": BarProgressEmptyIconLightSharp,
    "regular": BarProgressEmptyIconRegularSharp,
    "solid": BarProgressEmptyIconSolidSharp,
    "thin": BarProgressEmptyIconThinSharp,
  },
  "sharp-duotone": {
    "light": BarProgressEmptyIconLightSharpDuotone,
    "regular": BarProgressEmptyIconRegularSharpDuotone,
    "thin": BarProgressEmptyIconThinSharpDuotone,
  },
};

export const BarProgressEmptyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
