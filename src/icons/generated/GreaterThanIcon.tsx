import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GreaterThanIconLight as GreaterThanIconLightClassic, GreaterThanIconRegular as GreaterThanIconRegularClassic, GreaterThanIconSolid as GreaterThanIconSolidClassic, GreaterThanIconThin as GreaterThanIconThinClassic } from "../static/classic/g.js";
import { GreaterThanIconLight as GreaterThanIconLightDuotone, GreaterThanIconRegular as GreaterThanIconRegularDuotone, GreaterThanIconThin as GreaterThanIconThinDuotone } from "../static/duotone/g.js";
import { GreaterThanIconLight as GreaterThanIconLightSharp, GreaterThanIconRegular as GreaterThanIconRegularSharp, GreaterThanIconSolid as GreaterThanIconSolidSharp, GreaterThanIconThin as GreaterThanIconThinSharp } from "../static/sharp/g.js";
import { GreaterThanIconLight as GreaterThanIconLightSharpDuotone, GreaterThanIconRegular as GreaterThanIconRegularSharpDuotone, GreaterThanIconThin as GreaterThanIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GreaterThanIconLightClassic,
    "regular": GreaterThanIconRegularClassic,
    "solid": GreaterThanIconSolidClassic,
    "thin": GreaterThanIconThinClassic,
  },
  "duotone": {
    "light": GreaterThanIconLightDuotone,
    "regular": GreaterThanIconRegularDuotone,
    "thin": GreaterThanIconThinDuotone,
  },
  "sharp": {
    "light": GreaterThanIconLightSharp,
    "regular": GreaterThanIconRegularSharp,
    "solid": GreaterThanIconSolidSharp,
    "thin": GreaterThanIconThinSharp,
  },
  "sharp-duotone": {
    "light": GreaterThanIconLightSharpDuotone,
    "regular": GreaterThanIconRegularSharpDuotone,
    "thin": GreaterThanIconThinSharpDuotone,
  },
};

export const GreaterThanIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
