import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SpiderWebIconLight as SpiderWebIconLightClassic, SpiderWebIconRegular as SpiderWebIconRegularClassic, SpiderWebIconSolid as SpiderWebIconSolidClassic, SpiderWebIconThin as SpiderWebIconThinClassic } from "../static/classic/s.js";
import { SpiderWebIconDefault as SpiderWebIconDefaultDuotone, SpiderWebIconLight as SpiderWebIconLightDuotone, SpiderWebIconRegular as SpiderWebIconRegularDuotone, SpiderWebIconThin as SpiderWebIconThinDuotone } from "../static/duotone/s.js";
import { SpiderWebIconLight as SpiderWebIconLightSharp, SpiderWebIconRegular as SpiderWebIconRegularSharp, SpiderWebIconSolid as SpiderWebIconSolidSharp, SpiderWebIconThin as SpiderWebIconThinSharp } from "../static/sharp/s.js";
import { SpiderWebIconLight as SpiderWebIconLightSharpDuotone, SpiderWebIconRegular as SpiderWebIconRegularSharpDuotone, SpiderWebIconSolid as SpiderWebIconSolidSharpDuotone, SpiderWebIconThin as SpiderWebIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SpiderWebIconLightClassic,
    "regular": SpiderWebIconRegularClassic,
    "solid": SpiderWebIconSolidClassic,
    "thin": SpiderWebIconThinClassic,
  },
  "duotone": {
    "default": SpiderWebIconDefaultDuotone,
    "light": SpiderWebIconLightDuotone,
    "regular": SpiderWebIconRegularDuotone,
    "thin": SpiderWebIconThinDuotone,
  },
  "sharp": {
    "light": SpiderWebIconLightSharp,
    "regular": SpiderWebIconRegularSharp,
    "solid": SpiderWebIconSolidSharp,
    "thin": SpiderWebIconThinSharp,
  },
  "sharp-duotone": {
    "light": SpiderWebIconLightSharpDuotone,
    "regular": SpiderWebIconRegularSharpDuotone,
    "solid": SpiderWebIconSolidSharpDuotone,
    "thin": SpiderWebIconThinSharpDuotone,
  },
};

export const SpiderWebIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
