import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LightbulbMessageIconLight as LightbulbMessageIconLightClassic, LightbulbMessageIconRegular as LightbulbMessageIconRegularClassic, LightbulbMessageIconSolid as LightbulbMessageIconSolidClassic, LightbulbMessageIconThin as LightbulbMessageIconThinClassic } from "../static/classic/l.js";
import { LightbulbMessageIconDefault as LightbulbMessageIconDefaultDuotone, LightbulbMessageIconLight as LightbulbMessageIconLightDuotone, LightbulbMessageIconRegular as LightbulbMessageIconRegularDuotone, LightbulbMessageIconThin as LightbulbMessageIconThinDuotone } from "../static/duotone/l.js";
import { LightbulbMessageIconLight as LightbulbMessageIconLightSharp, LightbulbMessageIconRegular as LightbulbMessageIconRegularSharp, LightbulbMessageIconSolid as LightbulbMessageIconSolidSharp, LightbulbMessageIconThin as LightbulbMessageIconThinSharp } from "../static/sharp/l.js";
import { LightbulbMessageIconLight as LightbulbMessageIconLightSharpDuotone, LightbulbMessageIconRegular as LightbulbMessageIconRegularSharpDuotone, LightbulbMessageIconSolid as LightbulbMessageIconSolidSharpDuotone, LightbulbMessageIconThin as LightbulbMessageIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LightbulbMessageIconLightClassic,
    "regular": LightbulbMessageIconRegularClassic,
    "solid": LightbulbMessageIconSolidClassic,
    "thin": LightbulbMessageIconThinClassic,
  },
  "duotone": {
    "default": LightbulbMessageIconDefaultDuotone,
    "light": LightbulbMessageIconLightDuotone,
    "regular": LightbulbMessageIconRegularDuotone,
    "thin": LightbulbMessageIconThinDuotone,
  },
  "sharp": {
    "light": LightbulbMessageIconLightSharp,
    "regular": LightbulbMessageIconRegularSharp,
    "solid": LightbulbMessageIconSolidSharp,
    "thin": LightbulbMessageIconThinSharp,
  },
  "sharp-duotone": {
    "light": LightbulbMessageIconLightSharpDuotone,
    "regular": LightbulbMessageIconRegularSharpDuotone,
    "solid": LightbulbMessageIconSolidSharpDuotone,
    "thin": LightbulbMessageIconThinSharpDuotone,
  },
};

export const LightbulbMessageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
