import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AnglesUpDownIconLight as AnglesUpDownIconLightClassic, AnglesUpDownIconRegular as AnglesUpDownIconRegularClassic, AnglesUpDownIconSolid as AnglesUpDownIconSolidClassic, AnglesUpDownIconThin as AnglesUpDownIconThinClassic } from "../static/classic/a.js";
import { AnglesUpDownIconDefault as AnglesUpDownIconDefaultDuotone, AnglesUpDownIconLight as AnglesUpDownIconLightDuotone, AnglesUpDownIconRegular as AnglesUpDownIconRegularDuotone, AnglesUpDownIconThin as AnglesUpDownIconThinDuotone } from "../static/duotone/a.js";
import { AnglesUpDownIconLight as AnglesUpDownIconLightSharp, AnglesUpDownIconRegular as AnglesUpDownIconRegularSharp, AnglesUpDownIconSolid as AnglesUpDownIconSolidSharp, AnglesUpDownIconThin as AnglesUpDownIconThinSharp } from "../static/sharp/a.js";
import { AnglesUpDownIconLight as AnglesUpDownIconLightSharpDuotone, AnglesUpDownIconRegular as AnglesUpDownIconRegularSharpDuotone, AnglesUpDownIconSolid as AnglesUpDownIconSolidSharpDuotone, AnglesUpDownIconThin as AnglesUpDownIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AnglesUpDownIconLightClassic,
    "regular": AnglesUpDownIconRegularClassic,
    "solid": AnglesUpDownIconSolidClassic,
    "thin": AnglesUpDownIconThinClassic,
  },
  "duotone": {
    "default": AnglesUpDownIconDefaultDuotone,
    "light": AnglesUpDownIconLightDuotone,
    "regular": AnglesUpDownIconRegularDuotone,
    "thin": AnglesUpDownIconThinDuotone,
  },
  "sharp": {
    "light": AnglesUpDownIconLightSharp,
    "regular": AnglesUpDownIconRegularSharp,
    "solid": AnglesUpDownIconSolidSharp,
    "thin": AnglesUpDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": AnglesUpDownIconLightSharpDuotone,
    "regular": AnglesUpDownIconRegularSharpDuotone,
    "solid": AnglesUpDownIconSolidSharpDuotone,
    "thin": AnglesUpDownIconThinSharpDuotone,
  },
};

export const AnglesUpDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
