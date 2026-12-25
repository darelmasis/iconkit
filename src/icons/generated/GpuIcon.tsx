import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GpuIconLight as GpuIconLightClassic, GpuIconRegular as GpuIconRegularClassic, GpuIconSolid as GpuIconSolidClassic, GpuIconThin as GpuIconThinClassic } from "../static/classic/g.js";
import { GpuIconDefault as GpuIconDefaultDuotone, GpuIconLight as GpuIconLightDuotone, GpuIconRegular as GpuIconRegularDuotone, GpuIconThin as GpuIconThinDuotone } from "../static/duotone/g.js";
import { GpuIconLight as GpuIconLightSharp, GpuIconRegular as GpuIconRegularSharp, GpuIconSolid as GpuIconSolidSharp, GpuIconThin as GpuIconThinSharp } from "../static/sharp/g.js";
import { GpuIconLight as GpuIconLightSharpDuotone, GpuIconRegular as GpuIconRegularSharpDuotone, GpuIconSolid as GpuIconSolidSharpDuotone, GpuIconThin as GpuIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GpuIconLightClassic,
    "regular": GpuIconRegularClassic,
    "solid": GpuIconSolidClassic,
    "thin": GpuIconThinClassic,
  },
  "duotone": {
    "default": GpuIconDefaultDuotone,
    "light": GpuIconLightDuotone,
    "regular": GpuIconRegularDuotone,
    "thin": GpuIconThinDuotone,
  },
  "sharp": {
    "light": GpuIconLightSharp,
    "regular": GpuIconRegularSharp,
    "solid": GpuIconSolidSharp,
    "thin": GpuIconThinSharp,
  },
  "sharp-duotone": {
    "light": GpuIconLightSharpDuotone,
    "regular": GpuIconRegularSharpDuotone,
    "solid": GpuIconSolidSharpDuotone,
    "thin": GpuIconThinSharpDuotone,
  },
};

export const GpuIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
