import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LightbulbCflOnIconLight as LightbulbCflOnIconLightClassic, LightbulbCflOnIconRegular as LightbulbCflOnIconRegularClassic, LightbulbCflOnIconSolid as LightbulbCflOnIconSolidClassic, LightbulbCflOnIconThin as LightbulbCflOnIconThinClassic } from "../static/classic/l.js";
import { LightbulbCflOnIconDefault as LightbulbCflOnIconDefaultDuotone, LightbulbCflOnIconLight as LightbulbCflOnIconLightDuotone, LightbulbCflOnIconRegular as LightbulbCflOnIconRegularDuotone, LightbulbCflOnIconThin as LightbulbCflOnIconThinDuotone } from "../static/duotone/l.js";
import { LightbulbCflOnIconLight as LightbulbCflOnIconLightSharp, LightbulbCflOnIconRegular as LightbulbCflOnIconRegularSharp, LightbulbCflOnIconSolid as LightbulbCflOnIconSolidSharp, LightbulbCflOnIconThin as LightbulbCflOnIconThinSharp } from "../static/sharp/l.js";
import { LightbulbCflOnIconLight as LightbulbCflOnIconLightSharpDuotone, LightbulbCflOnIconRegular as LightbulbCflOnIconRegularSharpDuotone, LightbulbCflOnIconSolid as LightbulbCflOnIconSolidSharpDuotone, LightbulbCflOnIconThin as LightbulbCflOnIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LightbulbCflOnIconLightClassic,
    "regular": LightbulbCflOnIconRegularClassic,
    "solid": LightbulbCflOnIconSolidClassic,
    "thin": LightbulbCflOnIconThinClassic,
  },
  "duotone": {
    "default": LightbulbCflOnIconDefaultDuotone,
    "light": LightbulbCflOnIconLightDuotone,
    "regular": LightbulbCflOnIconRegularDuotone,
    "thin": LightbulbCflOnIconThinDuotone,
  },
  "sharp": {
    "light": LightbulbCflOnIconLightSharp,
    "regular": LightbulbCflOnIconRegularSharp,
    "solid": LightbulbCflOnIconSolidSharp,
    "thin": LightbulbCflOnIconThinSharp,
  },
  "sharp-duotone": {
    "light": LightbulbCflOnIconLightSharpDuotone,
    "regular": LightbulbCflOnIconRegularSharpDuotone,
    "solid": LightbulbCflOnIconSolidSharpDuotone,
    "thin": LightbulbCflOnIconThinSharpDuotone,
  },
};

export const LightbulbCflOnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
