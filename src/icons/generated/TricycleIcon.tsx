import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TricycleIconLight as TricycleIconLightClassic, TricycleIconRegular as TricycleIconRegularClassic, TricycleIconSolid as TricycleIconSolidClassic, TricycleIconThin as TricycleIconThinClassic } from "../static/classic/t.js";
import { TricycleIconDefault as TricycleIconDefaultDuotone, TricycleIconLight as TricycleIconLightDuotone, TricycleIconRegular as TricycleIconRegularDuotone, TricycleIconThin as TricycleIconThinDuotone } from "../static/duotone/t.js";
import { TricycleIconLight as TricycleIconLightSharp, TricycleIconRegular as TricycleIconRegularSharp, TricycleIconSolid as TricycleIconSolidSharp, TricycleIconThin as TricycleIconThinSharp } from "../static/sharp/t.js";
import { TricycleIconLight as TricycleIconLightSharpDuotone, TricycleIconRegular as TricycleIconRegularSharpDuotone, TricycleIconSolid as TricycleIconSolidSharpDuotone, TricycleIconThin as TricycleIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TricycleIconLightClassic,
    "regular": TricycleIconRegularClassic,
    "solid": TricycleIconSolidClassic,
    "thin": TricycleIconThinClassic,
  },
  "duotone": {
    "default": TricycleIconDefaultDuotone,
    "light": TricycleIconLightDuotone,
    "regular": TricycleIconRegularDuotone,
    "thin": TricycleIconThinDuotone,
  },
  "sharp": {
    "light": TricycleIconLightSharp,
    "regular": TricycleIconRegularSharp,
    "solid": TricycleIconSolidSharp,
    "thin": TricycleIconThinSharp,
  },
  "sharp-duotone": {
    "light": TricycleIconLightSharpDuotone,
    "regular": TricycleIconRegularSharpDuotone,
    "solid": TricycleIconSolidSharpDuotone,
    "thin": TricycleIconThinSharpDuotone,
  },
};

export const TricycleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
