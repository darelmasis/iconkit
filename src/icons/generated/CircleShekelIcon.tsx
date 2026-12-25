import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleShekelIconLight as CircleShekelIconLightClassic, CircleShekelIconRegular as CircleShekelIconRegularClassic, CircleShekelIconSolid as CircleShekelIconSolidClassic, CircleShekelIconThin as CircleShekelIconThinClassic } from "../static/classic/c.js";
import { CircleShekelIconDefault as CircleShekelIconDefaultDuotone, CircleShekelIconLight as CircleShekelIconLightDuotone, CircleShekelIconRegular as CircleShekelIconRegularDuotone, CircleShekelIconThin as CircleShekelIconThinDuotone } from "../static/duotone/c.js";
import { CircleShekelIconLight as CircleShekelIconLightSharp, CircleShekelIconRegular as CircleShekelIconRegularSharp, CircleShekelIconSolid as CircleShekelIconSolidSharp, CircleShekelIconThin as CircleShekelIconThinSharp } from "../static/sharp/c.js";
import { CircleShekelIconLight as CircleShekelIconLightSharpDuotone, CircleShekelIconRegular as CircleShekelIconRegularSharpDuotone, CircleShekelIconSolid as CircleShekelIconSolidSharpDuotone, CircleShekelIconThin as CircleShekelIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleShekelIconLightClassic,
    "regular": CircleShekelIconRegularClassic,
    "solid": CircleShekelIconSolidClassic,
    "thin": CircleShekelIconThinClassic,
  },
  "duotone": {
    "default": CircleShekelIconDefaultDuotone,
    "light": CircleShekelIconLightDuotone,
    "regular": CircleShekelIconRegularDuotone,
    "thin": CircleShekelIconThinDuotone,
  },
  "sharp": {
    "light": CircleShekelIconLightSharp,
    "regular": CircleShekelIconRegularSharp,
    "solid": CircleShekelIconSolidSharp,
    "thin": CircleShekelIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleShekelIconLightSharpDuotone,
    "regular": CircleShekelIconRegularSharpDuotone,
    "solid": CircleShekelIconSolidSharpDuotone,
    "thin": CircleShekelIconThinSharpDuotone,
  },
};

export const CircleShekelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
