import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareDashedCirclePlusIconLight as SquareDashedCirclePlusIconLightClassic, SquareDashedCirclePlusIconRegular as SquareDashedCirclePlusIconRegularClassic, SquareDashedCirclePlusIconSolid as SquareDashedCirclePlusIconSolidClassic, SquareDashedCirclePlusIconThin as SquareDashedCirclePlusIconThinClassic } from "../static/classic/s.js";
import { SquareDashedCirclePlusIconDefault as SquareDashedCirclePlusIconDefaultDuotone, SquareDashedCirclePlusIconLight as SquareDashedCirclePlusIconLightDuotone, SquareDashedCirclePlusIconRegular as SquareDashedCirclePlusIconRegularDuotone, SquareDashedCirclePlusIconThin as SquareDashedCirclePlusIconThinDuotone } from "../static/duotone/s.js";
import { SquareDashedCirclePlusIconLight as SquareDashedCirclePlusIconLightSharp, SquareDashedCirclePlusIconRegular as SquareDashedCirclePlusIconRegularSharp, SquareDashedCirclePlusIconSolid as SquareDashedCirclePlusIconSolidSharp, SquareDashedCirclePlusIconThin as SquareDashedCirclePlusIconThinSharp } from "../static/sharp/s.js";
import { SquareDashedCirclePlusIconLight as SquareDashedCirclePlusIconLightSharpDuotone, SquareDashedCirclePlusIconRegular as SquareDashedCirclePlusIconRegularSharpDuotone, SquareDashedCirclePlusIconSolid as SquareDashedCirclePlusIconSolidSharpDuotone, SquareDashedCirclePlusIconThin as SquareDashedCirclePlusIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareDashedCirclePlusIconLightClassic,
    "regular": SquareDashedCirclePlusIconRegularClassic,
    "solid": SquareDashedCirclePlusIconSolidClassic,
    "thin": SquareDashedCirclePlusIconThinClassic,
  },
  "duotone": {
    "default": SquareDashedCirclePlusIconDefaultDuotone,
    "light": SquareDashedCirclePlusIconLightDuotone,
    "regular": SquareDashedCirclePlusIconRegularDuotone,
    "thin": SquareDashedCirclePlusIconThinDuotone,
  },
  "sharp": {
    "light": SquareDashedCirclePlusIconLightSharp,
    "regular": SquareDashedCirclePlusIconRegularSharp,
    "solid": SquareDashedCirclePlusIconSolidSharp,
    "thin": SquareDashedCirclePlusIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareDashedCirclePlusIconLightSharpDuotone,
    "regular": SquareDashedCirclePlusIconRegularSharpDuotone,
    "solid": SquareDashedCirclePlusIconSolidSharpDuotone,
    "thin": SquareDashedCirclePlusIconThinSharpDuotone,
  },
};

export const SquareDashedCirclePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
