import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RadioAltIconLight as RadioAltIconLightClassic, RadioAltIconRegular as RadioAltIconRegularClassic, RadioAltIconSolid as RadioAltIconSolidClassic, RadioAltIconThin as RadioAltIconThinClassic } from "../static/classic/r.js";
import { RadioAltIconDefault as RadioAltIconDefaultDuotone, RadioAltIconLight as RadioAltIconLightDuotone, RadioAltIconRegular as RadioAltIconRegularDuotone, RadioAltIconThin as RadioAltIconThinDuotone } from "../static/duotone/r.js";
import { RadioAltIconLight as RadioAltIconLightSharp, RadioAltIconRegular as RadioAltIconRegularSharp, RadioAltIconSolid as RadioAltIconSolidSharp, RadioAltIconThin as RadioAltIconThinSharp } from "../static/sharp/r.js";
import { RadioAltIconLight as RadioAltIconLightSharpDuotone, RadioAltIconRegular as RadioAltIconRegularSharpDuotone, RadioAltIconSolid as RadioAltIconSolidSharpDuotone, RadioAltIconThin as RadioAltIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RadioAltIconLightClassic,
    "regular": RadioAltIconRegularClassic,
    "solid": RadioAltIconSolidClassic,
    "thin": RadioAltIconThinClassic,
  },
  "duotone": {
    "default": RadioAltIconDefaultDuotone,
    "light": RadioAltIconLightDuotone,
    "regular": RadioAltIconRegularDuotone,
    "thin": RadioAltIconThinDuotone,
  },
  "sharp": {
    "light": RadioAltIconLightSharp,
    "regular": RadioAltIconRegularSharp,
    "solid": RadioAltIconSolidSharp,
    "thin": RadioAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": RadioAltIconLightSharpDuotone,
    "regular": RadioAltIconRegularSharpDuotone,
    "solid": RadioAltIconSolidSharpDuotone,
    "thin": RadioAltIconThinSharpDuotone,
  },
};

export const RadioAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
