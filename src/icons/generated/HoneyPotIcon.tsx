import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HoneyPotIconLight as HoneyPotIconLightClassic, HoneyPotIconRegular as HoneyPotIconRegularClassic, HoneyPotIconSolid as HoneyPotIconSolidClassic, HoneyPotIconThin as HoneyPotIconThinClassic } from "../static/classic/h.js";
import { HoneyPotIconDefault as HoneyPotIconDefaultDuotone, HoneyPotIconLight as HoneyPotIconLightDuotone, HoneyPotIconRegular as HoneyPotIconRegularDuotone, HoneyPotIconThin as HoneyPotIconThinDuotone } from "../static/duotone/h.js";
import { HoneyPotIconLight as HoneyPotIconLightSharp, HoneyPotIconRegular as HoneyPotIconRegularSharp, HoneyPotIconSolid as HoneyPotIconSolidSharp, HoneyPotIconThin as HoneyPotIconThinSharp } from "../static/sharp/h.js";
import { HoneyPotIconLight as HoneyPotIconLightSharpDuotone, HoneyPotIconRegular as HoneyPotIconRegularSharpDuotone, HoneyPotIconSolid as HoneyPotIconSolidSharpDuotone, HoneyPotIconThin as HoneyPotIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HoneyPotIconLightClassic,
    "regular": HoneyPotIconRegularClassic,
    "solid": HoneyPotIconSolidClassic,
    "thin": HoneyPotIconThinClassic,
  },
  "duotone": {
    "default": HoneyPotIconDefaultDuotone,
    "light": HoneyPotIconLightDuotone,
    "regular": HoneyPotIconRegularDuotone,
    "thin": HoneyPotIconThinDuotone,
  },
  "sharp": {
    "light": HoneyPotIconLightSharp,
    "regular": HoneyPotIconRegularSharp,
    "solid": HoneyPotIconSolidSharp,
    "thin": HoneyPotIconThinSharp,
  },
  "sharp-duotone": {
    "light": HoneyPotIconLightSharpDuotone,
    "regular": HoneyPotIconRegularSharpDuotone,
    "solid": HoneyPotIconSolidSharpDuotone,
    "thin": HoneyPotIconThinSharpDuotone,
  },
};

export const HoneyPotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
