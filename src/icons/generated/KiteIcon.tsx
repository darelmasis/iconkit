import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { KiteIconLight as KiteIconLightClassic, KiteIconRegular as KiteIconRegularClassic, KiteIconSolid as KiteIconSolidClassic, KiteIconThin as KiteIconThinClassic } from "../static/classic/k.js";
import { KiteIconDefault as KiteIconDefaultDuotone, KiteIconLight as KiteIconLightDuotone, KiteIconRegular as KiteIconRegularDuotone, KiteIconThin as KiteIconThinDuotone } from "../static/duotone/k.js";
import { KiteIconLight as KiteIconLightSharp, KiteIconRegular as KiteIconRegularSharp, KiteIconSolid as KiteIconSolidSharp, KiteIconThin as KiteIconThinSharp } from "../static/sharp/k.js";
import { KiteIconLight as KiteIconLightSharpDuotone, KiteIconRegular as KiteIconRegularSharpDuotone, KiteIconSolid as KiteIconSolidSharpDuotone, KiteIconThin as KiteIconThinSharpDuotone } from "../static/sharp-duotone/k.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": KiteIconLightClassic,
    "regular": KiteIconRegularClassic,
    "solid": KiteIconSolidClassic,
    "thin": KiteIconThinClassic,
  },
  "duotone": {
    "default": KiteIconDefaultDuotone,
    "light": KiteIconLightDuotone,
    "regular": KiteIconRegularDuotone,
    "thin": KiteIconThinDuotone,
  },
  "sharp": {
    "light": KiteIconLightSharp,
    "regular": KiteIconRegularSharp,
    "solid": KiteIconSolidSharp,
    "thin": KiteIconThinSharp,
  },
  "sharp-duotone": {
    "light": KiteIconLightSharpDuotone,
    "regular": KiteIconRegularSharpDuotone,
    "solid": KiteIconSolidSharpDuotone,
    "thin": KiteIconThinSharpDuotone,
  },
};

export const KiteIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
