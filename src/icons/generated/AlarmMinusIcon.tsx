import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AlarmMinusIconLight as AlarmMinusIconLightClassic, AlarmMinusIconRegular as AlarmMinusIconRegularClassic, AlarmMinusIconSolid as AlarmMinusIconSolidClassic, AlarmMinusIconThin as AlarmMinusIconThinClassic } from "../static/classic/a.js";
import { AlarmMinusIconDefault as AlarmMinusIconDefaultDuotone, AlarmMinusIconLight as AlarmMinusIconLightDuotone, AlarmMinusIconRegular as AlarmMinusIconRegularDuotone, AlarmMinusIconThin as AlarmMinusIconThinDuotone } from "../static/duotone/a.js";
import { AlarmMinusIconLight as AlarmMinusIconLightSharp, AlarmMinusIconRegular as AlarmMinusIconRegularSharp, AlarmMinusIconSolid as AlarmMinusIconSolidSharp, AlarmMinusIconThin as AlarmMinusIconThinSharp } from "../static/sharp/a.js";
import { AlarmMinusIconLight as AlarmMinusIconLightSharpDuotone, AlarmMinusIconRegular as AlarmMinusIconRegularSharpDuotone, AlarmMinusIconSolid as AlarmMinusIconSolidSharpDuotone, AlarmMinusIconThin as AlarmMinusIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AlarmMinusIconLightClassic,
    "regular": AlarmMinusIconRegularClassic,
    "solid": AlarmMinusIconSolidClassic,
    "thin": AlarmMinusIconThinClassic,
  },
  "duotone": {
    "default": AlarmMinusIconDefaultDuotone,
    "light": AlarmMinusIconLightDuotone,
    "regular": AlarmMinusIconRegularDuotone,
    "thin": AlarmMinusIconThinDuotone,
  },
  "sharp": {
    "light": AlarmMinusIconLightSharp,
    "regular": AlarmMinusIconRegularSharp,
    "solid": AlarmMinusIconSolidSharp,
    "thin": AlarmMinusIconThinSharp,
  },
  "sharp-duotone": {
    "light": AlarmMinusIconLightSharpDuotone,
    "regular": AlarmMinusIconRegularSharpDuotone,
    "solid": AlarmMinusIconSolidSharpDuotone,
    "thin": AlarmMinusIconThinSharpDuotone,
  },
};

export const AlarmMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
