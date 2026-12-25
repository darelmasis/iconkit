import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LightSwitchIconLight as LightSwitchIconLightClassic, LightSwitchIconRegular as LightSwitchIconRegularClassic, LightSwitchIconSolid as LightSwitchIconSolidClassic, LightSwitchIconThin as LightSwitchIconThinClassic } from "../static/classic/l.js";
import { LightSwitchIconDefault as LightSwitchIconDefaultDuotone, LightSwitchIconLight as LightSwitchIconLightDuotone, LightSwitchIconRegular as LightSwitchIconRegularDuotone, LightSwitchIconThin as LightSwitchIconThinDuotone } from "../static/duotone/l.js";
import { LightSwitchIconLight as LightSwitchIconLightSharp, LightSwitchIconRegular as LightSwitchIconRegularSharp, LightSwitchIconSolid as LightSwitchIconSolidSharp, LightSwitchIconThin as LightSwitchIconThinSharp } from "../static/sharp/l.js";
import { LightSwitchIconLight as LightSwitchIconLightSharpDuotone, LightSwitchIconRegular as LightSwitchIconRegularSharpDuotone, LightSwitchIconSolid as LightSwitchIconSolidSharpDuotone, LightSwitchIconThin as LightSwitchIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LightSwitchIconLightClassic,
    "regular": LightSwitchIconRegularClassic,
    "solid": LightSwitchIconSolidClassic,
    "thin": LightSwitchIconThinClassic,
  },
  "duotone": {
    "default": LightSwitchIconDefaultDuotone,
    "light": LightSwitchIconLightDuotone,
    "regular": LightSwitchIconRegularDuotone,
    "thin": LightSwitchIconThinDuotone,
  },
  "sharp": {
    "light": LightSwitchIconLightSharp,
    "regular": LightSwitchIconRegularSharp,
    "solid": LightSwitchIconSolidSharp,
    "thin": LightSwitchIconThinSharp,
  },
  "sharp-duotone": {
    "light": LightSwitchIconLightSharpDuotone,
    "regular": LightSwitchIconRegularSharpDuotone,
    "solid": LightSwitchIconSolidSharpDuotone,
    "thin": LightSwitchIconThinSharpDuotone,
  },
};

export const LightSwitchIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
