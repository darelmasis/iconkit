import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DiceTwoIconLight as DiceTwoIconLightClassic, DiceTwoIconRegular as DiceTwoIconRegularClassic, DiceTwoIconSolid as DiceTwoIconSolidClassic, DiceTwoIconThin as DiceTwoIconThinClassic } from "../static/classic/d.js";
import { DiceTwoIconDefault as DiceTwoIconDefaultDuotone, DiceTwoIconLight as DiceTwoIconLightDuotone, DiceTwoIconRegular as DiceTwoIconRegularDuotone, DiceTwoIconThin as DiceTwoIconThinDuotone } from "../static/duotone/d.js";
import { DiceTwoIconLight as DiceTwoIconLightSharp, DiceTwoIconRegular as DiceTwoIconRegularSharp, DiceTwoIconSolid as DiceTwoIconSolidSharp, DiceTwoIconThin as DiceTwoIconThinSharp } from "../static/sharp/d.js";
import { DiceTwoIconLight as DiceTwoIconLightSharpDuotone, DiceTwoIconRegular as DiceTwoIconRegularSharpDuotone, DiceTwoIconSolid as DiceTwoIconSolidSharpDuotone, DiceTwoIconThin as DiceTwoIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DiceTwoIconLightClassic,
    "regular": DiceTwoIconRegularClassic,
    "solid": DiceTwoIconSolidClassic,
    "thin": DiceTwoIconThinClassic,
  },
  "duotone": {
    "default": DiceTwoIconDefaultDuotone,
    "light": DiceTwoIconLightDuotone,
    "regular": DiceTwoIconRegularDuotone,
    "thin": DiceTwoIconThinDuotone,
  },
  "sharp": {
    "light": DiceTwoIconLightSharp,
    "regular": DiceTwoIconRegularSharp,
    "solid": DiceTwoIconSolidSharp,
    "thin": DiceTwoIconThinSharp,
  },
  "sharp-duotone": {
    "light": DiceTwoIconLightSharpDuotone,
    "regular": DiceTwoIconRegularSharpDuotone,
    "solid": DiceTwoIconSolidSharpDuotone,
    "thin": DiceTwoIconThinSharpDuotone,
  },
};

export const DiceTwoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
