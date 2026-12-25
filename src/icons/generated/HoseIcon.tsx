import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HoseIconLight as HoseIconLightClassic, HoseIconRegular as HoseIconRegularClassic, HoseIconSolid as HoseIconSolidClassic, HoseIconThin as HoseIconThinClassic } from "../static/classic/h.js";
import { HoseIconDefault as HoseIconDefaultDuotone, HoseIconLight as HoseIconLightDuotone, HoseIconRegular as HoseIconRegularDuotone, HoseIconThin as HoseIconThinDuotone } from "../static/duotone/h.js";
import { HoseIconLight as HoseIconLightSharp, HoseIconRegular as HoseIconRegularSharp, HoseIconSolid as HoseIconSolidSharp, HoseIconThin as HoseIconThinSharp } from "../static/sharp/h.js";
import { HoseIconLight as HoseIconLightSharpDuotone, HoseIconRegular as HoseIconRegularSharpDuotone, HoseIconSolid as HoseIconSolidSharpDuotone, HoseIconThin as HoseIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HoseIconLightClassic,
    "regular": HoseIconRegularClassic,
    "solid": HoseIconSolidClassic,
    "thin": HoseIconThinClassic,
  },
  "duotone": {
    "default": HoseIconDefaultDuotone,
    "light": HoseIconLightDuotone,
    "regular": HoseIconRegularDuotone,
    "thin": HoseIconThinDuotone,
  },
  "sharp": {
    "light": HoseIconLightSharp,
    "regular": HoseIconRegularSharp,
    "solid": HoseIconSolidSharp,
    "thin": HoseIconThinSharp,
  },
  "sharp-duotone": {
    "light": HoseIconLightSharpDuotone,
    "regular": HoseIconRegularSharpDuotone,
    "solid": HoseIconSolidSharpDuotone,
    "thin": HoseIconThinSharpDuotone,
  },
};

export const HoseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
