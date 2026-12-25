import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LightbulbExclamationIconLight as LightbulbExclamationIconLightClassic, LightbulbExclamationIconRegular as LightbulbExclamationIconRegularClassic, LightbulbExclamationIconSolid as LightbulbExclamationIconSolidClassic, LightbulbExclamationIconThin as LightbulbExclamationIconThinClassic } from "../static/classic/l.js";
import { LightbulbExclamationIconDefault as LightbulbExclamationIconDefaultDuotone, LightbulbExclamationIconLight as LightbulbExclamationIconLightDuotone, LightbulbExclamationIconRegular as LightbulbExclamationIconRegularDuotone, LightbulbExclamationIconThin as LightbulbExclamationIconThinDuotone } from "../static/duotone/l.js";
import { LightbulbExclamationIconLight as LightbulbExclamationIconLightSharp, LightbulbExclamationIconRegular as LightbulbExclamationIconRegularSharp, LightbulbExclamationIconSolid as LightbulbExclamationIconSolidSharp, LightbulbExclamationIconThin as LightbulbExclamationIconThinSharp } from "../static/sharp/l.js";
import { LightbulbExclamationIconLight as LightbulbExclamationIconLightSharpDuotone, LightbulbExclamationIconRegular as LightbulbExclamationIconRegularSharpDuotone, LightbulbExclamationIconSolid as LightbulbExclamationIconSolidSharpDuotone, LightbulbExclamationIconThin as LightbulbExclamationIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LightbulbExclamationIconLightClassic,
    "regular": LightbulbExclamationIconRegularClassic,
    "solid": LightbulbExclamationIconSolidClassic,
    "thin": LightbulbExclamationIconThinClassic,
  },
  "duotone": {
    "default": LightbulbExclamationIconDefaultDuotone,
    "light": LightbulbExclamationIconLightDuotone,
    "regular": LightbulbExclamationIconRegularDuotone,
    "thin": LightbulbExclamationIconThinDuotone,
  },
  "sharp": {
    "light": LightbulbExclamationIconLightSharp,
    "regular": LightbulbExclamationIconRegularSharp,
    "solid": LightbulbExclamationIconSolidSharp,
    "thin": LightbulbExclamationIconThinSharp,
  },
  "sharp-duotone": {
    "light": LightbulbExclamationIconLightSharpDuotone,
    "regular": LightbulbExclamationIconRegularSharpDuotone,
    "solid": LightbulbExclamationIconSolidSharpDuotone,
    "thin": LightbulbExclamationIconThinSharpDuotone,
  },
};

export const LightbulbExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
