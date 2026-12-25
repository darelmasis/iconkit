import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LightCeilingIconLight as LightCeilingIconLightClassic, LightCeilingIconRegular as LightCeilingIconRegularClassic, LightCeilingIconSolid as LightCeilingIconSolidClassic, LightCeilingIconThin as LightCeilingIconThinClassic } from "../static/classic/l.js";
import { LightCeilingIconDefault as LightCeilingIconDefaultDuotone, LightCeilingIconLight as LightCeilingIconLightDuotone, LightCeilingIconRegular as LightCeilingIconRegularDuotone, LightCeilingIconThin as LightCeilingIconThinDuotone } from "../static/duotone/l.js";
import { LightCeilingIconLight as LightCeilingIconLightSharp, LightCeilingIconRegular as LightCeilingIconRegularSharp, LightCeilingIconSolid as LightCeilingIconSolidSharp, LightCeilingIconThin as LightCeilingIconThinSharp } from "../static/sharp/l.js";
import { LightCeilingIconLight as LightCeilingIconLightSharpDuotone, LightCeilingIconRegular as LightCeilingIconRegularSharpDuotone, LightCeilingIconSolid as LightCeilingIconSolidSharpDuotone, LightCeilingIconThin as LightCeilingIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LightCeilingIconLightClassic,
    "regular": LightCeilingIconRegularClassic,
    "solid": LightCeilingIconSolidClassic,
    "thin": LightCeilingIconThinClassic,
  },
  "duotone": {
    "default": LightCeilingIconDefaultDuotone,
    "light": LightCeilingIconLightDuotone,
    "regular": LightCeilingIconRegularDuotone,
    "thin": LightCeilingIconThinDuotone,
  },
  "sharp": {
    "light": LightCeilingIconLightSharp,
    "regular": LightCeilingIconRegularSharp,
    "solid": LightCeilingIconSolidSharp,
    "thin": LightCeilingIconThinSharp,
  },
  "sharp-duotone": {
    "light": LightCeilingIconLightSharpDuotone,
    "regular": LightCeilingIconRegularSharpDuotone,
    "solid": LightCeilingIconSolidSharpDuotone,
    "thin": LightCeilingIconThinSharpDuotone,
  },
};

export const LightCeilingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
