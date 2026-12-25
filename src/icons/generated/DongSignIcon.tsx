import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DongSignIconLight as DongSignIconLightClassic, DongSignIconRegular as DongSignIconRegularClassic, DongSignIconSolid as DongSignIconSolidClassic, DongSignIconThin as DongSignIconThinClassic } from "../static/classic/d.js";
import { DongSignIconDefault as DongSignIconDefaultDuotone, DongSignIconLight as DongSignIconLightDuotone, DongSignIconRegular as DongSignIconRegularDuotone, DongSignIconThin as DongSignIconThinDuotone } from "../static/duotone/d.js";
import { DongSignIconLight as DongSignIconLightSharp, DongSignIconRegular as DongSignIconRegularSharp, DongSignIconSolid as DongSignIconSolidSharp, DongSignIconThin as DongSignIconThinSharp } from "../static/sharp/d.js";
import { DongSignIconLight as DongSignIconLightSharpDuotone, DongSignIconRegular as DongSignIconRegularSharpDuotone, DongSignIconSolid as DongSignIconSolidSharpDuotone, DongSignIconThin as DongSignIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DongSignIconLightClassic,
    "regular": DongSignIconRegularClassic,
    "solid": DongSignIconSolidClassic,
    "thin": DongSignIconThinClassic,
  },
  "duotone": {
    "default": DongSignIconDefaultDuotone,
    "light": DongSignIconLightDuotone,
    "regular": DongSignIconRegularDuotone,
    "thin": DongSignIconThinDuotone,
  },
  "sharp": {
    "light": DongSignIconLightSharp,
    "regular": DongSignIconRegularSharp,
    "solid": DongSignIconSolidSharp,
    "thin": DongSignIconThinSharp,
  },
  "sharp-duotone": {
    "light": DongSignIconLightSharpDuotone,
    "regular": DongSignIconRegularSharpDuotone,
    "solid": DongSignIconSolidSharpDuotone,
    "thin": DongSignIconThinSharpDuotone,
  },
};

export const DongSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
