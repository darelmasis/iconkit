import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DolphinIconLight as DolphinIconLightClassic, DolphinIconRegular as DolphinIconRegularClassic, DolphinIconSolid as DolphinIconSolidClassic, DolphinIconThin as DolphinIconThinClassic } from "../static/classic/d.js";
import { DolphinIconDefault as DolphinIconDefaultDuotone, DolphinIconLight as DolphinIconLightDuotone, DolphinIconRegular as DolphinIconRegularDuotone, DolphinIconThin as DolphinIconThinDuotone } from "../static/duotone/d.js";
import { DolphinIconLight as DolphinIconLightSharp, DolphinIconRegular as DolphinIconRegularSharp, DolphinIconSolid as DolphinIconSolidSharp, DolphinIconThin as DolphinIconThinSharp } from "../static/sharp/d.js";
import { DolphinIconLight as DolphinIconLightSharpDuotone, DolphinIconRegular as DolphinIconRegularSharpDuotone, DolphinIconSolid as DolphinIconSolidSharpDuotone, DolphinIconThin as DolphinIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DolphinIconLightClassic,
    "regular": DolphinIconRegularClassic,
    "solid": DolphinIconSolidClassic,
    "thin": DolphinIconThinClassic,
  },
  "duotone": {
    "default": DolphinIconDefaultDuotone,
    "light": DolphinIconLightDuotone,
    "regular": DolphinIconRegularDuotone,
    "thin": DolphinIconThinDuotone,
  },
  "sharp": {
    "light": DolphinIconLightSharp,
    "regular": DolphinIconRegularSharp,
    "solid": DolphinIconSolidSharp,
    "thin": DolphinIconThinSharp,
  },
  "sharp-duotone": {
    "light": DolphinIconLightSharpDuotone,
    "regular": DolphinIconRegularSharpDuotone,
    "solid": DolphinIconSolidSharpDuotone,
    "thin": DolphinIconThinSharpDuotone,
  },
};

export const DolphinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
