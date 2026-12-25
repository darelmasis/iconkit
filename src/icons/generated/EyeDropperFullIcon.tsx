import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EyeDropperFullIconLight as EyeDropperFullIconLightClassic, EyeDropperFullIconRegular as EyeDropperFullIconRegularClassic, EyeDropperFullIconSolid as EyeDropperFullIconSolidClassic, EyeDropperFullIconThin as EyeDropperFullIconThinClassic } from "../static/classic/e.js";
import { EyeDropperFullIconDefault as EyeDropperFullIconDefaultDuotone, EyeDropperFullIconLight as EyeDropperFullIconLightDuotone, EyeDropperFullIconRegular as EyeDropperFullIconRegularDuotone, EyeDropperFullIconThin as EyeDropperFullIconThinDuotone } from "../static/duotone/e.js";
import { EyeDropperFullIconLight as EyeDropperFullIconLightSharp, EyeDropperFullIconRegular as EyeDropperFullIconRegularSharp, EyeDropperFullIconSolid as EyeDropperFullIconSolidSharp, EyeDropperFullIconThin as EyeDropperFullIconThinSharp } from "../static/sharp/e.js";
import { EyeDropperFullIconLight as EyeDropperFullIconLightSharpDuotone, EyeDropperFullIconRegular as EyeDropperFullIconRegularSharpDuotone, EyeDropperFullIconSolid as EyeDropperFullIconSolidSharpDuotone, EyeDropperFullIconThin as EyeDropperFullIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": EyeDropperFullIconLightClassic,
    "regular": EyeDropperFullIconRegularClassic,
    "solid": EyeDropperFullIconSolidClassic,
    "thin": EyeDropperFullIconThinClassic,
  },
  "duotone": {
    "default": EyeDropperFullIconDefaultDuotone,
    "light": EyeDropperFullIconLightDuotone,
    "regular": EyeDropperFullIconRegularDuotone,
    "thin": EyeDropperFullIconThinDuotone,
  },
  "sharp": {
    "light": EyeDropperFullIconLightSharp,
    "regular": EyeDropperFullIconRegularSharp,
    "solid": EyeDropperFullIconSolidSharp,
    "thin": EyeDropperFullIconThinSharp,
  },
  "sharp-duotone": {
    "light": EyeDropperFullIconLightSharpDuotone,
    "regular": EyeDropperFullIconRegularSharpDuotone,
    "solid": EyeDropperFullIconSolidSharpDuotone,
    "thin": EyeDropperFullIconThinSharpDuotone,
  },
};

export const EyeDropperFullIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
