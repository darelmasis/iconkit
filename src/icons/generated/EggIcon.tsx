import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EggIconLight as EggIconLightClassic, EggIconRegular as EggIconRegularClassic, EggIconSolid as EggIconSolidClassic, EggIconThin as EggIconThinClassic } from "../static/classic/e.js";
import { EggIconDefault as EggIconDefaultDuotone, EggIconLight as EggIconLightDuotone, EggIconRegular as EggIconRegularDuotone, EggIconThin as EggIconThinDuotone } from "../static/duotone/e.js";
import { EggIconLight as EggIconLightSharp, EggIconRegular as EggIconRegularSharp, EggIconSolid as EggIconSolidSharp, EggIconThin as EggIconThinSharp } from "../static/sharp/e.js";
import { EggIconLight as EggIconLightSharpDuotone, EggIconRegular as EggIconRegularSharpDuotone, EggIconSolid as EggIconSolidSharpDuotone, EggIconThin as EggIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": EggIconLightClassic,
    "regular": EggIconRegularClassic,
    "solid": EggIconSolidClassic,
    "thin": EggIconThinClassic,
  },
  "duotone": {
    "default": EggIconDefaultDuotone,
    "light": EggIconLightDuotone,
    "regular": EggIconRegularDuotone,
    "thin": EggIconThinDuotone,
  },
  "sharp": {
    "light": EggIconLightSharp,
    "regular": EggIconRegularSharp,
    "solid": EggIconSolidSharp,
    "thin": EggIconThinSharp,
  },
  "sharp-duotone": {
    "light": EggIconLightSharpDuotone,
    "regular": EggIconRegularSharpDuotone,
    "solid": EggIconSolidSharpDuotone,
    "thin": EggIconThinSharpDuotone,
  },
};

export const EggIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
