import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FloppyDiskCircleXmarkIconLight as FloppyDiskCircleXmarkIconLightClassic, FloppyDiskCircleXmarkIconRegular as FloppyDiskCircleXmarkIconRegularClassic, FloppyDiskCircleXmarkIconSolid as FloppyDiskCircleXmarkIconSolidClassic, FloppyDiskCircleXmarkIconThin as FloppyDiskCircleXmarkIconThinClassic } from "../static/classic/f.js";
import { FloppyDiskCircleXmarkIconDefault as FloppyDiskCircleXmarkIconDefaultDuotone, FloppyDiskCircleXmarkIconLight as FloppyDiskCircleXmarkIconLightDuotone, FloppyDiskCircleXmarkIconRegular as FloppyDiskCircleXmarkIconRegularDuotone, FloppyDiskCircleXmarkIconThin as FloppyDiskCircleXmarkIconThinDuotone } from "../static/duotone/f.js";
import { FloppyDiskCircleXmarkIconLight as FloppyDiskCircleXmarkIconLightSharp, FloppyDiskCircleXmarkIconRegular as FloppyDiskCircleXmarkIconRegularSharp, FloppyDiskCircleXmarkIconSolid as FloppyDiskCircleXmarkIconSolidSharp, FloppyDiskCircleXmarkIconThin as FloppyDiskCircleXmarkIconThinSharp } from "../static/sharp/f.js";
import { FloppyDiskCircleXmarkIconLight as FloppyDiskCircleXmarkIconLightSharpDuotone, FloppyDiskCircleXmarkIconRegular as FloppyDiskCircleXmarkIconRegularSharpDuotone, FloppyDiskCircleXmarkIconSolid as FloppyDiskCircleXmarkIconSolidSharpDuotone, FloppyDiskCircleXmarkIconThin as FloppyDiskCircleXmarkIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FloppyDiskCircleXmarkIconLightClassic,
    "regular": FloppyDiskCircleXmarkIconRegularClassic,
    "solid": FloppyDiskCircleXmarkIconSolidClassic,
    "thin": FloppyDiskCircleXmarkIconThinClassic,
  },
  "duotone": {
    "default": FloppyDiskCircleXmarkIconDefaultDuotone,
    "light": FloppyDiskCircleXmarkIconLightDuotone,
    "regular": FloppyDiskCircleXmarkIconRegularDuotone,
    "thin": FloppyDiskCircleXmarkIconThinDuotone,
  },
  "sharp": {
    "light": FloppyDiskCircleXmarkIconLightSharp,
    "regular": FloppyDiskCircleXmarkIconRegularSharp,
    "solid": FloppyDiskCircleXmarkIconSolidSharp,
    "thin": FloppyDiskCircleXmarkIconThinSharp,
  },
  "sharp-duotone": {
    "light": FloppyDiskCircleXmarkIconLightSharpDuotone,
    "regular": FloppyDiskCircleXmarkIconRegularSharpDuotone,
    "solid": FloppyDiskCircleXmarkIconSolidSharpDuotone,
    "thin": FloppyDiskCircleXmarkIconThinSharpDuotone,
  },
};

export const FloppyDiskCircleXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
