import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EyeEvilIconLight as EyeEvilIconLightClassic, EyeEvilIconRegular as EyeEvilIconRegularClassic, EyeEvilIconSolid as EyeEvilIconSolidClassic, EyeEvilIconThin as EyeEvilIconThinClassic } from "../static/classic/e.js";
import { EyeEvilIconDefault as EyeEvilIconDefaultDuotone, EyeEvilIconLight as EyeEvilIconLightDuotone, EyeEvilIconRegular as EyeEvilIconRegularDuotone, EyeEvilIconThin as EyeEvilIconThinDuotone } from "../static/duotone/e.js";
import { EyeEvilIconLight as EyeEvilIconLightSharp, EyeEvilIconRegular as EyeEvilIconRegularSharp, EyeEvilIconSolid as EyeEvilIconSolidSharp, EyeEvilIconThin as EyeEvilIconThinSharp } from "../static/sharp/e.js";
import { EyeEvilIconLight as EyeEvilIconLightSharpDuotone, EyeEvilIconRegular as EyeEvilIconRegularSharpDuotone, EyeEvilIconSolid as EyeEvilIconSolidSharpDuotone, EyeEvilIconThin as EyeEvilIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": EyeEvilIconLightClassic,
    "regular": EyeEvilIconRegularClassic,
    "solid": EyeEvilIconSolidClassic,
    "thin": EyeEvilIconThinClassic,
  },
  "duotone": {
    "default": EyeEvilIconDefaultDuotone,
    "light": EyeEvilIconLightDuotone,
    "regular": EyeEvilIconRegularDuotone,
    "thin": EyeEvilIconThinDuotone,
  },
  "sharp": {
    "light": EyeEvilIconLightSharp,
    "regular": EyeEvilIconRegularSharp,
    "solid": EyeEvilIconSolidSharp,
    "thin": EyeEvilIconThinSharp,
  },
  "sharp-duotone": {
    "light": EyeEvilIconLightSharpDuotone,
    "regular": EyeEvilIconRegularSharpDuotone,
    "solid": EyeEvilIconSolidSharpDuotone,
    "thin": EyeEvilIconThinSharpDuotone,
  },
};

export const EyeEvilIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
