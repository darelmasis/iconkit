import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LightSwitchOnIconLight as LightSwitchOnIconLightClassic, LightSwitchOnIconRegular as LightSwitchOnIconRegularClassic, LightSwitchOnIconSolid as LightSwitchOnIconSolidClassic, LightSwitchOnIconThin as LightSwitchOnIconThinClassic } from "../static/classic/l.js";
import { LightSwitchOnIconDefault as LightSwitchOnIconDefaultDuotone, LightSwitchOnIconLight as LightSwitchOnIconLightDuotone, LightSwitchOnIconRegular as LightSwitchOnIconRegularDuotone, LightSwitchOnIconThin as LightSwitchOnIconThinDuotone } from "../static/duotone/l.js";
import { LightSwitchOnIconLight as LightSwitchOnIconLightSharp, LightSwitchOnIconRegular as LightSwitchOnIconRegularSharp, LightSwitchOnIconSolid as LightSwitchOnIconSolidSharp, LightSwitchOnIconThin as LightSwitchOnIconThinSharp } from "../static/sharp/l.js";
import { LightSwitchOnIconLight as LightSwitchOnIconLightSharpDuotone, LightSwitchOnIconRegular as LightSwitchOnIconRegularSharpDuotone, LightSwitchOnIconSolid as LightSwitchOnIconSolidSharpDuotone, LightSwitchOnIconThin as LightSwitchOnIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LightSwitchOnIconLightClassic,
    "regular": LightSwitchOnIconRegularClassic,
    "solid": LightSwitchOnIconSolidClassic,
    "thin": LightSwitchOnIconThinClassic,
  },
  "duotone": {
    "default": LightSwitchOnIconDefaultDuotone,
    "light": LightSwitchOnIconLightDuotone,
    "regular": LightSwitchOnIconRegularDuotone,
    "thin": LightSwitchOnIconThinDuotone,
  },
  "sharp": {
    "light": LightSwitchOnIconLightSharp,
    "regular": LightSwitchOnIconRegularSharp,
    "solid": LightSwitchOnIconSolidSharp,
    "thin": LightSwitchOnIconThinSharp,
  },
  "sharp-duotone": {
    "light": LightSwitchOnIconLightSharpDuotone,
    "regular": LightSwitchOnIconRegularSharpDuotone,
    "solid": LightSwitchOnIconSolidSharpDuotone,
    "thin": LightSwitchOnIconThinSharpDuotone,
  },
};

export const LightSwitchOnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
