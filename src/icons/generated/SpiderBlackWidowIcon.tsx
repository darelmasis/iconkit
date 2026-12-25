import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SpiderBlackWidowIconLight as SpiderBlackWidowIconLightClassic, SpiderBlackWidowIconRegular as SpiderBlackWidowIconRegularClassic, SpiderBlackWidowIconSolid as SpiderBlackWidowIconSolidClassic, SpiderBlackWidowIconThin as SpiderBlackWidowIconThinClassic } from "../static/classic/s.js";
import { SpiderBlackWidowIconDefault as SpiderBlackWidowIconDefaultDuotone, SpiderBlackWidowIconLight as SpiderBlackWidowIconLightDuotone, SpiderBlackWidowIconRegular as SpiderBlackWidowIconRegularDuotone, SpiderBlackWidowIconThin as SpiderBlackWidowIconThinDuotone } from "../static/duotone/s.js";
import { SpiderBlackWidowIconLight as SpiderBlackWidowIconLightSharp, SpiderBlackWidowIconRegular as SpiderBlackWidowIconRegularSharp, SpiderBlackWidowIconSolid as SpiderBlackWidowIconSolidSharp, SpiderBlackWidowIconThin as SpiderBlackWidowIconThinSharp } from "../static/sharp/s.js";
import { SpiderBlackWidowIconLight as SpiderBlackWidowIconLightSharpDuotone, SpiderBlackWidowIconRegular as SpiderBlackWidowIconRegularSharpDuotone, SpiderBlackWidowIconSolid as SpiderBlackWidowIconSolidSharpDuotone, SpiderBlackWidowIconThin as SpiderBlackWidowIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SpiderBlackWidowIconLightClassic,
    "regular": SpiderBlackWidowIconRegularClassic,
    "solid": SpiderBlackWidowIconSolidClassic,
    "thin": SpiderBlackWidowIconThinClassic,
  },
  "duotone": {
    "default": SpiderBlackWidowIconDefaultDuotone,
    "light": SpiderBlackWidowIconLightDuotone,
    "regular": SpiderBlackWidowIconRegularDuotone,
    "thin": SpiderBlackWidowIconThinDuotone,
  },
  "sharp": {
    "light": SpiderBlackWidowIconLightSharp,
    "regular": SpiderBlackWidowIconRegularSharp,
    "solid": SpiderBlackWidowIconSolidSharp,
    "thin": SpiderBlackWidowIconThinSharp,
  },
  "sharp-duotone": {
    "light": SpiderBlackWidowIconLightSharpDuotone,
    "regular": SpiderBlackWidowIconRegularSharpDuotone,
    "solid": SpiderBlackWidowIconSolidSharpDuotone,
    "thin": SpiderBlackWidowIconThinSharpDuotone,
  },
};

export const SpiderBlackWidowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
