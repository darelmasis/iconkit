import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { VialIconLight as VialIconLightClassic, VialIconRegular as VialIconRegularClassic, VialIconSolid as VialIconSolidClassic, VialIconThin as VialIconThinClassic } from "../static/classic/v.js";
import { VialIconDefault as VialIconDefaultDuotone, VialIconLight as VialIconLightDuotone, VialIconRegular as VialIconRegularDuotone, VialIconThin as VialIconThinDuotone } from "../static/duotone/v.js";
import { VialIconLight as VialIconLightSharp, VialIconRegular as VialIconRegularSharp, VialIconSolid as VialIconSolidSharp, VialIconThin as VialIconThinSharp } from "../static/sharp/v.js";
import { VialIconLight as VialIconLightSharpDuotone, VialIconRegular as VialIconRegularSharpDuotone, VialIconSolid as VialIconSolidSharpDuotone, VialIconThin as VialIconThinSharpDuotone } from "../static/sharp-duotone/v.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": VialIconLightClassic,
    "regular": VialIconRegularClassic,
    "solid": VialIconSolidClassic,
    "thin": VialIconThinClassic,
  },
  "duotone": {
    "default": VialIconDefaultDuotone,
    "light": VialIconLightDuotone,
    "regular": VialIconRegularDuotone,
    "thin": VialIconThinDuotone,
  },
  "sharp": {
    "light": VialIconLightSharp,
    "regular": VialIconRegularSharp,
    "solid": VialIconSolidSharp,
    "thin": VialIconThinSharp,
  },
  "sharp-duotone": {
    "light": VialIconLightSharpDuotone,
    "regular": VialIconRegularSharpDuotone,
    "solid": VialIconSolidSharpDuotone,
    "thin": VialIconThinSharpDuotone,
  },
};

export const VialIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
