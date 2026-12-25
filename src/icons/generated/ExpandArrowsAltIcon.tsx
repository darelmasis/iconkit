import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ExpandArrowsAltIconLight as ExpandArrowsAltIconLightClassic, ExpandArrowsAltIconRegular as ExpandArrowsAltIconRegularClassic, ExpandArrowsAltIconSolid as ExpandArrowsAltIconSolidClassic, ExpandArrowsAltIconThin as ExpandArrowsAltIconThinClassic } from "../static/classic/e.js";
import { ExpandArrowsAltIconDefault as ExpandArrowsAltIconDefaultDuotone, ExpandArrowsAltIconLight as ExpandArrowsAltIconLightDuotone, ExpandArrowsAltIconRegular as ExpandArrowsAltIconRegularDuotone, ExpandArrowsAltIconThin as ExpandArrowsAltIconThinDuotone } from "../static/duotone/e.js";
import { ExpandArrowsAltIconLight as ExpandArrowsAltIconLightSharp, ExpandArrowsAltIconRegular as ExpandArrowsAltIconRegularSharp, ExpandArrowsAltIconSolid as ExpandArrowsAltIconSolidSharp, ExpandArrowsAltIconThin as ExpandArrowsAltIconThinSharp } from "../static/sharp/e.js";
import { ExpandArrowsAltIconLight as ExpandArrowsAltIconLightSharpDuotone, ExpandArrowsAltIconRegular as ExpandArrowsAltIconRegularSharpDuotone, ExpandArrowsAltIconSolid as ExpandArrowsAltIconSolidSharpDuotone, ExpandArrowsAltIconThin as ExpandArrowsAltIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ExpandArrowsAltIconLightClassic,
    "regular": ExpandArrowsAltIconRegularClassic,
    "solid": ExpandArrowsAltIconSolidClassic,
    "thin": ExpandArrowsAltIconThinClassic,
  },
  "duotone": {
    "default": ExpandArrowsAltIconDefaultDuotone,
    "light": ExpandArrowsAltIconLightDuotone,
    "regular": ExpandArrowsAltIconRegularDuotone,
    "thin": ExpandArrowsAltIconThinDuotone,
  },
  "sharp": {
    "light": ExpandArrowsAltIconLightSharp,
    "regular": ExpandArrowsAltIconRegularSharp,
    "solid": ExpandArrowsAltIconSolidSharp,
    "thin": ExpandArrowsAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": ExpandArrowsAltIconLightSharpDuotone,
    "regular": ExpandArrowsAltIconRegularSharpDuotone,
    "solid": ExpandArrowsAltIconSolidSharpDuotone,
    "thin": ExpandArrowsAltIconThinSharpDuotone,
  },
};

export const ExpandArrowsAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
