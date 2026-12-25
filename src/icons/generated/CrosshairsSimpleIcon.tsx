import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CrosshairsSimpleIconLight as CrosshairsSimpleIconLightClassic, CrosshairsSimpleIconRegular as CrosshairsSimpleIconRegularClassic, CrosshairsSimpleIconSolid as CrosshairsSimpleIconSolidClassic, CrosshairsSimpleIconThin as CrosshairsSimpleIconThinClassic } from "../static/classic/c.js";
import { CrosshairsSimpleIconDefault as CrosshairsSimpleIconDefaultDuotone, CrosshairsSimpleIconLight as CrosshairsSimpleIconLightDuotone, CrosshairsSimpleIconRegular as CrosshairsSimpleIconRegularDuotone, CrosshairsSimpleIconThin as CrosshairsSimpleIconThinDuotone } from "../static/duotone/c.js";
import { CrosshairsSimpleIconLight as CrosshairsSimpleIconLightSharp, CrosshairsSimpleIconRegular as CrosshairsSimpleIconRegularSharp, CrosshairsSimpleIconSolid as CrosshairsSimpleIconSolidSharp, CrosshairsSimpleIconThin as CrosshairsSimpleIconThinSharp } from "../static/sharp/c.js";
import { CrosshairsSimpleIconLight as CrosshairsSimpleIconLightSharpDuotone, CrosshairsSimpleIconRegular as CrosshairsSimpleIconRegularSharpDuotone, CrosshairsSimpleIconSolid as CrosshairsSimpleIconSolidSharpDuotone, CrosshairsSimpleIconThin as CrosshairsSimpleIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CrosshairsSimpleIconLightClassic,
    "regular": CrosshairsSimpleIconRegularClassic,
    "solid": CrosshairsSimpleIconSolidClassic,
    "thin": CrosshairsSimpleIconThinClassic,
  },
  "duotone": {
    "default": CrosshairsSimpleIconDefaultDuotone,
    "light": CrosshairsSimpleIconLightDuotone,
    "regular": CrosshairsSimpleIconRegularDuotone,
    "thin": CrosshairsSimpleIconThinDuotone,
  },
  "sharp": {
    "light": CrosshairsSimpleIconLightSharp,
    "regular": CrosshairsSimpleIconRegularSharp,
    "solid": CrosshairsSimpleIconSolidSharp,
    "thin": CrosshairsSimpleIconThinSharp,
  },
  "sharp-duotone": {
    "light": CrosshairsSimpleIconLightSharpDuotone,
    "regular": CrosshairsSimpleIconRegularSharpDuotone,
    "solid": CrosshairsSimpleIconSolidSharpDuotone,
    "thin": CrosshairsSimpleIconThinSharpDuotone,
  },
};

export const CrosshairsSimpleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
