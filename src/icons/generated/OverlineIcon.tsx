import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { OverlineIconLight as OverlineIconLightClassic, OverlineIconRegular as OverlineIconRegularClassic, OverlineIconSolid as OverlineIconSolidClassic, OverlineIconThin as OverlineIconThinClassic } from "../static/classic/o.js";
import { OverlineIconDefault as OverlineIconDefaultDuotone, OverlineIconLight as OverlineIconLightDuotone, OverlineIconRegular as OverlineIconRegularDuotone, OverlineIconThin as OverlineIconThinDuotone } from "../static/duotone/o.js";
import { OverlineIconLight as OverlineIconLightSharp, OverlineIconRegular as OverlineIconRegularSharp, OverlineIconSolid as OverlineIconSolidSharp, OverlineIconThin as OverlineIconThinSharp } from "../static/sharp/o.js";
import { OverlineIconLight as OverlineIconLightSharpDuotone, OverlineIconRegular as OverlineIconRegularSharpDuotone, OverlineIconSolid as OverlineIconSolidSharpDuotone, OverlineIconThin as OverlineIconThinSharpDuotone } from "../static/sharp-duotone/o.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": OverlineIconLightClassic,
    "regular": OverlineIconRegularClassic,
    "solid": OverlineIconSolidClassic,
    "thin": OverlineIconThinClassic,
  },
  "duotone": {
    "default": OverlineIconDefaultDuotone,
    "light": OverlineIconLightDuotone,
    "regular": OverlineIconRegularDuotone,
    "thin": OverlineIconThinDuotone,
  },
  "sharp": {
    "light": OverlineIconLightSharp,
    "regular": OverlineIconRegularSharp,
    "solid": OverlineIconSolidSharp,
    "thin": OverlineIconThinSharp,
  },
  "sharp-duotone": {
    "light": OverlineIconLightSharpDuotone,
    "regular": OverlineIconRegularSharpDuotone,
    "solid": OverlineIconSolidSharpDuotone,
    "thin": OverlineIconThinSharpDuotone,
  },
};

export const OverlineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
