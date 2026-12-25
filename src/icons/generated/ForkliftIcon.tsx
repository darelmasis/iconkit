import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ForkliftIconLight as ForkliftIconLightClassic, ForkliftIconRegular as ForkliftIconRegularClassic, ForkliftIconSolid as ForkliftIconSolidClassic, ForkliftIconThin as ForkliftIconThinClassic } from "../static/classic/f.js";
import { ForkliftIconDefault as ForkliftIconDefaultDuotone, ForkliftIconLight as ForkliftIconLightDuotone, ForkliftIconRegular as ForkliftIconRegularDuotone, ForkliftIconThin as ForkliftIconThinDuotone } from "../static/duotone/f.js";
import { ForkliftIconLight as ForkliftIconLightSharp, ForkliftIconRegular as ForkliftIconRegularSharp, ForkliftIconSolid as ForkliftIconSolidSharp, ForkliftIconThin as ForkliftIconThinSharp } from "../static/sharp/f.js";
import { ForkliftIconLight as ForkliftIconLightSharpDuotone, ForkliftIconRegular as ForkliftIconRegularSharpDuotone, ForkliftIconSolid as ForkliftIconSolidSharpDuotone, ForkliftIconThin as ForkliftIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ForkliftIconLightClassic,
    "regular": ForkliftIconRegularClassic,
    "solid": ForkliftIconSolidClassic,
    "thin": ForkliftIconThinClassic,
  },
  "duotone": {
    "default": ForkliftIconDefaultDuotone,
    "light": ForkliftIconLightDuotone,
    "regular": ForkliftIconRegularDuotone,
    "thin": ForkliftIconThinDuotone,
  },
  "sharp": {
    "light": ForkliftIconLightSharp,
    "regular": ForkliftIconRegularSharp,
    "solid": ForkliftIconSolidSharp,
    "thin": ForkliftIconThinSharp,
  },
  "sharp-duotone": {
    "light": ForkliftIconLightSharpDuotone,
    "regular": ForkliftIconRegularSharpDuotone,
    "solid": ForkliftIconSolidSharpDuotone,
    "thin": ForkliftIconThinSharpDuotone,
  },
};

export const ForkliftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
