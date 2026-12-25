import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandPeaceIconLight as HandPeaceIconLightClassic, HandPeaceIconRegular as HandPeaceIconRegularClassic, HandPeaceIconSolid as HandPeaceIconSolidClassic, HandPeaceIconThin as HandPeaceIconThinClassic } from "../static/classic/h.js";
import { HandPeaceIconDefault as HandPeaceIconDefaultDuotone, HandPeaceIconLight as HandPeaceIconLightDuotone, HandPeaceIconRegular as HandPeaceIconRegularDuotone, HandPeaceIconThin as HandPeaceIconThinDuotone } from "../static/duotone/h.js";
import { HandPeaceIconLight as HandPeaceIconLightSharp, HandPeaceIconRegular as HandPeaceIconRegularSharp, HandPeaceIconSolid as HandPeaceIconSolidSharp, HandPeaceIconThin as HandPeaceIconThinSharp } from "../static/sharp/h.js";
import { HandPeaceIconLight as HandPeaceIconLightSharpDuotone, HandPeaceIconRegular as HandPeaceIconRegularSharpDuotone, HandPeaceIconSolid as HandPeaceIconSolidSharpDuotone, HandPeaceIconThin as HandPeaceIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandPeaceIconLightClassic,
    "regular": HandPeaceIconRegularClassic,
    "solid": HandPeaceIconSolidClassic,
    "thin": HandPeaceIconThinClassic,
  },
  "duotone": {
    "default": HandPeaceIconDefaultDuotone,
    "light": HandPeaceIconLightDuotone,
    "regular": HandPeaceIconRegularDuotone,
    "thin": HandPeaceIconThinDuotone,
  },
  "sharp": {
    "light": HandPeaceIconLightSharp,
    "regular": HandPeaceIconRegularSharp,
    "solid": HandPeaceIconSolidSharp,
    "thin": HandPeaceIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandPeaceIconLightSharpDuotone,
    "regular": HandPeaceIconRegularSharpDuotone,
    "solid": HandPeaceIconSolidSharpDuotone,
    "thin": HandPeaceIconThinSharpDuotone,
  },
};

export const HandPeaceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
