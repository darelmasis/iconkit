import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandsHoldingChildIconLight as HandsHoldingChildIconLightClassic, HandsHoldingChildIconRegular as HandsHoldingChildIconRegularClassic, HandsHoldingChildIconSolid as HandsHoldingChildIconSolidClassic, HandsHoldingChildIconThin as HandsHoldingChildIconThinClassic } from "../static/classic/h.js";
import { HandsHoldingChildIconDefault as HandsHoldingChildIconDefaultDuotone, HandsHoldingChildIconLight as HandsHoldingChildIconLightDuotone, HandsHoldingChildIconRegular as HandsHoldingChildIconRegularDuotone, HandsHoldingChildIconThin as HandsHoldingChildIconThinDuotone } from "../static/duotone/h.js";
import { HandsHoldingChildIconLight as HandsHoldingChildIconLightSharp, HandsHoldingChildIconRegular as HandsHoldingChildIconRegularSharp, HandsHoldingChildIconSolid as HandsHoldingChildIconSolidSharp, HandsHoldingChildIconThin as HandsHoldingChildIconThinSharp } from "../static/sharp/h.js";
import { HandsHoldingChildIconLight as HandsHoldingChildIconLightSharpDuotone, HandsHoldingChildIconRegular as HandsHoldingChildIconRegularSharpDuotone, HandsHoldingChildIconSolid as HandsHoldingChildIconSolidSharpDuotone, HandsHoldingChildIconThin as HandsHoldingChildIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandsHoldingChildIconLightClassic,
    "regular": HandsHoldingChildIconRegularClassic,
    "solid": HandsHoldingChildIconSolidClassic,
    "thin": HandsHoldingChildIconThinClassic,
  },
  "duotone": {
    "default": HandsHoldingChildIconDefaultDuotone,
    "light": HandsHoldingChildIconLightDuotone,
    "regular": HandsHoldingChildIconRegularDuotone,
    "thin": HandsHoldingChildIconThinDuotone,
  },
  "sharp": {
    "light": HandsHoldingChildIconLightSharp,
    "regular": HandsHoldingChildIconRegularSharp,
    "solid": HandsHoldingChildIconSolidSharp,
    "thin": HandsHoldingChildIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandsHoldingChildIconLightSharpDuotone,
    "regular": HandsHoldingChildIconRegularSharpDuotone,
    "solid": HandsHoldingChildIconSolidSharpDuotone,
    "thin": HandsHoldingChildIconThinSharpDuotone,
  },
};

export const HandsHoldingChildIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
