import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TildeIconLight as TildeIconLightClassic, TildeIconRegular as TildeIconRegularClassic, TildeIconSolid as TildeIconSolidClassic, TildeIconThin as TildeIconThinClassic } from "../static/classic/t.js";
import { TildeIconLight as TildeIconLightDuotone, TildeIconRegular as TildeIconRegularDuotone, TildeIconThin as TildeIconThinDuotone } from "../static/duotone/t.js";
import { TildeIconLight as TildeIconLightSharp, TildeIconRegular as TildeIconRegularSharp, TildeIconSolid as TildeIconSolidSharp, TildeIconThin as TildeIconThinSharp } from "../static/sharp/t.js";
import { TildeIconLight as TildeIconLightSharpDuotone, TildeIconRegular as TildeIconRegularSharpDuotone, TildeIconThin as TildeIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TildeIconLightClassic,
    "regular": TildeIconRegularClassic,
    "solid": TildeIconSolidClassic,
    "thin": TildeIconThinClassic,
  },
  "duotone": {
    "light": TildeIconLightDuotone,
    "regular": TildeIconRegularDuotone,
    "thin": TildeIconThinDuotone,
  },
  "sharp": {
    "light": TildeIconLightSharp,
    "regular": TildeIconRegularSharp,
    "solid": TildeIconSolidSharp,
    "thin": TildeIconThinSharp,
  },
  "sharp-duotone": {
    "light": TildeIconLightSharpDuotone,
    "regular": TildeIconRegularSharpDuotone,
    "thin": TildeIconThinSharpDuotone,
  },
};

export const TildeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
