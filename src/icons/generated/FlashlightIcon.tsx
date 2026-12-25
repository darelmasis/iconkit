import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FlashlightIconLight as FlashlightIconLightClassic, FlashlightIconRegular as FlashlightIconRegularClassic, FlashlightIconSolid as FlashlightIconSolidClassic, FlashlightIconThin as FlashlightIconThinClassic } from "../static/classic/f.js";
import { FlashlightIconDefault as FlashlightIconDefaultDuotone, FlashlightIconLight as FlashlightIconLightDuotone, FlashlightIconRegular as FlashlightIconRegularDuotone, FlashlightIconThin as FlashlightIconThinDuotone } from "../static/duotone/f.js";
import { FlashlightIconLight as FlashlightIconLightSharp, FlashlightIconRegular as FlashlightIconRegularSharp, FlashlightIconSolid as FlashlightIconSolidSharp, FlashlightIconThin as FlashlightIconThinSharp } from "../static/sharp/f.js";
import { FlashlightIconLight as FlashlightIconLightSharpDuotone, FlashlightIconRegular as FlashlightIconRegularSharpDuotone, FlashlightIconSolid as FlashlightIconSolidSharpDuotone, FlashlightIconThin as FlashlightIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FlashlightIconLightClassic,
    "regular": FlashlightIconRegularClassic,
    "solid": FlashlightIconSolidClassic,
    "thin": FlashlightIconThinClassic,
  },
  "duotone": {
    "default": FlashlightIconDefaultDuotone,
    "light": FlashlightIconLightDuotone,
    "regular": FlashlightIconRegularDuotone,
    "thin": FlashlightIconThinDuotone,
  },
  "sharp": {
    "light": FlashlightIconLightSharp,
    "regular": FlashlightIconRegularSharp,
    "solid": FlashlightIconSolidSharp,
    "thin": FlashlightIconThinSharp,
  },
  "sharp-duotone": {
    "light": FlashlightIconLightSharpDuotone,
    "regular": FlashlightIconRegularSharpDuotone,
    "solid": FlashlightIconSolidSharpDuotone,
    "thin": FlashlightIconThinSharpDuotone,
  },
};

export const FlashlightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
