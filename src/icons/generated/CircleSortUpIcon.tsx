import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleSortUpIconLight as CircleSortUpIconLightClassic, CircleSortUpIconRegular as CircleSortUpIconRegularClassic, CircleSortUpIconSolid as CircleSortUpIconSolidClassic, CircleSortUpIconThin as CircleSortUpIconThinClassic } from "../static/classic/c.js";
import { CircleSortUpIconDefault as CircleSortUpIconDefaultDuotone, CircleSortUpIconLight as CircleSortUpIconLightDuotone, CircleSortUpIconRegular as CircleSortUpIconRegularDuotone, CircleSortUpIconThin as CircleSortUpIconThinDuotone } from "../static/duotone/c.js";
import { CircleSortUpIconLight as CircleSortUpIconLightSharp, CircleSortUpIconRegular as CircleSortUpIconRegularSharp, CircleSortUpIconSolid as CircleSortUpIconSolidSharp, CircleSortUpIconThin as CircleSortUpIconThinSharp } from "../static/sharp/c.js";
import { CircleSortUpIconLight as CircleSortUpIconLightSharpDuotone, CircleSortUpIconRegular as CircleSortUpIconRegularSharpDuotone, CircleSortUpIconSolid as CircleSortUpIconSolidSharpDuotone, CircleSortUpIconThin as CircleSortUpIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleSortUpIconLightClassic,
    "regular": CircleSortUpIconRegularClassic,
    "solid": CircleSortUpIconSolidClassic,
    "thin": CircleSortUpIconThinClassic,
  },
  "duotone": {
    "default": CircleSortUpIconDefaultDuotone,
    "light": CircleSortUpIconLightDuotone,
    "regular": CircleSortUpIconRegularDuotone,
    "thin": CircleSortUpIconThinDuotone,
  },
  "sharp": {
    "light": CircleSortUpIconLightSharp,
    "regular": CircleSortUpIconRegularSharp,
    "solid": CircleSortUpIconSolidSharp,
    "thin": CircleSortUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleSortUpIconLightSharpDuotone,
    "regular": CircleSortUpIconRegularSharpDuotone,
    "solid": CircleSortUpIconSolidSharpDuotone,
    "thin": CircleSortUpIconThinSharpDuotone,
  },
};

export const CircleSortUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
