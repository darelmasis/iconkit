import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AlarmPlusIconLight as AlarmPlusIconLightClassic, AlarmPlusIconRegular as AlarmPlusIconRegularClassic, AlarmPlusIconSolid as AlarmPlusIconSolidClassic, AlarmPlusIconThin as AlarmPlusIconThinClassic } from "../static/classic/a.js";
import { AlarmPlusIconDefault as AlarmPlusIconDefaultDuotone, AlarmPlusIconLight as AlarmPlusIconLightDuotone, AlarmPlusIconRegular as AlarmPlusIconRegularDuotone, AlarmPlusIconThin as AlarmPlusIconThinDuotone } from "../static/duotone/a.js";
import { AlarmPlusIconLight as AlarmPlusIconLightSharp, AlarmPlusIconRegular as AlarmPlusIconRegularSharp, AlarmPlusIconSolid as AlarmPlusIconSolidSharp, AlarmPlusIconThin as AlarmPlusIconThinSharp } from "../static/sharp/a.js";
import { AlarmPlusIconLight as AlarmPlusIconLightSharpDuotone, AlarmPlusIconRegular as AlarmPlusIconRegularSharpDuotone, AlarmPlusIconSolid as AlarmPlusIconSolidSharpDuotone, AlarmPlusIconThin as AlarmPlusIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AlarmPlusIconLightClassic,
    "regular": AlarmPlusIconRegularClassic,
    "solid": AlarmPlusIconSolidClassic,
    "thin": AlarmPlusIconThinClassic,
  },
  "duotone": {
    "default": AlarmPlusIconDefaultDuotone,
    "light": AlarmPlusIconLightDuotone,
    "regular": AlarmPlusIconRegularDuotone,
    "thin": AlarmPlusIconThinDuotone,
  },
  "sharp": {
    "light": AlarmPlusIconLightSharp,
    "regular": AlarmPlusIconRegularSharp,
    "solid": AlarmPlusIconSolidSharp,
    "thin": AlarmPlusIconThinSharp,
  },
  "sharp-duotone": {
    "light": AlarmPlusIconLightSharpDuotone,
    "regular": AlarmPlusIconRegularSharpDuotone,
    "solid": AlarmPlusIconSolidSharpDuotone,
    "thin": AlarmPlusIconThinSharpDuotone,
  },
};

export const AlarmPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
