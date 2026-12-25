import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AlarmExclamationIconLight as AlarmExclamationIconLightClassic, AlarmExclamationIconRegular as AlarmExclamationIconRegularClassic, AlarmExclamationIconSolid as AlarmExclamationIconSolidClassic, AlarmExclamationIconThin as AlarmExclamationIconThinClassic } from "../static/classic/a.js";
import { AlarmExclamationIconDefault as AlarmExclamationIconDefaultDuotone, AlarmExclamationIconLight as AlarmExclamationIconLightDuotone, AlarmExclamationIconRegular as AlarmExclamationIconRegularDuotone, AlarmExclamationIconThin as AlarmExclamationIconThinDuotone } from "../static/duotone/a.js";
import { AlarmExclamationIconLight as AlarmExclamationIconLightSharp, AlarmExclamationIconRegular as AlarmExclamationIconRegularSharp, AlarmExclamationIconSolid as AlarmExclamationIconSolidSharp, AlarmExclamationIconThin as AlarmExclamationIconThinSharp } from "../static/sharp/a.js";
import { AlarmExclamationIconLight as AlarmExclamationIconLightSharpDuotone, AlarmExclamationIconRegular as AlarmExclamationIconRegularSharpDuotone, AlarmExclamationIconSolid as AlarmExclamationIconSolidSharpDuotone, AlarmExclamationIconThin as AlarmExclamationIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AlarmExclamationIconLightClassic,
    "regular": AlarmExclamationIconRegularClassic,
    "solid": AlarmExclamationIconSolidClassic,
    "thin": AlarmExclamationIconThinClassic,
  },
  "duotone": {
    "default": AlarmExclamationIconDefaultDuotone,
    "light": AlarmExclamationIconLightDuotone,
    "regular": AlarmExclamationIconRegularDuotone,
    "thin": AlarmExclamationIconThinDuotone,
  },
  "sharp": {
    "light": AlarmExclamationIconLightSharp,
    "regular": AlarmExclamationIconRegularSharp,
    "solid": AlarmExclamationIconSolidSharp,
    "thin": AlarmExclamationIconThinSharp,
  },
  "sharp-duotone": {
    "light": AlarmExclamationIconLightSharpDuotone,
    "regular": AlarmExclamationIconRegularSharpDuotone,
    "solid": AlarmExclamationIconSolidSharpDuotone,
    "thin": AlarmExclamationIconThinSharpDuotone,
  },
};

export const AlarmExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
