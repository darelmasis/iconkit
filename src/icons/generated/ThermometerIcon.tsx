import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ThermometerIconLight as ThermometerIconLightClassic, ThermometerIconRegular as ThermometerIconRegularClassic, ThermometerIconSolid as ThermometerIconSolidClassic, ThermometerIconThin as ThermometerIconThinClassic } from "../static/classic/t.js";
import { ThermometerIconDefault as ThermometerIconDefaultDuotone, ThermometerIconLight as ThermometerIconLightDuotone, ThermometerIconRegular as ThermometerIconRegularDuotone, ThermometerIconThin as ThermometerIconThinDuotone } from "../static/duotone/t.js";
import { ThermometerIconLight as ThermometerIconLightSharp, ThermometerIconRegular as ThermometerIconRegularSharp, ThermometerIconSolid as ThermometerIconSolidSharp, ThermometerIconThin as ThermometerIconThinSharp } from "../static/sharp/t.js";
import { ThermometerIconLight as ThermometerIconLightSharpDuotone, ThermometerIconRegular as ThermometerIconRegularSharpDuotone, ThermometerIconSolid as ThermometerIconSolidSharpDuotone, ThermometerIconThin as ThermometerIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ThermometerIconLightClassic,
    "regular": ThermometerIconRegularClassic,
    "solid": ThermometerIconSolidClassic,
    "thin": ThermometerIconThinClassic,
  },
  "duotone": {
    "default": ThermometerIconDefaultDuotone,
    "light": ThermometerIconLightDuotone,
    "regular": ThermometerIconRegularDuotone,
    "thin": ThermometerIconThinDuotone,
  },
  "sharp": {
    "light": ThermometerIconLightSharp,
    "regular": ThermometerIconRegularSharp,
    "solid": ThermometerIconSolidSharp,
    "thin": ThermometerIconThinSharp,
  },
  "sharp-duotone": {
    "light": ThermometerIconLightSharpDuotone,
    "regular": ThermometerIconRegularSharpDuotone,
    "solid": ThermometerIconSolidSharpDuotone,
    "thin": ThermometerIconThinSharpDuotone,
  },
};

export const ThermometerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
