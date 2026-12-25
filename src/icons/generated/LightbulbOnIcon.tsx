import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LightbulbOnIconLight as LightbulbOnIconLightClassic, LightbulbOnIconRegular as LightbulbOnIconRegularClassic, LightbulbOnIconSolid as LightbulbOnIconSolidClassic, LightbulbOnIconThin as LightbulbOnIconThinClassic } from "../static/classic/l.js";
import { LightbulbOnIconDefault as LightbulbOnIconDefaultDuotone, LightbulbOnIconLight as LightbulbOnIconLightDuotone, LightbulbOnIconRegular as LightbulbOnIconRegularDuotone, LightbulbOnIconThin as LightbulbOnIconThinDuotone } from "../static/duotone/l.js";
import { LightbulbOnIconLight as LightbulbOnIconLightSharp, LightbulbOnIconRegular as LightbulbOnIconRegularSharp, LightbulbOnIconSolid as LightbulbOnIconSolidSharp, LightbulbOnIconThin as LightbulbOnIconThinSharp } from "../static/sharp/l.js";
import { LightbulbOnIconLight as LightbulbOnIconLightSharpDuotone, LightbulbOnIconRegular as LightbulbOnIconRegularSharpDuotone, LightbulbOnIconSolid as LightbulbOnIconSolidSharpDuotone, LightbulbOnIconThin as LightbulbOnIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LightbulbOnIconLightClassic,
    "regular": LightbulbOnIconRegularClassic,
    "solid": LightbulbOnIconSolidClassic,
    "thin": LightbulbOnIconThinClassic,
  },
  "duotone": {
    "default": LightbulbOnIconDefaultDuotone,
    "light": LightbulbOnIconLightDuotone,
    "regular": LightbulbOnIconRegularDuotone,
    "thin": LightbulbOnIconThinDuotone,
  },
  "sharp": {
    "light": LightbulbOnIconLightSharp,
    "regular": LightbulbOnIconRegularSharp,
    "solid": LightbulbOnIconSolidSharp,
    "thin": LightbulbOnIconThinSharp,
  },
  "sharp-duotone": {
    "light": LightbulbOnIconLightSharpDuotone,
    "regular": LightbulbOnIconRegularSharpDuotone,
    "solid": LightbulbOnIconSolidSharpDuotone,
    "thin": LightbulbOnIconThinSharpDuotone,
  },
};

export const LightbulbOnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
