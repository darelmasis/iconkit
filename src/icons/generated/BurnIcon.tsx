import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BurnIconLight as BurnIconLightClassic, BurnIconRegular as BurnIconRegularClassic, BurnIconSolid as BurnIconSolidClassic, BurnIconThin as BurnIconThinClassic } from "../static/classic/b.js";
import { BurnIconDefault as BurnIconDefaultDuotone, BurnIconLight as BurnIconLightDuotone, BurnIconRegular as BurnIconRegularDuotone, BurnIconThin as BurnIconThinDuotone } from "../static/duotone/b.js";
import { BurnIconLight as BurnIconLightSharp, BurnIconRegular as BurnIconRegularSharp, BurnIconSolid as BurnIconSolidSharp, BurnIconThin as BurnIconThinSharp } from "../static/sharp/b.js";
import { BurnIconLight as BurnIconLightSharpDuotone, BurnIconRegular as BurnIconRegularSharpDuotone, BurnIconSolid as BurnIconSolidSharpDuotone, BurnIconThin as BurnIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BurnIconLightClassic,
    "regular": BurnIconRegularClassic,
    "solid": BurnIconSolidClassic,
    "thin": BurnIconThinClassic,
  },
  "duotone": {
    "default": BurnIconDefaultDuotone,
    "light": BurnIconLightDuotone,
    "regular": BurnIconRegularDuotone,
    "thin": BurnIconThinDuotone,
  },
  "sharp": {
    "light": BurnIconLightSharp,
    "regular": BurnIconRegularSharp,
    "solid": BurnIconSolidSharp,
    "thin": BurnIconThinSharp,
  },
  "sharp-duotone": {
    "light": BurnIconLightSharpDuotone,
    "regular": BurnIconRegularSharpDuotone,
    "solid": BurnIconSolidSharpDuotone,
    "thin": BurnIconThinSharpDuotone,
  },
};

export const BurnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
