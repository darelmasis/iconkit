import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandHoldingSkullIconLight as HandHoldingSkullIconLightClassic, HandHoldingSkullIconRegular as HandHoldingSkullIconRegularClassic, HandHoldingSkullIconSolid as HandHoldingSkullIconSolidClassic, HandHoldingSkullIconThin as HandHoldingSkullIconThinClassic } from "../static/classic/h.js";
import { HandHoldingSkullIconDefault as HandHoldingSkullIconDefaultDuotone, HandHoldingSkullIconLight as HandHoldingSkullIconLightDuotone, HandHoldingSkullIconRegular as HandHoldingSkullIconRegularDuotone, HandHoldingSkullIconThin as HandHoldingSkullIconThinDuotone } from "../static/duotone/h.js";
import { HandHoldingSkullIconLight as HandHoldingSkullIconLightSharp, HandHoldingSkullIconRegular as HandHoldingSkullIconRegularSharp, HandHoldingSkullIconSolid as HandHoldingSkullIconSolidSharp, HandHoldingSkullIconThin as HandHoldingSkullIconThinSharp } from "../static/sharp/h.js";
import { HandHoldingSkullIconLight as HandHoldingSkullIconLightSharpDuotone, HandHoldingSkullIconRegular as HandHoldingSkullIconRegularSharpDuotone, HandHoldingSkullIconSolid as HandHoldingSkullIconSolidSharpDuotone, HandHoldingSkullIconThin as HandHoldingSkullIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandHoldingSkullIconLightClassic,
    "regular": HandHoldingSkullIconRegularClassic,
    "solid": HandHoldingSkullIconSolidClassic,
    "thin": HandHoldingSkullIconThinClassic,
  },
  "duotone": {
    "default": HandHoldingSkullIconDefaultDuotone,
    "light": HandHoldingSkullIconLightDuotone,
    "regular": HandHoldingSkullIconRegularDuotone,
    "thin": HandHoldingSkullIconThinDuotone,
  },
  "sharp": {
    "light": HandHoldingSkullIconLightSharp,
    "regular": HandHoldingSkullIconRegularSharp,
    "solid": HandHoldingSkullIconSolidSharp,
    "thin": HandHoldingSkullIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandHoldingSkullIconLightSharpDuotone,
    "regular": HandHoldingSkullIconRegularSharpDuotone,
    "solid": HandHoldingSkullIconSolidSharpDuotone,
    "thin": HandHoldingSkullIconThinSharpDuotone,
  },
};

export const HandHoldingSkullIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
