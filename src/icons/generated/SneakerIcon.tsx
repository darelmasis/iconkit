import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SneakerIconLight as SneakerIconLightClassic, SneakerIconRegular as SneakerIconRegularClassic, SneakerIconSolid as SneakerIconSolidClassic, SneakerIconThin as SneakerIconThinClassic } from "../static/classic/s.js";
import { SneakerIconDefault as SneakerIconDefaultDuotone, SneakerIconLight as SneakerIconLightDuotone, SneakerIconRegular as SneakerIconRegularDuotone, SneakerIconThin as SneakerIconThinDuotone } from "../static/duotone/s.js";
import { SneakerIconLight as SneakerIconLightSharp, SneakerIconRegular as SneakerIconRegularSharp, SneakerIconSolid as SneakerIconSolidSharp, SneakerIconThin as SneakerIconThinSharp } from "../static/sharp/s.js";
import { SneakerIconLight as SneakerIconLightSharpDuotone, SneakerIconRegular as SneakerIconRegularSharpDuotone, SneakerIconSolid as SneakerIconSolidSharpDuotone, SneakerIconThin as SneakerIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SneakerIconLightClassic,
    "regular": SneakerIconRegularClassic,
    "solid": SneakerIconSolidClassic,
    "thin": SneakerIconThinClassic,
  },
  "duotone": {
    "default": SneakerIconDefaultDuotone,
    "light": SneakerIconLightDuotone,
    "regular": SneakerIconRegularDuotone,
    "thin": SneakerIconThinDuotone,
  },
  "sharp": {
    "light": SneakerIconLightSharp,
    "regular": SneakerIconRegularSharp,
    "solid": SneakerIconSolidSharp,
    "thin": SneakerIconThinSharp,
  },
  "sharp-duotone": {
    "light": SneakerIconLightSharpDuotone,
    "regular": SneakerIconRegularSharpDuotone,
    "solid": SneakerIconSolidSharpDuotone,
    "thin": SneakerIconThinSharpDuotone,
  },
};

export const SneakerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
