import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LightSwitchOffIconLight as LightSwitchOffIconLightClassic, LightSwitchOffIconRegular as LightSwitchOffIconRegularClassic, LightSwitchOffIconSolid as LightSwitchOffIconSolidClassic, LightSwitchOffIconThin as LightSwitchOffIconThinClassic } from "../static/classic/l.js";
import { LightSwitchOffIconDefault as LightSwitchOffIconDefaultDuotone, LightSwitchOffIconLight as LightSwitchOffIconLightDuotone, LightSwitchOffIconRegular as LightSwitchOffIconRegularDuotone, LightSwitchOffIconThin as LightSwitchOffIconThinDuotone } from "../static/duotone/l.js";
import { LightSwitchOffIconLight as LightSwitchOffIconLightSharp, LightSwitchOffIconRegular as LightSwitchOffIconRegularSharp, LightSwitchOffIconSolid as LightSwitchOffIconSolidSharp, LightSwitchOffIconThin as LightSwitchOffIconThinSharp } from "../static/sharp/l.js";
import { LightSwitchOffIconLight as LightSwitchOffIconLightSharpDuotone, LightSwitchOffIconRegular as LightSwitchOffIconRegularSharpDuotone, LightSwitchOffIconSolid as LightSwitchOffIconSolidSharpDuotone, LightSwitchOffIconThin as LightSwitchOffIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LightSwitchOffIconLightClassic,
    "regular": LightSwitchOffIconRegularClassic,
    "solid": LightSwitchOffIconSolidClassic,
    "thin": LightSwitchOffIconThinClassic,
  },
  "duotone": {
    "default": LightSwitchOffIconDefaultDuotone,
    "light": LightSwitchOffIconLightDuotone,
    "regular": LightSwitchOffIconRegularDuotone,
    "thin": LightSwitchOffIconThinDuotone,
  },
  "sharp": {
    "light": LightSwitchOffIconLightSharp,
    "regular": LightSwitchOffIconRegularSharp,
    "solid": LightSwitchOffIconSolidSharp,
    "thin": LightSwitchOffIconThinSharp,
  },
  "sharp-duotone": {
    "light": LightSwitchOffIconLightSharpDuotone,
    "regular": LightSwitchOffIconRegularSharpDuotone,
    "solid": LightSwitchOffIconSolidSharpDuotone,
    "thin": LightSwitchOffIconThinSharpDuotone,
  },
};

export const LightSwitchOffIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
