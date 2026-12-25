import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BarsFilterIconLight as BarsFilterIconLightClassic, BarsFilterIconRegular as BarsFilterIconRegularClassic, BarsFilterIconSolid as BarsFilterIconSolidClassic, BarsFilterIconThin as BarsFilterIconThinClassic } from "../static/classic/b.js";
import { BarsFilterIconDefault as BarsFilterIconDefaultDuotone, BarsFilterIconLight as BarsFilterIconLightDuotone, BarsFilterIconRegular as BarsFilterIconRegularDuotone, BarsFilterIconThin as BarsFilterIconThinDuotone } from "../static/duotone/b.js";
import { BarsFilterIconLight as BarsFilterIconLightSharp, BarsFilterIconRegular as BarsFilterIconRegularSharp, BarsFilterIconSolid as BarsFilterIconSolidSharp, BarsFilterIconThin as BarsFilterIconThinSharp } from "../static/sharp/b.js";
import { BarsFilterIconLight as BarsFilterIconLightSharpDuotone, BarsFilterIconRegular as BarsFilterIconRegularSharpDuotone, BarsFilterIconSolid as BarsFilterIconSolidSharpDuotone, BarsFilterIconThin as BarsFilterIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BarsFilterIconLightClassic,
    "regular": BarsFilterIconRegularClassic,
    "solid": BarsFilterIconSolidClassic,
    "thin": BarsFilterIconThinClassic,
  },
  "duotone": {
    "default": BarsFilterIconDefaultDuotone,
    "light": BarsFilterIconLightDuotone,
    "regular": BarsFilterIconRegularDuotone,
    "thin": BarsFilterIconThinDuotone,
  },
  "sharp": {
    "light": BarsFilterIconLightSharp,
    "regular": BarsFilterIconRegularSharp,
    "solid": BarsFilterIconSolidSharp,
    "thin": BarsFilterIconThinSharp,
  },
  "sharp-duotone": {
    "light": BarsFilterIconLightSharpDuotone,
    "regular": BarsFilterIconRegularSharpDuotone,
    "solid": BarsFilterIconSolidSharpDuotone,
    "thin": BarsFilterIconThinSharpDuotone,
  },
};

export const BarsFilterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
