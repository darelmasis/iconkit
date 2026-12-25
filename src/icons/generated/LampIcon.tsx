import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LampIconLight as LampIconLightClassic, LampIconRegular as LampIconRegularClassic, LampIconSolid as LampIconSolidClassic, LampIconThin as LampIconThinClassic } from "../static/classic/l.js";
import { LampIconDefault as LampIconDefaultDuotone, LampIconLight as LampIconLightDuotone, LampIconRegular as LampIconRegularDuotone, LampIconThin as LampIconThinDuotone } from "../static/duotone/l.js";
import { LampIconLight as LampIconLightSharp, LampIconRegular as LampIconRegularSharp, LampIconSolid as LampIconSolidSharp, LampIconThin as LampIconThinSharp } from "../static/sharp/l.js";
import { LampIconLight as LampIconLightSharpDuotone, LampIconRegular as LampIconRegularSharpDuotone, LampIconSolid as LampIconSolidSharpDuotone, LampIconThin as LampIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LampIconLightClassic,
    "regular": LampIconRegularClassic,
    "solid": LampIconSolidClassic,
    "thin": LampIconThinClassic,
  },
  "duotone": {
    "default": LampIconDefaultDuotone,
    "light": LampIconLightDuotone,
    "regular": LampIconRegularDuotone,
    "thin": LampIconThinDuotone,
  },
  "sharp": {
    "light": LampIconLightSharp,
    "regular": LampIconRegularSharp,
    "solid": LampIconSolidSharp,
    "thin": LampIconThinSharp,
  },
  "sharp-duotone": {
    "light": LampIconLightSharpDuotone,
    "regular": LampIconRegularSharpDuotone,
    "solid": LampIconSolidSharpDuotone,
    "thin": LampIconThinSharpDuotone,
  },
};

export const LampIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
