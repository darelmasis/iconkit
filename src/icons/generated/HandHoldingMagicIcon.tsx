import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandHoldingMagicIconLight as HandHoldingMagicIconLightClassic, HandHoldingMagicIconRegular as HandHoldingMagicIconRegularClassic, HandHoldingMagicIconSolid as HandHoldingMagicIconSolidClassic, HandHoldingMagicIconThin as HandHoldingMagicIconThinClassic } from "../static/classic/h.js";
import { HandHoldingMagicIconDefault as HandHoldingMagicIconDefaultDuotone, HandHoldingMagicIconLight as HandHoldingMagicIconLightDuotone, HandHoldingMagicIconRegular as HandHoldingMagicIconRegularDuotone, HandHoldingMagicIconThin as HandHoldingMagicIconThinDuotone } from "../static/duotone/h.js";
import { HandHoldingMagicIconLight as HandHoldingMagicIconLightSharp, HandHoldingMagicIconRegular as HandHoldingMagicIconRegularSharp, HandHoldingMagicIconSolid as HandHoldingMagicIconSolidSharp, HandHoldingMagicIconThin as HandHoldingMagicIconThinSharp } from "../static/sharp/h.js";
import { HandHoldingMagicIconLight as HandHoldingMagicIconLightSharpDuotone, HandHoldingMagicIconRegular as HandHoldingMagicIconRegularSharpDuotone, HandHoldingMagicIconSolid as HandHoldingMagicIconSolidSharpDuotone, HandHoldingMagicIconThin as HandHoldingMagicIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandHoldingMagicIconLightClassic,
    "regular": HandHoldingMagicIconRegularClassic,
    "solid": HandHoldingMagicIconSolidClassic,
    "thin": HandHoldingMagicIconThinClassic,
  },
  "duotone": {
    "default": HandHoldingMagicIconDefaultDuotone,
    "light": HandHoldingMagicIconLightDuotone,
    "regular": HandHoldingMagicIconRegularDuotone,
    "thin": HandHoldingMagicIconThinDuotone,
  },
  "sharp": {
    "light": HandHoldingMagicIconLightSharp,
    "regular": HandHoldingMagicIconRegularSharp,
    "solid": HandHoldingMagicIconSolidSharp,
    "thin": HandHoldingMagicIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandHoldingMagicIconLightSharpDuotone,
    "regular": HandHoldingMagicIconRegularSharpDuotone,
    "solid": HandHoldingMagicIconSolidSharpDuotone,
    "thin": HandHoldingMagicIconThinSharpDuotone,
  },
};

export const HandHoldingMagicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
