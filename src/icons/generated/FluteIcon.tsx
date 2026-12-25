import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FluteIconLight as FluteIconLightClassic, FluteIconRegular as FluteIconRegularClassic, FluteIconSolid as FluteIconSolidClassic, FluteIconThin as FluteIconThinClassic } from "../static/classic/f.js";
import { FluteIconDefault as FluteIconDefaultDuotone, FluteIconLight as FluteIconLightDuotone, FluteIconRegular as FluteIconRegularDuotone, FluteIconThin as FluteIconThinDuotone } from "../static/duotone/f.js";
import { FluteIconLight as FluteIconLightSharp, FluteIconRegular as FluteIconRegularSharp, FluteIconSolid as FluteIconSolidSharp, FluteIconThin as FluteIconThinSharp } from "../static/sharp/f.js";
import { FluteIconLight as FluteIconLightSharpDuotone, FluteIconRegular as FluteIconRegularSharpDuotone, FluteIconSolid as FluteIconSolidSharpDuotone, FluteIconThin as FluteIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FluteIconLightClassic,
    "regular": FluteIconRegularClassic,
    "solid": FluteIconSolidClassic,
    "thin": FluteIconThinClassic,
  },
  "duotone": {
    "default": FluteIconDefaultDuotone,
    "light": FluteIconLightDuotone,
    "regular": FluteIconRegularDuotone,
    "thin": FluteIconThinDuotone,
  },
  "sharp": {
    "light": FluteIconLightSharp,
    "regular": FluteIconRegularSharp,
    "solid": FluteIconSolidSharp,
    "thin": FluteIconThinSharp,
  },
  "sharp-duotone": {
    "light": FluteIconLightSharpDuotone,
    "regular": FluteIconRegularSharpDuotone,
    "solid": FluteIconSolidSharpDuotone,
    "thin": FluteIconThinSharpDuotone,
  },
};

export const FluteIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
