import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MonumentIconLight as MonumentIconLightClassic, MonumentIconRegular as MonumentIconRegularClassic, MonumentIconSolid as MonumentIconSolidClassic, MonumentIconThin as MonumentIconThinClassic } from "../static/classic/m.js";
import { MonumentIconDefault as MonumentIconDefaultDuotone, MonumentIconLight as MonumentIconLightDuotone, MonumentIconRegular as MonumentIconRegularDuotone, MonumentIconThin as MonumentIconThinDuotone } from "../static/duotone/m.js";
import { MonumentIconLight as MonumentIconLightSharp, MonumentIconRegular as MonumentIconRegularSharp, MonumentIconSolid as MonumentIconSolidSharp, MonumentIconThin as MonumentIconThinSharp } from "../static/sharp/m.js";
import { MonumentIconLight as MonumentIconLightSharpDuotone, MonumentIconRegular as MonumentIconRegularSharpDuotone, MonumentIconSolid as MonumentIconSolidSharpDuotone, MonumentIconThin as MonumentIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MonumentIconLightClassic,
    "regular": MonumentIconRegularClassic,
    "solid": MonumentIconSolidClassic,
    "thin": MonumentIconThinClassic,
  },
  "duotone": {
    "default": MonumentIconDefaultDuotone,
    "light": MonumentIconLightDuotone,
    "regular": MonumentIconRegularDuotone,
    "thin": MonumentIconThinDuotone,
  },
  "sharp": {
    "light": MonumentIconLightSharp,
    "regular": MonumentIconRegularSharp,
    "solid": MonumentIconSolidSharp,
    "thin": MonumentIconThinSharp,
  },
  "sharp-duotone": {
    "light": MonumentIconLightSharpDuotone,
    "regular": MonumentIconRegularSharpDuotone,
    "solid": MonumentIconSolidSharpDuotone,
    "thin": MonumentIconThinSharpDuotone,
  },
};

export const MonumentIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
