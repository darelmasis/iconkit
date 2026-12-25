import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EyeClosedIconLight as EyeClosedIconLightClassic, EyeClosedIconRegular as EyeClosedIconRegularClassic, EyeClosedIconSolid as EyeClosedIconSolidClassic, EyeClosedIconThin as EyeClosedIconThinClassic } from "../static/classic/e.js";
import { EyeClosedIconDefault as EyeClosedIconDefaultDuotone, EyeClosedIconLight as EyeClosedIconLightDuotone, EyeClosedIconRegular as EyeClosedIconRegularDuotone, EyeClosedIconThin as EyeClosedIconThinDuotone } from "../static/duotone/e.js";
import { EyeClosedIconLight as EyeClosedIconLightSharp, EyeClosedIconRegular as EyeClosedIconRegularSharp, EyeClosedIconSolid as EyeClosedIconSolidSharp, EyeClosedIconThin as EyeClosedIconThinSharp } from "../static/sharp/e.js";
import { EyeClosedIconLight as EyeClosedIconLightSharpDuotone, EyeClosedIconRegular as EyeClosedIconRegularSharpDuotone, EyeClosedIconSolid as EyeClosedIconSolidSharpDuotone, EyeClosedIconThin as EyeClosedIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": EyeClosedIconLightClassic,
    "regular": EyeClosedIconRegularClassic,
    "solid": EyeClosedIconSolidClassic,
    "thin": EyeClosedIconThinClassic,
  },
  "duotone": {
    "default": EyeClosedIconDefaultDuotone,
    "light": EyeClosedIconLightDuotone,
    "regular": EyeClosedIconRegularDuotone,
    "thin": EyeClosedIconThinDuotone,
  },
  "sharp": {
    "light": EyeClosedIconLightSharp,
    "regular": EyeClosedIconRegularSharp,
    "solid": EyeClosedIconSolidSharp,
    "thin": EyeClosedIconThinSharp,
  },
  "sharp-duotone": {
    "light": EyeClosedIconLightSharpDuotone,
    "regular": EyeClosedIconRegularSharpDuotone,
    "solid": EyeClosedIconSolidSharpDuotone,
    "thin": EyeClosedIconThinSharpDuotone,
  },
};

export const EyeClosedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
