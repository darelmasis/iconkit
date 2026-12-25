import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RampLoadingIconLight as RampLoadingIconLightClassic, RampLoadingIconRegular as RampLoadingIconRegularClassic, RampLoadingIconSolid as RampLoadingIconSolidClassic, RampLoadingIconThin as RampLoadingIconThinClassic } from "../static/classic/r.js";
import { RampLoadingIconDefault as RampLoadingIconDefaultDuotone, RampLoadingIconLight as RampLoadingIconLightDuotone, RampLoadingIconRegular as RampLoadingIconRegularDuotone, RampLoadingIconThin as RampLoadingIconThinDuotone } from "../static/duotone/r.js";
import { RampLoadingIconLight as RampLoadingIconLightSharp, RampLoadingIconRegular as RampLoadingIconRegularSharp, RampLoadingIconSolid as RampLoadingIconSolidSharp, RampLoadingIconThin as RampLoadingIconThinSharp } from "../static/sharp/r.js";
import { RampLoadingIconLight as RampLoadingIconLightSharpDuotone, RampLoadingIconRegular as RampLoadingIconRegularSharpDuotone, RampLoadingIconSolid as RampLoadingIconSolidSharpDuotone, RampLoadingIconThin as RampLoadingIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RampLoadingIconLightClassic,
    "regular": RampLoadingIconRegularClassic,
    "solid": RampLoadingIconSolidClassic,
    "thin": RampLoadingIconThinClassic,
  },
  "duotone": {
    "default": RampLoadingIconDefaultDuotone,
    "light": RampLoadingIconLightDuotone,
    "regular": RampLoadingIconRegularDuotone,
    "thin": RampLoadingIconThinDuotone,
  },
  "sharp": {
    "light": RampLoadingIconLightSharp,
    "regular": RampLoadingIconRegularSharp,
    "solid": RampLoadingIconSolidSharp,
    "thin": RampLoadingIconThinSharp,
  },
  "sharp-duotone": {
    "light": RampLoadingIconLightSharpDuotone,
    "regular": RampLoadingIconRegularSharpDuotone,
    "solid": RampLoadingIconSolidSharpDuotone,
    "thin": RampLoadingIconThinSharpDuotone,
  },
};

export const RampLoadingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
