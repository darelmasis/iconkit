import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { YinYangIconLight as YinYangIconLightClassic, YinYangIconRegular as YinYangIconRegularClassic, YinYangIconSolid as YinYangIconSolidClassic, YinYangIconThin as YinYangIconThinClassic } from "../static/classic/y.js";
import { YinYangIconDefault as YinYangIconDefaultDuotone, YinYangIconLight as YinYangIconLightDuotone, YinYangIconRegular as YinYangIconRegularDuotone, YinYangIconThin as YinYangIconThinDuotone } from "../static/duotone/y.js";
import { YinYangIconLight as YinYangIconLightSharp, YinYangIconRegular as YinYangIconRegularSharp, YinYangIconSolid as YinYangIconSolidSharp, YinYangIconThin as YinYangIconThinSharp } from "../static/sharp/y.js";
import { YinYangIconLight as YinYangIconLightSharpDuotone, YinYangIconRegular as YinYangIconRegularSharpDuotone, YinYangIconSolid as YinYangIconSolidSharpDuotone, YinYangIconThin as YinYangIconThinSharpDuotone } from "../static/sharp-duotone/y.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": YinYangIconLightClassic,
    "regular": YinYangIconRegularClassic,
    "solid": YinYangIconSolidClassic,
    "thin": YinYangIconThinClassic,
  },
  "duotone": {
    "default": YinYangIconDefaultDuotone,
    "light": YinYangIconLightDuotone,
    "regular": YinYangIconRegularDuotone,
    "thin": YinYangIconThinDuotone,
  },
  "sharp": {
    "light": YinYangIconLightSharp,
    "regular": YinYangIconRegularSharp,
    "solid": YinYangIconSolidSharp,
    "thin": YinYangIconThinSharp,
  },
  "sharp-duotone": {
    "light": YinYangIconLightSharpDuotone,
    "regular": YinYangIconRegularSharpDuotone,
    "solid": YinYangIconSolidSharpDuotone,
    "thin": YinYangIconThinSharpDuotone,
  },
};

export const YinYangIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
