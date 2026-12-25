import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ValueAbsoluteIconLight as ValueAbsoluteIconLightClassic, ValueAbsoluteIconRegular as ValueAbsoluteIconRegularClassic, ValueAbsoluteIconSolid as ValueAbsoluteIconSolidClassic, ValueAbsoluteIconThin as ValueAbsoluteIconThinClassic } from "../static/classic/v.js";
import { ValueAbsoluteIconDefault as ValueAbsoluteIconDefaultDuotone, ValueAbsoluteIconLight as ValueAbsoluteIconLightDuotone, ValueAbsoluteIconRegular as ValueAbsoluteIconRegularDuotone, ValueAbsoluteIconThin as ValueAbsoluteIconThinDuotone } from "../static/duotone/v.js";
import { ValueAbsoluteIconLight as ValueAbsoluteIconLightSharp, ValueAbsoluteIconRegular as ValueAbsoluteIconRegularSharp, ValueAbsoluteIconSolid as ValueAbsoluteIconSolidSharp, ValueAbsoluteIconThin as ValueAbsoluteIconThinSharp } from "../static/sharp/v.js";
import { ValueAbsoluteIconLight as ValueAbsoluteIconLightSharpDuotone, ValueAbsoluteIconRegular as ValueAbsoluteIconRegularSharpDuotone, ValueAbsoluteIconSolid as ValueAbsoluteIconSolidSharpDuotone, ValueAbsoluteIconThin as ValueAbsoluteIconThinSharpDuotone } from "../static/sharp-duotone/v.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ValueAbsoluteIconLightClassic,
    "regular": ValueAbsoluteIconRegularClassic,
    "solid": ValueAbsoluteIconSolidClassic,
    "thin": ValueAbsoluteIconThinClassic,
  },
  "duotone": {
    "default": ValueAbsoluteIconDefaultDuotone,
    "light": ValueAbsoluteIconLightDuotone,
    "regular": ValueAbsoluteIconRegularDuotone,
    "thin": ValueAbsoluteIconThinDuotone,
  },
  "sharp": {
    "light": ValueAbsoluteIconLightSharp,
    "regular": ValueAbsoluteIconRegularSharp,
    "solid": ValueAbsoluteIconSolidSharp,
    "thin": ValueAbsoluteIconThinSharp,
  },
  "sharp-duotone": {
    "light": ValueAbsoluteIconLightSharpDuotone,
    "regular": ValueAbsoluteIconRegularSharpDuotone,
    "solid": ValueAbsoluteIconSolidSharpDuotone,
    "thin": ValueAbsoluteIconThinSharpDuotone,
  },
};

export const ValueAbsoluteIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
