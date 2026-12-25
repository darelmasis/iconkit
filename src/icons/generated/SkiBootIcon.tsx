import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SkiBootIconLight as SkiBootIconLightClassic, SkiBootIconRegular as SkiBootIconRegularClassic, SkiBootIconSolid as SkiBootIconSolidClassic, SkiBootIconThin as SkiBootIconThinClassic } from "../static/classic/s.js";
import { SkiBootIconDefault as SkiBootIconDefaultDuotone, SkiBootIconLight as SkiBootIconLightDuotone, SkiBootIconRegular as SkiBootIconRegularDuotone, SkiBootIconThin as SkiBootIconThinDuotone } from "../static/duotone/s.js";
import { SkiBootIconLight as SkiBootIconLightSharp, SkiBootIconRegular as SkiBootIconRegularSharp, SkiBootIconSolid as SkiBootIconSolidSharp, SkiBootIconThin as SkiBootIconThinSharp } from "../static/sharp/s.js";
import { SkiBootIconLight as SkiBootIconLightSharpDuotone, SkiBootIconRegular as SkiBootIconRegularSharpDuotone, SkiBootIconSolid as SkiBootIconSolidSharpDuotone, SkiBootIconThin as SkiBootIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SkiBootIconLightClassic,
    "regular": SkiBootIconRegularClassic,
    "solid": SkiBootIconSolidClassic,
    "thin": SkiBootIconThinClassic,
  },
  "duotone": {
    "default": SkiBootIconDefaultDuotone,
    "light": SkiBootIconLightDuotone,
    "regular": SkiBootIconRegularDuotone,
    "thin": SkiBootIconThinDuotone,
  },
  "sharp": {
    "light": SkiBootIconLightSharp,
    "regular": SkiBootIconRegularSharp,
    "solid": SkiBootIconSolidSharp,
    "thin": SkiBootIconThinSharp,
  },
  "sharp-duotone": {
    "light": SkiBootIconLightSharpDuotone,
    "regular": SkiBootIconRegularSharpDuotone,
    "solid": SkiBootIconSolidSharpDuotone,
    "thin": SkiBootIconThinSharpDuotone,
  },
};

export const SkiBootIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
