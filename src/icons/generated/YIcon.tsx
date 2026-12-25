import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { YIconLight as YIconLightClassic, YIconRegular as YIconRegularClassic, YIconSolid as YIconSolidClassic, YIconThin as YIconThinClassic } from "../static/classic/y.js";
import { YIconLight as YIconLightDuotone, YIconRegular as YIconRegularDuotone, YIconThin as YIconThinDuotone } from "../static/duotone/y.js";
import { YIconLight as YIconLightSharp, YIconRegular as YIconRegularSharp, YIconSolid as YIconSolidSharp, YIconThin as YIconThinSharp } from "../static/sharp/y.js";
import { YIconLight as YIconLightSharpDuotone, YIconRegular as YIconRegularSharpDuotone, YIconThin as YIconThinSharpDuotone } from "../static/sharp-duotone/y.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": YIconLightClassic,
    "regular": YIconRegularClassic,
    "solid": YIconSolidClassic,
    "thin": YIconThinClassic,
  },
  "duotone": {
    "light": YIconLightDuotone,
    "regular": YIconRegularDuotone,
    "thin": YIconThinDuotone,
  },
  "sharp": {
    "light": YIconLightSharp,
    "regular": YIconRegularSharp,
    "solid": YIconSolidSharp,
    "thin": YIconThinSharp,
  },
  "sharp-duotone": {
    "light": YIconLightSharpDuotone,
    "regular": YIconRegularSharpDuotone,
    "thin": YIconThinSharpDuotone,
  },
};

export const YIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
