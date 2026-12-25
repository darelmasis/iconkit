import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ScrollTorahIconLight as ScrollTorahIconLightClassic, ScrollTorahIconRegular as ScrollTorahIconRegularClassic, ScrollTorahIconSolid as ScrollTorahIconSolidClassic, ScrollTorahIconThin as ScrollTorahIconThinClassic } from "../static/classic/s.js";
import { ScrollTorahIconDefault as ScrollTorahIconDefaultDuotone, ScrollTorahIconLight as ScrollTorahIconLightDuotone, ScrollTorahIconRegular as ScrollTorahIconRegularDuotone, ScrollTorahIconThin as ScrollTorahIconThinDuotone } from "../static/duotone/s.js";
import { ScrollTorahIconLight as ScrollTorahIconLightSharp, ScrollTorahIconRegular as ScrollTorahIconRegularSharp, ScrollTorahIconSolid as ScrollTorahIconSolidSharp, ScrollTorahIconThin as ScrollTorahIconThinSharp } from "../static/sharp/s.js";
import { ScrollTorahIconLight as ScrollTorahIconLightSharpDuotone, ScrollTorahIconRegular as ScrollTorahIconRegularSharpDuotone, ScrollTorahIconSolid as ScrollTorahIconSolidSharpDuotone, ScrollTorahIconThin as ScrollTorahIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ScrollTorahIconLightClassic,
    "regular": ScrollTorahIconRegularClassic,
    "solid": ScrollTorahIconSolidClassic,
    "thin": ScrollTorahIconThinClassic,
  },
  "duotone": {
    "default": ScrollTorahIconDefaultDuotone,
    "light": ScrollTorahIconLightDuotone,
    "regular": ScrollTorahIconRegularDuotone,
    "thin": ScrollTorahIconThinDuotone,
  },
  "sharp": {
    "light": ScrollTorahIconLightSharp,
    "regular": ScrollTorahIconRegularSharp,
    "solid": ScrollTorahIconSolidSharp,
    "thin": ScrollTorahIconThinSharp,
  },
  "sharp-duotone": {
    "light": ScrollTorahIconLightSharpDuotone,
    "regular": ScrollTorahIconRegularSharpDuotone,
    "solid": ScrollTorahIconSolidSharpDuotone,
    "thin": ScrollTorahIconThinSharpDuotone,
  },
};

export const ScrollTorahIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
