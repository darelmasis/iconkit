import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AlarmSnoozeIconLight as AlarmSnoozeIconLightClassic, AlarmSnoozeIconRegular as AlarmSnoozeIconRegularClassic, AlarmSnoozeIconSolid as AlarmSnoozeIconSolidClassic, AlarmSnoozeIconThin as AlarmSnoozeIconThinClassic } from "../static/classic/a.js";
import { AlarmSnoozeIconDefault as AlarmSnoozeIconDefaultDuotone, AlarmSnoozeIconLight as AlarmSnoozeIconLightDuotone, AlarmSnoozeIconRegular as AlarmSnoozeIconRegularDuotone, AlarmSnoozeIconThin as AlarmSnoozeIconThinDuotone } from "../static/duotone/a.js";
import { AlarmSnoozeIconLight as AlarmSnoozeIconLightSharp, AlarmSnoozeIconRegular as AlarmSnoozeIconRegularSharp, AlarmSnoozeIconSolid as AlarmSnoozeIconSolidSharp, AlarmSnoozeIconThin as AlarmSnoozeIconThinSharp } from "../static/sharp/a.js";
import { AlarmSnoozeIconLight as AlarmSnoozeIconLightSharpDuotone, AlarmSnoozeIconRegular as AlarmSnoozeIconRegularSharpDuotone, AlarmSnoozeIconSolid as AlarmSnoozeIconSolidSharpDuotone, AlarmSnoozeIconThin as AlarmSnoozeIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AlarmSnoozeIconLightClassic,
    "regular": AlarmSnoozeIconRegularClassic,
    "solid": AlarmSnoozeIconSolidClassic,
    "thin": AlarmSnoozeIconThinClassic,
  },
  "duotone": {
    "default": AlarmSnoozeIconDefaultDuotone,
    "light": AlarmSnoozeIconLightDuotone,
    "regular": AlarmSnoozeIconRegularDuotone,
    "thin": AlarmSnoozeIconThinDuotone,
  },
  "sharp": {
    "light": AlarmSnoozeIconLightSharp,
    "regular": AlarmSnoozeIconRegularSharp,
    "solid": AlarmSnoozeIconSolidSharp,
    "thin": AlarmSnoozeIconThinSharp,
  },
  "sharp-duotone": {
    "light": AlarmSnoozeIconLightSharpDuotone,
    "regular": AlarmSnoozeIconRegularSharpDuotone,
    "solid": AlarmSnoozeIconSolidSharpDuotone,
    "thin": AlarmSnoozeIconThinSharpDuotone,
  },
};

export const AlarmSnoozeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
