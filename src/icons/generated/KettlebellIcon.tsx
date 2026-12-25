import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { KettlebellIconLight as KettlebellIconLightClassic, KettlebellIconRegular as KettlebellIconRegularClassic, KettlebellIconSolid as KettlebellIconSolidClassic, KettlebellIconThin as KettlebellIconThinClassic } from "../static/classic/k.js";
import { KettlebellIconDefault as KettlebellIconDefaultDuotone, KettlebellIconLight as KettlebellIconLightDuotone, KettlebellIconRegular as KettlebellIconRegularDuotone, KettlebellIconThin as KettlebellIconThinDuotone } from "../static/duotone/k.js";
import { KettlebellIconLight as KettlebellIconLightSharp, KettlebellIconRegular as KettlebellIconRegularSharp, KettlebellIconSolid as KettlebellIconSolidSharp, KettlebellIconThin as KettlebellIconThinSharp } from "../static/sharp/k.js";
import { KettlebellIconLight as KettlebellIconLightSharpDuotone, KettlebellIconRegular as KettlebellIconRegularSharpDuotone, KettlebellIconSolid as KettlebellIconSolidSharpDuotone, KettlebellIconThin as KettlebellIconThinSharpDuotone } from "../static/sharp-duotone/k.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": KettlebellIconLightClassic,
    "regular": KettlebellIconRegularClassic,
    "solid": KettlebellIconSolidClassic,
    "thin": KettlebellIconThinClassic,
  },
  "duotone": {
    "default": KettlebellIconDefaultDuotone,
    "light": KettlebellIconLightDuotone,
    "regular": KettlebellIconRegularDuotone,
    "thin": KettlebellIconThinDuotone,
  },
  "sharp": {
    "light": KettlebellIconLightSharp,
    "regular": KettlebellIconRegularSharp,
    "solid": KettlebellIconSolidSharp,
    "thin": KettlebellIconThinSharp,
  },
  "sharp-duotone": {
    "light": KettlebellIconLightSharpDuotone,
    "regular": KettlebellIconRegularSharpDuotone,
    "solid": KettlebellIconSolidSharpDuotone,
    "thin": KettlebellIconThinSharpDuotone,
  },
};

export const KettlebellIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
