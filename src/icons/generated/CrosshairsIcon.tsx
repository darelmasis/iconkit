import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CrosshairsIconLight as CrosshairsIconLightClassic, CrosshairsIconRegular as CrosshairsIconRegularClassic, CrosshairsIconSolid as CrosshairsIconSolidClassic, CrosshairsIconThin as CrosshairsIconThinClassic } from "../static/classic/c.js";
import { CrosshairsIconDefault as CrosshairsIconDefaultDuotone, CrosshairsIconLight as CrosshairsIconLightDuotone, CrosshairsIconRegular as CrosshairsIconRegularDuotone, CrosshairsIconThin as CrosshairsIconThinDuotone } from "../static/duotone/c.js";
import { CrosshairsIconLight as CrosshairsIconLightSharp, CrosshairsIconRegular as CrosshairsIconRegularSharp, CrosshairsIconSolid as CrosshairsIconSolidSharp, CrosshairsIconThin as CrosshairsIconThinSharp } from "../static/sharp/c.js";
import { CrosshairsIconLight as CrosshairsIconLightSharpDuotone, CrosshairsIconRegular as CrosshairsIconRegularSharpDuotone, CrosshairsIconSolid as CrosshairsIconSolidSharpDuotone, CrosshairsIconThin as CrosshairsIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CrosshairsIconLightClassic,
    "regular": CrosshairsIconRegularClassic,
    "solid": CrosshairsIconSolidClassic,
    "thin": CrosshairsIconThinClassic,
  },
  "duotone": {
    "default": CrosshairsIconDefaultDuotone,
    "light": CrosshairsIconLightDuotone,
    "regular": CrosshairsIconRegularDuotone,
    "thin": CrosshairsIconThinDuotone,
  },
  "sharp": {
    "light": CrosshairsIconLightSharp,
    "regular": CrosshairsIconRegularSharp,
    "solid": CrosshairsIconSolidSharp,
    "thin": CrosshairsIconThinSharp,
  },
  "sharp-duotone": {
    "light": CrosshairsIconLightSharpDuotone,
    "regular": CrosshairsIconRegularSharpDuotone,
    "solid": CrosshairsIconSolidSharpDuotone,
    "thin": CrosshairsIconThinSharpDuotone,
  },
};

export const CrosshairsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
