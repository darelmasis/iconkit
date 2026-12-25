import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AntIconLight as AntIconLightClassic, AntIconRegular as AntIconRegularClassic, AntIconSolid as AntIconSolidClassic, AntIconThin as AntIconThinClassic } from "../static/classic/a.js";
import { AntIconDefault as AntIconDefaultDuotone, AntIconLight as AntIconLightDuotone, AntIconRegular as AntIconRegularDuotone, AntIconThin as AntIconThinDuotone } from "../static/duotone/a.js";
import { AntIconLight as AntIconLightSharp, AntIconRegular as AntIconRegularSharp, AntIconSolid as AntIconSolidSharp, AntIconThin as AntIconThinSharp } from "../static/sharp/a.js";
import { AntIconLight as AntIconLightSharpDuotone, AntIconRegular as AntIconRegularSharpDuotone, AntIconSolid as AntIconSolidSharpDuotone, AntIconThin as AntIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AntIconLightClassic,
    "regular": AntIconRegularClassic,
    "solid": AntIconSolidClassic,
    "thin": AntIconThinClassic,
  },
  "duotone": {
    "default": AntIconDefaultDuotone,
    "light": AntIconLightDuotone,
    "regular": AntIconRegularDuotone,
    "thin": AntIconThinDuotone,
  },
  "sharp": {
    "light": AntIconLightSharp,
    "regular": AntIconRegularSharp,
    "solid": AntIconSolidSharp,
    "thin": AntIconThinSharp,
  },
  "sharp-duotone": {
    "light": AntIconLightSharpDuotone,
    "regular": AntIconRegularSharpDuotone,
    "solid": AntIconSolidSharpDuotone,
    "thin": AntIconThinSharpDuotone,
  },
};

export const AntIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
