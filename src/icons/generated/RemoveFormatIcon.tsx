import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RemoveFormatIconLight as RemoveFormatIconLightClassic, RemoveFormatIconRegular as RemoveFormatIconRegularClassic, RemoveFormatIconSolid as RemoveFormatIconSolidClassic, RemoveFormatIconThin as RemoveFormatIconThinClassic } from "../static/classic/r.js";
import { RemoveFormatIconDefault as RemoveFormatIconDefaultDuotone, RemoveFormatIconLight as RemoveFormatIconLightDuotone, RemoveFormatIconRegular as RemoveFormatIconRegularDuotone, RemoveFormatIconThin as RemoveFormatIconThinDuotone } from "../static/duotone/r.js";
import { RemoveFormatIconLight as RemoveFormatIconLightSharp, RemoveFormatIconRegular as RemoveFormatIconRegularSharp, RemoveFormatIconSolid as RemoveFormatIconSolidSharp, RemoveFormatIconThin as RemoveFormatIconThinSharp } from "../static/sharp/r.js";
import { RemoveFormatIconLight as RemoveFormatIconLightSharpDuotone, RemoveFormatIconRegular as RemoveFormatIconRegularSharpDuotone, RemoveFormatIconSolid as RemoveFormatIconSolidSharpDuotone, RemoveFormatIconThin as RemoveFormatIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RemoveFormatIconLightClassic,
    "regular": RemoveFormatIconRegularClassic,
    "solid": RemoveFormatIconSolidClassic,
    "thin": RemoveFormatIconThinClassic,
  },
  "duotone": {
    "default": RemoveFormatIconDefaultDuotone,
    "light": RemoveFormatIconLightDuotone,
    "regular": RemoveFormatIconRegularDuotone,
    "thin": RemoveFormatIconThinDuotone,
  },
  "sharp": {
    "light": RemoveFormatIconLightSharp,
    "regular": RemoveFormatIconRegularSharp,
    "solid": RemoveFormatIconSolidSharp,
    "thin": RemoveFormatIconThinSharp,
  },
  "sharp-duotone": {
    "light": RemoveFormatIconLightSharpDuotone,
    "regular": RemoveFormatIconRegularSharpDuotone,
    "solid": RemoveFormatIconSolidSharpDuotone,
    "thin": RemoveFormatIconThinSharpDuotone,
  },
};

export const RemoveFormatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
