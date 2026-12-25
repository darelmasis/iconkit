import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HyphenIconLight as HyphenIconLightClassic, HyphenIconRegular as HyphenIconRegularClassic, HyphenIconSolid as HyphenIconSolidClassic, HyphenIconThin as HyphenIconThinClassic } from "../static/classic/h.js";
import { HyphenIconLight as HyphenIconLightDuotone, HyphenIconRegular as HyphenIconRegularDuotone, HyphenIconThin as HyphenIconThinDuotone } from "../static/duotone/h.js";
import { HyphenIconLight as HyphenIconLightSharp, HyphenIconRegular as HyphenIconRegularSharp, HyphenIconSolid as HyphenIconSolidSharp, HyphenIconThin as HyphenIconThinSharp } from "../static/sharp/h.js";
import { HyphenIconLight as HyphenIconLightSharpDuotone, HyphenIconRegular as HyphenIconRegularSharpDuotone, HyphenIconThin as HyphenIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HyphenIconLightClassic,
    "regular": HyphenIconRegularClassic,
    "solid": HyphenIconSolidClassic,
    "thin": HyphenIconThinClassic,
  },
  "duotone": {
    "light": HyphenIconLightDuotone,
    "regular": HyphenIconRegularDuotone,
    "thin": HyphenIconThinDuotone,
  },
  "sharp": {
    "light": HyphenIconLightSharp,
    "regular": HyphenIconRegularSharp,
    "solid": HyphenIconSolidSharp,
    "thin": HyphenIconThinSharp,
  },
  "sharp-duotone": {
    "light": HyphenIconLightSharpDuotone,
    "regular": HyphenIconRegularSharpDuotone,
    "thin": HyphenIconThinSharpDuotone,
  },
};

export const HyphenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
