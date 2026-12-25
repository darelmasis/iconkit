import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ExpandAltIconLight as ExpandAltIconLightClassic, ExpandAltIconRegular as ExpandAltIconRegularClassic, ExpandAltIconSolid as ExpandAltIconSolidClassic, ExpandAltIconThin as ExpandAltIconThinClassic } from "../static/classic/e.js";
import { ExpandAltIconDefault as ExpandAltIconDefaultDuotone, ExpandAltIconLight as ExpandAltIconLightDuotone, ExpandAltIconRegular as ExpandAltIconRegularDuotone, ExpandAltIconThin as ExpandAltIconThinDuotone } from "../static/duotone/e.js";
import { ExpandAltIconLight as ExpandAltIconLightSharp, ExpandAltIconRegular as ExpandAltIconRegularSharp, ExpandAltIconSolid as ExpandAltIconSolidSharp, ExpandAltIconThin as ExpandAltIconThinSharp } from "../static/sharp/e.js";
import { ExpandAltIconLight as ExpandAltIconLightSharpDuotone, ExpandAltIconRegular as ExpandAltIconRegularSharpDuotone, ExpandAltIconSolid as ExpandAltIconSolidSharpDuotone, ExpandAltIconThin as ExpandAltIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ExpandAltIconLightClassic,
    "regular": ExpandAltIconRegularClassic,
    "solid": ExpandAltIconSolidClassic,
    "thin": ExpandAltIconThinClassic,
  },
  "duotone": {
    "default": ExpandAltIconDefaultDuotone,
    "light": ExpandAltIconLightDuotone,
    "regular": ExpandAltIconRegularDuotone,
    "thin": ExpandAltIconThinDuotone,
  },
  "sharp": {
    "light": ExpandAltIconLightSharp,
    "regular": ExpandAltIconRegularSharp,
    "solid": ExpandAltIconSolidSharp,
    "thin": ExpandAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": ExpandAltIconLightSharpDuotone,
    "regular": ExpandAltIconRegularSharpDuotone,
    "solid": ExpandAltIconSolidSharpDuotone,
    "thin": ExpandAltIconThinSharpDuotone,
  },
};

export const ExpandAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
