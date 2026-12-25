import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LightbulbExclamationOnIconLight as LightbulbExclamationOnIconLightClassic, LightbulbExclamationOnIconRegular as LightbulbExclamationOnIconRegularClassic, LightbulbExclamationOnIconSolid as LightbulbExclamationOnIconSolidClassic, LightbulbExclamationOnIconThin as LightbulbExclamationOnIconThinClassic } from "../static/classic/l.js";
import { LightbulbExclamationOnIconDefault as LightbulbExclamationOnIconDefaultDuotone, LightbulbExclamationOnIconLight as LightbulbExclamationOnIconLightDuotone, LightbulbExclamationOnIconRegular as LightbulbExclamationOnIconRegularDuotone, LightbulbExclamationOnIconThin as LightbulbExclamationOnIconThinDuotone } from "../static/duotone/l.js";
import { LightbulbExclamationOnIconLight as LightbulbExclamationOnIconLightSharp, LightbulbExclamationOnIconRegular as LightbulbExclamationOnIconRegularSharp, LightbulbExclamationOnIconSolid as LightbulbExclamationOnIconSolidSharp, LightbulbExclamationOnIconThin as LightbulbExclamationOnIconThinSharp } from "../static/sharp/l.js";
import { LightbulbExclamationOnIconLight as LightbulbExclamationOnIconLightSharpDuotone, LightbulbExclamationOnIconRegular as LightbulbExclamationOnIconRegularSharpDuotone, LightbulbExclamationOnIconSolid as LightbulbExclamationOnIconSolidSharpDuotone, LightbulbExclamationOnIconThin as LightbulbExclamationOnIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LightbulbExclamationOnIconLightClassic,
    "regular": LightbulbExclamationOnIconRegularClassic,
    "solid": LightbulbExclamationOnIconSolidClassic,
    "thin": LightbulbExclamationOnIconThinClassic,
  },
  "duotone": {
    "default": LightbulbExclamationOnIconDefaultDuotone,
    "light": LightbulbExclamationOnIconLightDuotone,
    "regular": LightbulbExclamationOnIconRegularDuotone,
    "thin": LightbulbExclamationOnIconThinDuotone,
  },
  "sharp": {
    "light": LightbulbExclamationOnIconLightSharp,
    "regular": LightbulbExclamationOnIconRegularSharp,
    "solid": LightbulbExclamationOnIconSolidSharp,
    "thin": LightbulbExclamationOnIconThinSharp,
  },
  "sharp-duotone": {
    "light": LightbulbExclamationOnIconLightSharpDuotone,
    "regular": LightbulbExclamationOnIconRegularSharpDuotone,
    "solid": LightbulbExclamationOnIconSolidSharpDuotone,
    "thin": LightbulbExclamationOnIconThinSharpDuotone,
  },
};

export const LightbulbExclamationOnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
