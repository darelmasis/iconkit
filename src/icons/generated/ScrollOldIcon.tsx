import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ScrollOldIconLight as ScrollOldIconLightClassic, ScrollOldIconRegular as ScrollOldIconRegularClassic, ScrollOldIconSolid as ScrollOldIconSolidClassic, ScrollOldIconThin as ScrollOldIconThinClassic } from "../static/classic/s.js";
import { ScrollOldIconDefault as ScrollOldIconDefaultDuotone, ScrollOldIconLight as ScrollOldIconLightDuotone, ScrollOldIconRegular as ScrollOldIconRegularDuotone, ScrollOldIconThin as ScrollOldIconThinDuotone } from "../static/duotone/s.js";
import { ScrollOldIconLight as ScrollOldIconLightSharp, ScrollOldIconRegular as ScrollOldIconRegularSharp, ScrollOldIconSolid as ScrollOldIconSolidSharp, ScrollOldIconThin as ScrollOldIconThinSharp } from "../static/sharp/s.js";
import { ScrollOldIconLight as ScrollOldIconLightSharpDuotone, ScrollOldIconRegular as ScrollOldIconRegularSharpDuotone, ScrollOldIconSolid as ScrollOldIconSolidSharpDuotone, ScrollOldIconThin as ScrollOldIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ScrollOldIconLightClassic,
    "regular": ScrollOldIconRegularClassic,
    "solid": ScrollOldIconSolidClassic,
    "thin": ScrollOldIconThinClassic,
  },
  "duotone": {
    "default": ScrollOldIconDefaultDuotone,
    "light": ScrollOldIconLightDuotone,
    "regular": ScrollOldIconRegularDuotone,
    "thin": ScrollOldIconThinDuotone,
  },
  "sharp": {
    "light": ScrollOldIconLightSharp,
    "regular": ScrollOldIconRegularSharp,
    "solid": ScrollOldIconSolidSharp,
    "thin": ScrollOldIconThinSharp,
  },
  "sharp-duotone": {
    "light": ScrollOldIconLightSharpDuotone,
    "regular": ScrollOldIconRegularSharpDuotone,
    "solid": ScrollOldIconSolidSharpDuotone,
    "thin": ScrollOldIconThinSharpDuotone,
  },
};

export const ScrollOldIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
