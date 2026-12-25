import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TentsIconLight as TentsIconLightClassic, TentsIconRegular as TentsIconRegularClassic, TentsIconSolid as TentsIconSolidClassic, TentsIconThin as TentsIconThinClassic } from "../static/classic/t.js";
import { TentsIconDefault as TentsIconDefaultDuotone, TentsIconLight as TentsIconLightDuotone, TentsIconRegular as TentsIconRegularDuotone, TentsIconThin as TentsIconThinDuotone } from "../static/duotone/t.js";
import { TentsIconLight as TentsIconLightSharp, TentsIconRegular as TentsIconRegularSharp, TentsIconSolid as TentsIconSolidSharp, TentsIconThin as TentsIconThinSharp } from "../static/sharp/t.js";
import { TentsIconLight as TentsIconLightSharpDuotone, TentsIconRegular as TentsIconRegularSharpDuotone, TentsIconSolid as TentsIconSolidSharpDuotone, TentsIconThin as TentsIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TentsIconLightClassic,
    "regular": TentsIconRegularClassic,
    "solid": TentsIconSolidClassic,
    "thin": TentsIconThinClassic,
  },
  "duotone": {
    "default": TentsIconDefaultDuotone,
    "light": TentsIconLightDuotone,
    "regular": TentsIconRegularDuotone,
    "thin": TentsIconThinDuotone,
  },
  "sharp": {
    "light": TentsIconLightSharp,
    "regular": TentsIconRegularSharp,
    "solid": TentsIconSolidSharp,
    "thin": TentsIconThinSharp,
  },
  "sharp-duotone": {
    "light": TentsIconLightSharpDuotone,
    "regular": TentsIconRegularSharpDuotone,
    "solid": TentsIconSolidSharpDuotone,
    "thin": TentsIconThinSharpDuotone,
  },
};

export const TentsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
