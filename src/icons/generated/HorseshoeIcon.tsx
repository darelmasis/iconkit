import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HorseshoeIconLight as HorseshoeIconLightClassic, HorseshoeIconRegular as HorseshoeIconRegularClassic, HorseshoeIconSolid as HorseshoeIconSolidClassic, HorseshoeIconThin as HorseshoeIconThinClassic } from "../static/classic/h.js";
import { HorseshoeIconDefault as HorseshoeIconDefaultDuotone, HorseshoeIconLight as HorseshoeIconLightDuotone, HorseshoeIconRegular as HorseshoeIconRegularDuotone, HorseshoeIconThin as HorseshoeIconThinDuotone } from "../static/duotone/h.js";
import { HorseshoeIconLight as HorseshoeIconLightSharp, HorseshoeIconRegular as HorseshoeIconRegularSharp, HorseshoeIconSolid as HorseshoeIconSolidSharp, HorseshoeIconThin as HorseshoeIconThinSharp } from "../static/sharp/h.js";
import { HorseshoeIconLight as HorseshoeIconLightSharpDuotone, HorseshoeIconRegular as HorseshoeIconRegularSharpDuotone, HorseshoeIconSolid as HorseshoeIconSolidSharpDuotone, HorseshoeIconThin as HorseshoeIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HorseshoeIconLightClassic,
    "regular": HorseshoeIconRegularClassic,
    "solid": HorseshoeIconSolidClassic,
    "thin": HorseshoeIconThinClassic,
  },
  "duotone": {
    "default": HorseshoeIconDefaultDuotone,
    "light": HorseshoeIconLightDuotone,
    "regular": HorseshoeIconRegularDuotone,
    "thin": HorseshoeIconThinDuotone,
  },
  "sharp": {
    "light": HorseshoeIconLightSharp,
    "regular": HorseshoeIconRegularSharp,
    "solid": HorseshoeIconSolidSharp,
    "thin": HorseshoeIconThinSharp,
  },
  "sharp-duotone": {
    "light": HorseshoeIconLightSharpDuotone,
    "regular": HorseshoeIconRegularSharpDuotone,
    "solid": HorseshoeIconSolidSharpDuotone,
    "thin": HorseshoeIconThinSharpDuotone,
  },
};

export const HorseshoeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
