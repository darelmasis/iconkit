import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DumbbellIconLight as DumbbellIconLightClassic, DumbbellIconRegular as DumbbellIconRegularClassic, DumbbellIconSolid as DumbbellIconSolidClassic, DumbbellIconThin as DumbbellIconThinClassic } from "../static/classic/d.js";
import { DumbbellIconDefault as DumbbellIconDefaultDuotone, DumbbellIconLight as DumbbellIconLightDuotone, DumbbellIconRegular as DumbbellIconRegularDuotone, DumbbellIconThin as DumbbellIconThinDuotone } from "../static/duotone/d.js";
import { DumbbellIconLight as DumbbellIconLightSharp, DumbbellIconRegular as DumbbellIconRegularSharp, DumbbellIconSolid as DumbbellIconSolidSharp, DumbbellIconThin as DumbbellIconThinSharp } from "../static/sharp/d.js";
import { DumbbellIconLight as DumbbellIconLightSharpDuotone, DumbbellIconRegular as DumbbellIconRegularSharpDuotone, DumbbellIconSolid as DumbbellIconSolidSharpDuotone, DumbbellIconThin as DumbbellIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DumbbellIconLightClassic,
    "regular": DumbbellIconRegularClassic,
    "solid": DumbbellIconSolidClassic,
    "thin": DumbbellIconThinClassic,
  },
  "duotone": {
    "default": DumbbellIconDefaultDuotone,
    "light": DumbbellIconLightDuotone,
    "regular": DumbbellIconRegularDuotone,
    "thin": DumbbellIconThinDuotone,
  },
  "sharp": {
    "light": DumbbellIconLightSharp,
    "regular": DumbbellIconRegularSharp,
    "solid": DumbbellIconSolidSharp,
    "thin": DumbbellIconThinSharp,
  },
  "sharp-duotone": {
    "light": DumbbellIconLightSharpDuotone,
    "regular": DumbbellIconRegularSharpDuotone,
    "solid": DumbbellIconSolidSharpDuotone,
    "thin": DumbbellIconThinSharpDuotone,
  },
};

export const DumbbellIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
