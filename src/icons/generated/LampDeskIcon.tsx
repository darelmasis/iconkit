import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LampDeskIconLight as LampDeskIconLightClassic, LampDeskIconRegular as LampDeskIconRegularClassic, LampDeskIconSolid as LampDeskIconSolidClassic, LampDeskIconThin as LampDeskIconThinClassic } from "../static/classic/l.js";
import { LampDeskIconDefault as LampDeskIconDefaultDuotone, LampDeskIconLight as LampDeskIconLightDuotone, LampDeskIconRegular as LampDeskIconRegularDuotone, LampDeskIconThin as LampDeskIconThinDuotone } from "../static/duotone/l.js";
import { LampDeskIconLight as LampDeskIconLightSharp, LampDeskIconRegular as LampDeskIconRegularSharp, LampDeskIconSolid as LampDeskIconSolidSharp, LampDeskIconThin as LampDeskIconThinSharp } from "../static/sharp/l.js";
import { LampDeskIconLight as LampDeskIconLightSharpDuotone, LampDeskIconRegular as LampDeskIconRegularSharpDuotone, LampDeskIconSolid as LampDeskIconSolidSharpDuotone, LampDeskIconThin as LampDeskIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LampDeskIconLightClassic,
    "regular": LampDeskIconRegularClassic,
    "solid": LampDeskIconSolidClassic,
    "thin": LampDeskIconThinClassic,
  },
  "duotone": {
    "default": LampDeskIconDefaultDuotone,
    "light": LampDeskIconLightDuotone,
    "regular": LampDeskIconRegularDuotone,
    "thin": LampDeskIconThinDuotone,
  },
  "sharp": {
    "light": LampDeskIconLightSharp,
    "regular": LampDeskIconRegularSharp,
    "solid": LampDeskIconSolidSharp,
    "thin": LampDeskIconThinSharp,
  },
  "sharp-duotone": {
    "light": LampDeskIconLightSharpDuotone,
    "regular": LampDeskIconRegularSharpDuotone,
    "solid": LampDeskIconSolidSharpDuotone,
    "thin": LampDeskIconThinSharpDuotone,
  },
};

export const LampDeskIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
