import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LightbulbGearIconLight as LightbulbGearIconLightClassic, LightbulbGearIconRegular as LightbulbGearIconRegularClassic, LightbulbGearIconSolid as LightbulbGearIconSolidClassic, LightbulbGearIconThin as LightbulbGearIconThinClassic } from "../static/classic/l.js";
import { LightbulbGearIconDefault as LightbulbGearIconDefaultDuotone, LightbulbGearIconLight as LightbulbGearIconLightDuotone, LightbulbGearIconRegular as LightbulbGearIconRegularDuotone, LightbulbGearIconThin as LightbulbGearIconThinDuotone } from "../static/duotone/l.js";
import { LightbulbGearIconLight as LightbulbGearIconLightSharp, LightbulbGearIconRegular as LightbulbGearIconRegularSharp, LightbulbGearIconSolid as LightbulbGearIconSolidSharp, LightbulbGearIconThin as LightbulbGearIconThinSharp } from "../static/sharp/l.js";
import { LightbulbGearIconLight as LightbulbGearIconLightSharpDuotone, LightbulbGearIconRegular as LightbulbGearIconRegularSharpDuotone, LightbulbGearIconSolid as LightbulbGearIconSolidSharpDuotone, LightbulbGearIconThin as LightbulbGearIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LightbulbGearIconLightClassic,
    "regular": LightbulbGearIconRegularClassic,
    "solid": LightbulbGearIconSolidClassic,
    "thin": LightbulbGearIconThinClassic,
  },
  "duotone": {
    "default": LightbulbGearIconDefaultDuotone,
    "light": LightbulbGearIconLightDuotone,
    "regular": LightbulbGearIconRegularDuotone,
    "thin": LightbulbGearIconThinDuotone,
  },
  "sharp": {
    "light": LightbulbGearIconLightSharp,
    "regular": LightbulbGearIconRegularSharp,
    "solid": LightbulbGearIconSolidSharp,
    "thin": LightbulbGearIconThinSharp,
  },
  "sharp-duotone": {
    "light": LightbulbGearIconLightSharpDuotone,
    "regular": LightbulbGearIconRegularSharpDuotone,
    "solid": LightbulbGearIconSolidSharpDuotone,
    "thin": LightbulbGearIconThinSharpDuotone,
  },
};

export const LightbulbGearIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
