import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LightbulbCflIconLight as LightbulbCflIconLightClassic, LightbulbCflIconRegular as LightbulbCflIconRegularClassic, LightbulbCflIconSolid as LightbulbCflIconSolidClassic, LightbulbCflIconThin as LightbulbCflIconThinClassic } from "../static/classic/l.js";
import { LightbulbCflIconDefault as LightbulbCflIconDefaultDuotone, LightbulbCflIconLight as LightbulbCflIconLightDuotone, LightbulbCflIconRegular as LightbulbCflIconRegularDuotone, LightbulbCflIconThin as LightbulbCflIconThinDuotone } from "../static/duotone/l.js";
import { LightbulbCflIconLight as LightbulbCflIconLightSharp, LightbulbCflIconRegular as LightbulbCflIconRegularSharp, LightbulbCflIconSolid as LightbulbCflIconSolidSharp, LightbulbCflIconThin as LightbulbCflIconThinSharp } from "../static/sharp/l.js";
import { LightbulbCflIconLight as LightbulbCflIconLightSharpDuotone, LightbulbCflIconRegular as LightbulbCflIconRegularSharpDuotone, LightbulbCflIconSolid as LightbulbCflIconSolidSharpDuotone, LightbulbCflIconThin as LightbulbCflIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LightbulbCflIconLightClassic,
    "regular": LightbulbCflIconRegularClassic,
    "solid": LightbulbCflIconSolidClassic,
    "thin": LightbulbCflIconThinClassic,
  },
  "duotone": {
    "default": LightbulbCflIconDefaultDuotone,
    "light": LightbulbCflIconLightDuotone,
    "regular": LightbulbCflIconRegularDuotone,
    "thin": LightbulbCflIconThinDuotone,
  },
  "sharp": {
    "light": LightbulbCflIconLightSharp,
    "regular": LightbulbCflIconRegularSharp,
    "solid": LightbulbCflIconSolidSharp,
    "thin": LightbulbCflIconThinSharp,
  },
  "sharp-duotone": {
    "light": LightbulbCflIconLightSharpDuotone,
    "regular": LightbulbCflIconRegularSharpDuotone,
    "solid": LightbulbCflIconSolidSharpDuotone,
    "thin": LightbulbCflIconThinSharpDuotone,
  },
};

export const LightbulbCflIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
