import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LightbulbDollarIconLight as LightbulbDollarIconLightClassic, LightbulbDollarIconRegular as LightbulbDollarIconRegularClassic, LightbulbDollarIconSolid as LightbulbDollarIconSolidClassic, LightbulbDollarIconThin as LightbulbDollarIconThinClassic } from "../static/classic/l.js";
import { LightbulbDollarIconDefault as LightbulbDollarIconDefaultDuotone, LightbulbDollarIconLight as LightbulbDollarIconLightDuotone, LightbulbDollarIconRegular as LightbulbDollarIconRegularDuotone, LightbulbDollarIconThin as LightbulbDollarIconThinDuotone } from "../static/duotone/l.js";
import { LightbulbDollarIconLight as LightbulbDollarIconLightSharp, LightbulbDollarIconRegular as LightbulbDollarIconRegularSharp, LightbulbDollarIconSolid as LightbulbDollarIconSolidSharp, LightbulbDollarIconThin as LightbulbDollarIconThinSharp } from "../static/sharp/l.js";
import { LightbulbDollarIconLight as LightbulbDollarIconLightSharpDuotone, LightbulbDollarIconRegular as LightbulbDollarIconRegularSharpDuotone, LightbulbDollarIconSolid as LightbulbDollarIconSolidSharpDuotone, LightbulbDollarIconThin as LightbulbDollarIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LightbulbDollarIconLightClassic,
    "regular": LightbulbDollarIconRegularClassic,
    "solid": LightbulbDollarIconSolidClassic,
    "thin": LightbulbDollarIconThinClassic,
  },
  "duotone": {
    "default": LightbulbDollarIconDefaultDuotone,
    "light": LightbulbDollarIconLightDuotone,
    "regular": LightbulbDollarIconRegularDuotone,
    "thin": LightbulbDollarIconThinDuotone,
  },
  "sharp": {
    "light": LightbulbDollarIconLightSharp,
    "regular": LightbulbDollarIconRegularSharp,
    "solid": LightbulbDollarIconSolidSharp,
    "thin": LightbulbDollarIconThinSharp,
  },
  "sharp-duotone": {
    "light": LightbulbDollarIconLightSharpDuotone,
    "regular": LightbulbDollarIconRegularSharpDuotone,
    "solid": LightbulbDollarIconSolidSharpDuotone,
    "thin": LightbulbDollarIconThinSharpDuotone,
  },
};

export const LightbulbDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
