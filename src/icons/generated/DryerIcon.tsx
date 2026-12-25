import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DryerIconLight as DryerIconLightClassic, DryerIconRegular as DryerIconRegularClassic, DryerIconSolid as DryerIconSolidClassic, DryerIconThin as DryerIconThinClassic } from "../static/classic/d.js";
import { DryerIconDefault as DryerIconDefaultDuotone, DryerIconLight as DryerIconLightDuotone, DryerIconRegular as DryerIconRegularDuotone, DryerIconThin as DryerIconThinDuotone } from "../static/duotone/d.js";
import { DryerIconLight as DryerIconLightSharp, DryerIconRegular as DryerIconRegularSharp, DryerIconSolid as DryerIconSolidSharp, DryerIconThin as DryerIconThinSharp } from "../static/sharp/d.js";
import { DryerIconLight as DryerIconLightSharpDuotone, DryerIconRegular as DryerIconRegularSharpDuotone, DryerIconSolid as DryerIconSolidSharpDuotone, DryerIconThin as DryerIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DryerIconLightClassic,
    "regular": DryerIconRegularClassic,
    "solid": DryerIconSolidClassic,
    "thin": DryerIconThinClassic,
  },
  "duotone": {
    "default": DryerIconDefaultDuotone,
    "light": DryerIconLightDuotone,
    "regular": DryerIconRegularDuotone,
    "thin": DryerIconThinDuotone,
  },
  "sharp": {
    "light": DryerIconLightSharp,
    "regular": DryerIconRegularSharp,
    "solid": DryerIconSolidSharp,
    "thin": DryerIconThinSharp,
  },
  "sharp-duotone": {
    "light": DryerIconLightSharpDuotone,
    "regular": DryerIconRegularSharpDuotone,
    "solid": DryerIconSolidSharpDuotone,
    "thin": DryerIconThinSharpDuotone,
  },
};

export const DryerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
