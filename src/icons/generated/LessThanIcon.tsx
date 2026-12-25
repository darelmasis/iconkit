import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LessThanIconLight as LessThanIconLightClassic, LessThanIconRegular as LessThanIconRegularClassic, LessThanIconSolid as LessThanIconSolidClassic, LessThanIconThin as LessThanIconThinClassic } from "../static/classic/l.js";
import { LessThanIconLight as LessThanIconLightDuotone, LessThanIconRegular as LessThanIconRegularDuotone, LessThanIconThin as LessThanIconThinDuotone } from "../static/duotone/l.js";
import { LessThanIconLight as LessThanIconLightSharp, LessThanIconRegular as LessThanIconRegularSharp, LessThanIconSolid as LessThanIconSolidSharp, LessThanIconThin as LessThanIconThinSharp } from "../static/sharp/l.js";
import { LessThanIconLight as LessThanIconLightSharpDuotone, LessThanIconRegular as LessThanIconRegularSharpDuotone, LessThanIconThin as LessThanIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LessThanIconLightClassic,
    "regular": LessThanIconRegularClassic,
    "solid": LessThanIconSolidClassic,
    "thin": LessThanIconThinClassic,
  },
  "duotone": {
    "light": LessThanIconLightDuotone,
    "regular": LessThanIconRegularDuotone,
    "thin": LessThanIconThinDuotone,
  },
  "sharp": {
    "light": LessThanIconLightSharp,
    "regular": LessThanIconRegularSharp,
    "solid": LessThanIconSolidSharp,
    "thin": LessThanIconThinSharp,
  },
  "sharp-duotone": {
    "light": LessThanIconLightSharpDuotone,
    "regular": LessThanIconRegularSharpDuotone,
    "thin": LessThanIconThinSharpDuotone,
  },
};

export const LessThanIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
