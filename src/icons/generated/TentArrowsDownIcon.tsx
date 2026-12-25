import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TentArrowsDownIconLight as TentArrowsDownIconLightClassic, TentArrowsDownIconRegular as TentArrowsDownIconRegularClassic, TentArrowsDownIconSolid as TentArrowsDownIconSolidClassic, TentArrowsDownIconThin as TentArrowsDownIconThinClassic } from "../static/classic/t.js";
import { TentArrowsDownIconDefault as TentArrowsDownIconDefaultDuotone, TentArrowsDownIconLight as TentArrowsDownIconLightDuotone, TentArrowsDownIconRegular as TentArrowsDownIconRegularDuotone, TentArrowsDownIconThin as TentArrowsDownIconThinDuotone } from "../static/duotone/t.js";
import { TentArrowsDownIconLight as TentArrowsDownIconLightSharp, TentArrowsDownIconRegular as TentArrowsDownIconRegularSharp, TentArrowsDownIconSolid as TentArrowsDownIconSolidSharp, TentArrowsDownIconThin as TentArrowsDownIconThinSharp } from "../static/sharp/t.js";
import { TentArrowsDownIconLight as TentArrowsDownIconLightSharpDuotone, TentArrowsDownIconRegular as TentArrowsDownIconRegularSharpDuotone, TentArrowsDownIconSolid as TentArrowsDownIconSolidSharpDuotone, TentArrowsDownIconThin as TentArrowsDownIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TentArrowsDownIconLightClassic,
    "regular": TentArrowsDownIconRegularClassic,
    "solid": TentArrowsDownIconSolidClassic,
    "thin": TentArrowsDownIconThinClassic,
  },
  "duotone": {
    "default": TentArrowsDownIconDefaultDuotone,
    "light": TentArrowsDownIconLightDuotone,
    "regular": TentArrowsDownIconRegularDuotone,
    "thin": TentArrowsDownIconThinDuotone,
  },
  "sharp": {
    "light": TentArrowsDownIconLightSharp,
    "regular": TentArrowsDownIconRegularSharp,
    "solid": TentArrowsDownIconSolidSharp,
    "thin": TentArrowsDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": TentArrowsDownIconLightSharpDuotone,
    "regular": TentArrowsDownIconRegularSharpDuotone,
    "solid": TentArrowsDownIconSolidSharpDuotone,
    "thin": TentArrowsDownIconThinSharpDuotone,
  },
};

export const TentArrowsDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
