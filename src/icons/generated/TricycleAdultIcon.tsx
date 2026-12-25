import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TricycleAdultIconLight as TricycleAdultIconLightClassic, TricycleAdultIconRegular as TricycleAdultIconRegularClassic, TricycleAdultIconSolid as TricycleAdultIconSolidClassic, TricycleAdultIconThin as TricycleAdultIconThinClassic } from "../static/classic/t.js";
import { TricycleAdultIconDefault as TricycleAdultIconDefaultDuotone, TricycleAdultIconLight as TricycleAdultIconLightDuotone, TricycleAdultIconRegular as TricycleAdultIconRegularDuotone, TricycleAdultIconThin as TricycleAdultIconThinDuotone } from "../static/duotone/t.js";
import { TricycleAdultIconLight as TricycleAdultIconLightSharp, TricycleAdultIconRegular as TricycleAdultIconRegularSharp, TricycleAdultIconSolid as TricycleAdultIconSolidSharp, TricycleAdultIconThin as TricycleAdultIconThinSharp } from "../static/sharp/t.js";
import { TricycleAdultIconLight as TricycleAdultIconLightSharpDuotone, TricycleAdultIconRegular as TricycleAdultIconRegularSharpDuotone, TricycleAdultIconSolid as TricycleAdultIconSolidSharpDuotone, TricycleAdultIconThin as TricycleAdultIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TricycleAdultIconLightClassic,
    "regular": TricycleAdultIconRegularClassic,
    "solid": TricycleAdultIconSolidClassic,
    "thin": TricycleAdultIconThinClassic,
  },
  "duotone": {
    "default": TricycleAdultIconDefaultDuotone,
    "light": TricycleAdultIconLightDuotone,
    "regular": TricycleAdultIconRegularDuotone,
    "thin": TricycleAdultIconThinDuotone,
  },
  "sharp": {
    "light": TricycleAdultIconLightSharp,
    "regular": TricycleAdultIconRegularSharp,
    "solid": TricycleAdultIconSolidSharp,
    "thin": TricycleAdultIconThinSharp,
  },
  "sharp-duotone": {
    "light": TricycleAdultIconLightSharpDuotone,
    "regular": TricycleAdultIconRegularSharpDuotone,
    "solid": TricycleAdultIconSolidSharpDuotone,
    "thin": TricycleAdultIconThinSharpDuotone,
  },
};

export const TricycleAdultIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
