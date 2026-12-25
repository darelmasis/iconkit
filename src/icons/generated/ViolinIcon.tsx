import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ViolinIconLight as ViolinIconLightClassic, ViolinIconRegular as ViolinIconRegularClassic, ViolinIconSolid as ViolinIconSolidClassic, ViolinIconThin as ViolinIconThinClassic } from "../static/classic/v.js";
import { ViolinIconDefault as ViolinIconDefaultDuotone, ViolinIconLight as ViolinIconLightDuotone, ViolinIconRegular as ViolinIconRegularDuotone, ViolinIconThin as ViolinIconThinDuotone } from "../static/duotone/v.js";
import { ViolinIconLight as ViolinIconLightSharp, ViolinIconRegular as ViolinIconRegularSharp, ViolinIconSolid as ViolinIconSolidSharp, ViolinIconThin as ViolinIconThinSharp } from "../static/sharp/v.js";
import { ViolinIconLight as ViolinIconLightSharpDuotone, ViolinIconRegular as ViolinIconRegularSharpDuotone, ViolinIconSolid as ViolinIconSolidSharpDuotone, ViolinIconThin as ViolinIconThinSharpDuotone } from "../static/sharp-duotone/v.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ViolinIconLightClassic,
    "regular": ViolinIconRegularClassic,
    "solid": ViolinIconSolidClassic,
    "thin": ViolinIconThinClassic,
  },
  "duotone": {
    "default": ViolinIconDefaultDuotone,
    "light": ViolinIconLightDuotone,
    "regular": ViolinIconRegularDuotone,
    "thin": ViolinIconThinDuotone,
  },
  "sharp": {
    "light": ViolinIconLightSharp,
    "regular": ViolinIconRegularSharp,
    "solid": ViolinIconSolidSharp,
    "thin": ViolinIconThinSharp,
  },
  "sharp-duotone": {
    "light": ViolinIconLightSharpDuotone,
    "regular": ViolinIconRegularSharpDuotone,
    "solid": ViolinIconSolidSharpDuotone,
    "thin": ViolinIconThinSharpDuotone,
  },
};

export const ViolinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
