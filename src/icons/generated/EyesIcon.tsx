import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EyesIconLight as EyesIconLightClassic, EyesIconRegular as EyesIconRegularClassic, EyesIconSolid as EyesIconSolidClassic, EyesIconThin as EyesIconThinClassic } from "../static/classic/e.js";
import { EyesIconDefault as EyesIconDefaultDuotone, EyesIconLight as EyesIconLightDuotone, EyesIconRegular as EyesIconRegularDuotone, EyesIconThin as EyesIconThinDuotone } from "../static/duotone/e.js";
import { EyesIconLight as EyesIconLightSharp, EyesIconRegular as EyesIconRegularSharp, EyesIconSolid as EyesIconSolidSharp, EyesIconThin as EyesIconThinSharp } from "../static/sharp/e.js";
import { EyesIconLight as EyesIconLightSharpDuotone, EyesIconRegular as EyesIconRegularSharpDuotone, EyesIconSolid as EyesIconSolidSharpDuotone, EyesIconThin as EyesIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": EyesIconLightClassic,
    "regular": EyesIconRegularClassic,
    "solid": EyesIconSolidClassic,
    "thin": EyesIconThinClassic,
  },
  "duotone": {
    "default": EyesIconDefaultDuotone,
    "light": EyesIconLightDuotone,
    "regular": EyesIconRegularDuotone,
    "thin": EyesIconThinDuotone,
  },
  "sharp": {
    "light": EyesIconLightSharp,
    "regular": EyesIconRegularSharp,
    "solid": EyesIconSolidSharp,
    "thin": EyesIconThinSharp,
  },
  "sharp-duotone": {
    "light": EyesIconLightSharpDuotone,
    "regular": EyesIconRegularSharpDuotone,
    "solid": EyesIconSolidSharpDuotone,
    "thin": EyesIconThinSharpDuotone,
  },
};

export const EyesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
