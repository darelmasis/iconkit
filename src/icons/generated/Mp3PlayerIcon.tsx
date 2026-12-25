import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Mp3PlayerIconLight as Mp3PlayerIconLightClassic, Mp3PlayerIconRegular as Mp3PlayerIconRegularClassic, Mp3PlayerIconSolid as Mp3PlayerIconSolidClassic, Mp3PlayerIconThin as Mp3PlayerIconThinClassic } from "../static/classic/m.js";
import { Mp3PlayerIconDefault as Mp3PlayerIconDefaultDuotone, Mp3PlayerIconLight as Mp3PlayerIconLightDuotone, Mp3PlayerIconRegular as Mp3PlayerIconRegularDuotone, Mp3PlayerIconThin as Mp3PlayerIconThinDuotone } from "../static/duotone/m.js";
import { Mp3PlayerIconLight as Mp3PlayerIconLightSharp, Mp3PlayerIconRegular as Mp3PlayerIconRegularSharp, Mp3PlayerIconSolid as Mp3PlayerIconSolidSharp, Mp3PlayerIconThin as Mp3PlayerIconThinSharp } from "../static/sharp/m.js";
import { Mp3PlayerIconLight as Mp3PlayerIconLightSharpDuotone, Mp3PlayerIconRegular as Mp3PlayerIconRegularSharpDuotone, Mp3PlayerIconSolid as Mp3PlayerIconSolidSharpDuotone, Mp3PlayerIconThin as Mp3PlayerIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Mp3PlayerIconLightClassic,
    "regular": Mp3PlayerIconRegularClassic,
    "solid": Mp3PlayerIconSolidClassic,
    "thin": Mp3PlayerIconThinClassic,
  },
  "duotone": {
    "default": Mp3PlayerIconDefaultDuotone,
    "light": Mp3PlayerIconLightDuotone,
    "regular": Mp3PlayerIconRegularDuotone,
    "thin": Mp3PlayerIconThinDuotone,
  },
  "sharp": {
    "light": Mp3PlayerIconLightSharp,
    "regular": Mp3PlayerIconRegularSharp,
    "solid": Mp3PlayerIconSolidSharp,
    "thin": Mp3PlayerIconThinSharp,
  },
  "sharp-duotone": {
    "light": Mp3PlayerIconLightSharpDuotone,
    "regular": Mp3PlayerIconRegularSharpDuotone,
    "solid": Mp3PlayerIconSolidSharpDuotone,
    "thin": Mp3PlayerIconThinSharpDuotone,
  },
};

export const Mp3PlayerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
