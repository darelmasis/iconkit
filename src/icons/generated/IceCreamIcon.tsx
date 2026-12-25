import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { IceCreamIconLight as IceCreamIconLightClassic, IceCreamIconRegular as IceCreamIconRegularClassic, IceCreamIconSolid as IceCreamIconSolidClassic, IceCreamIconThin as IceCreamIconThinClassic } from "../static/classic/i.js";
import { IceCreamIconDefault as IceCreamIconDefaultDuotone, IceCreamIconLight as IceCreamIconLightDuotone, IceCreamIconRegular as IceCreamIconRegularDuotone, IceCreamIconThin as IceCreamIconThinDuotone } from "../static/duotone/i.js";
import { IceCreamIconLight as IceCreamIconLightSharp, IceCreamIconRegular as IceCreamIconRegularSharp, IceCreamIconSolid as IceCreamIconSolidSharp, IceCreamIconThin as IceCreamIconThinSharp } from "../static/sharp/i.js";
import { IceCreamIconLight as IceCreamIconLightSharpDuotone, IceCreamIconRegular as IceCreamIconRegularSharpDuotone, IceCreamIconSolid as IceCreamIconSolidSharpDuotone, IceCreamIconThin as IceCreamIconThinSharpDuotone } from "../static/sharp-duotone/i.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": IceCreamIconLightClassic,
    "regular": IceCreamIconRegularClassic,
    "solid": IceCreamIconSolidClassic,
    "thin": IceCreamIconThinClassic,
  },
  "duotone": {
    "default": IceCreamIconDefaultDuotone,
    "light": IceCreamIconLightDuotone,
    "regular": IceCreamIconRegularDuotone,
    "thin": IceCreamIconThinDuotone,
  },
  "sharp": {
    "light": IceCreamIconLightSharp,
    "regular": IceCreamIconRegularSharp,
    "solid": IceCreamIconSolidSharp,
    "thin": IceCreamIconThinSharp,
  },
  "sharp-duotone": {
    "light": IceCreamIconLightSharpDuotone,
    "regular": IceCreamIconRegularSharpDuotone,
    "solid": IceCreamIconSolidSharpDuotone,
    "thin": IceCreamIconThinSharpDuotone,
  },
};

export const IceCreamIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
