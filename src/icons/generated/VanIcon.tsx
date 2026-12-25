import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { VanIconLight as VanIconLightClassic, VanIconRegular as VanIconRegularClassic, VanIconSolid as VanIconSolidClassic, VanIconThin as VanIconThinClassic } from "../static/classic/v.js";
import { VanIconDefault as VanIconDefaultDuotone, VanIconLight as VanIconLightDuotone, VanIconRegular as VanIconRegularDuotone, VanIconThin as VanIconThinDuotone } from "../static/duotone/v.js";
import { VanIconLight as VanIconLightSharp, VanIconRegular as VanIconRegularSharp, VanIconSolid as VanIconSolidSharp, VanIconThin as VanIconThinSharp } from "../static/sharp/v.js";
import { VanIconLight as VanIconLightSharpDuotone, VanIconRegular as VanIconRegularSharpDuotone, VanIconSolid as VanIconSolidSharpDuotone, VanIconThin as VanIconThinSharpDuotone } from "../static/sharp-duotone/v.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": VanIconLightClassic,
    "regular": VanIconRegularClassic,
    "solid": VanIconSolidClassic,
    "thin": VanIconThinClassic,
  },
  "duotone": {
    "default": VanIconDefaultDuotone,
    "light": VanIconLightDuotone,
    "regular": VanIconRegularDuotone,
    "thin": VanIconThinDuotone,
  },
  "sharp": {
    "light": VanIconLightSharp,
    "regular": VanIconRegularSharp,
    "solid": VanIconSolidSharp,
    "thin": VanIconThinSharp,
  },
  "sharp-duotone": {
    "light": VanIconLightSharpDuotone,
    "regular": VanIconRegularSharpDuotone,
    "solid": VanIconSolidSharpDuotone,
    "thin": VanIconThinSharpDuotone,
  },
};

export const VanIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
