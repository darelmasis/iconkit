import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { VialVerticalIconLight as VialVerticalIconLightClassic, VialVerticalIconRegular as VialVerticalIconRegularClassic, VialVerticalIconSolid as VialVerticalIconSolidClassic, VialVerticalIconThin as VialVerticalIconThinClassic } from "../static/classic/v.js";
import { VialVerticalIconDefault as VialVerticalIconDefaultDuotone, VialVerticalIconLight as VialVerticalIconLightDuotone, VialVerticalIconRegular as VialVerticalIconRegularDuotone, VialVerticalIconThin as VialVerticalIconThinDuotone } from "../static/duotone/v.js";
import { VialVerticalIconLight as VialVerticalIconLightSharp, VialVerticalIconRegular as VialVerticalIconRegularSharp, VialVerticalIconSolid as VialVerticalIconSolidSharp, VialVerticalIconThin as VialVerticalIconThinSharp } from "../static/sharp/v.js";
import { VialVerticalIconLight as VialVerticalIconLightSharpDuotone, VialVerticalIconRegular as VialVerticalIconRegularSharpDuotone, VialVerticalIconSolid as VialVerticalIconSolidSharpDuotone, VialVerticalIconThin as VialVerticalIconThinSharpDuotone } from "../static/sharp-duotone/v.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": VialVerticalIconLightClassic,
    "regular": VialVerticalIconRegularClassic,
    "solid": VialVerticalIconSolidClassic,
    "thin": VialVerticalIconThinClassic,
  },
  "duotone": {
    "default": VialVerticalIconDefaultDuotone,
    "light": VialVerticalIconLightDuotone,
    "regular": VialVerticalIconRegularDuotone,
    "thin": VialVerticalIconThinDuotone,
  },
  "sharp": {
    "light": VialVerticalIconLightSharp,
    "regular": VialVerticalIconRegularSharp,
    "solid": VialVerticalIconSolidSharp,
    "thin": VialVerticalIconThinSharp,
  },
  "sharp-duotone": {
    "light": VialVerticalIconLightSharpDuotone,
    "regular": VialVerticalIconRegularSharpDuotone,
    "solid": VialVerticalIconSolidSharpDuotone,
    "thin": VialVerticalIconThinSharpDuotone,
  },
};

export const VialVerticalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
