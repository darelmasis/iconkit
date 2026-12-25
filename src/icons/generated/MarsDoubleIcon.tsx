import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MarsDoubleIconLight as MarsDoubleIconLightClassic, MarsDoubleIconRegular as MarsDoubleIconRegularClassic, MarsDoubleIconSolid as MarsDoubleIconSolidClassic, MarsDoubleIconThin as MarsDoubleIconThinClassic } from "../static/classic/m.js";
import { MarsDoubleIconDefault as MarsDoubleIconDefaultDuotone, MarsDoubleIconLight as MarsDoubleIconLightDuotone, MarsDoubleIconRegular as MarsDoubleIconRegularDuotone, MarsDoubleIconThin as MarsDoubleIconThinDuotone } from "../static/duotone/m.js";
import { MarsDoubleIconLight as MarsDoubleIconLightSharp, MarsDoubleIconRegular as MarsDoubleIconRegularSharp, MarsDoubleIconSolid as MarsDoubleIconSolidSharp, MarsDoubleIconThin as MarsDoubleIconThinSharp } from "../static/sharp/m.js";
import { MarsDoubleIconLight as MarsDoubleIconLightSharpDuotone, MarsDoubleIconRegular as MarsDoubleIconRegularSharpDuotone, MarsDoubleIconSolid as MarsDoubleIconSolidSharpDuotone, MarsDoubleIconThin as MarsDoubleIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MarsDoubleIconLightClassic,
    "regular": MarsDoubleIconRegularClassic,
    "solid": MarsDoubleIconSolidClassic,
    "thin": MarsDoubleIconThinClassic,
  },
  "duotone": {
    "default": MarsDoubleIconDefaultDuotone,
    "light": MarsDoubleIconLightDuotone,
    "regular": MarsDoubleIconRegularDuotone,
    "thin": MarsDoubleIconThinDuotone,
  },
  "sharp": {
    "light": MarsDoubleIconLightSharp,
    "regular": MarsDoubleIconRegularSharp,
    "solid": MarsDoubleIconSolidSharp,
    "thin": MarsDoubleIconThinSharp,
  },
  "sharp-duotone": {
    "light": MarsDoubleIconLightSharpDuotone,
    "regular": MarsDoubleIconRegularSharpDuotone,
    "solid": MarsDoubleIconSolidSharpDuotone,
    "thin": MarsDoubleIconThinSharpDuotone,
  },
};

export const MarsDoubleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
