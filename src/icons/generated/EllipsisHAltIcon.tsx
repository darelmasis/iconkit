import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EllipsisHAltIconLight as EllipsisHAltIconLightClassic, EllipsisHAltIconRegular as EllipsisHAltIconRegularClassic, EllipsisHAltIconSolid as EllipsisHAltIconSolidClassic, EllipsisHAltIconThin as EllipsisHAltIconThinClassic } from "../static/classic/e.js";
import { EllipsisHAltIconDefault as EllipsisHAltIconDefaultDuotone, EllipsisHAltIconLight as EllipsisHAltIconLightDuotone, EllipsisHAltIconRegular as EllipsisHAltIconRegularDuotone, EllipsisHAltIconThin as EllipsisHAltIconThinDuotone } from "../static/duotone/e.js";
import { EllipsisHAltIconLight as EllipsisHAltIconLightSharp, EllipsisHAltIconRegular as EllipsisHAltIconRegularSharp, EllipsisHAltIconSolid as EllipsisHAltIconSolidSharp, EllipsisHAltIconThin as EllipsisHAltIconThinSharp } from "../static/sharp/e.js";
import { EllipsisHAltIconLight as EllipsisHAltIconLightSharpDuotone, EllipsisHAltIconRegular as EllipsisHAltIconRegularSharpDuotone, EllipsisHAltIconSolid as EllipsisHAltIconSolidSharpDuotone, EllipsisHAltIconThin as EllipsisHAltIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": EllipsisHAltIconLightClassic,
    "regular": EllipsisHAltIconRegularClassic,
    "solid": EllipsisHAltIconSolidClassic,
    "thin": EllipsisHAltIconThinClassic,
  },
  "duotone": {
    "default": EllipsisHAltIconDefaultDuotone,
    "light": EllipsisHAltIconLightDuotone,
    "regular": EllipsisHAltIconRegularDuotone,
    "thin": EllipsisHAltIconThinDuotone,
  },
  "sharp": {
    "light": EllipsisHAltIconLightSharp,
    "regular": EllipsisHAltIconRegularSharp,
    "solid": EllipsisHAltIconSolidSharp,
    "thin": EllipsisHAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": EllipsisHAltIconLightSharpDuotone,
    "regular": EllipsisHAltIconRegularSharpDuotone,
    "solid": EllipsisHAltIconSolidSharpDuotone,
    "thin": EllipsisHAltIconThinSharpDuotone,
  },
};

export const EllipsisHAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
