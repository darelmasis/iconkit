import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FloppyDiskPenIconLight as FloppyDiskPenIconLightClassic, FloppyDiskPenIconRegular as FloppyDiskPenIconRegularClassic, FloppyDiskPenIconSolid as FloppyDiskPenIconSolidClassic, FloppyDiskPenIconThin as FloppyDiskPenIconThinClassic } from "../static/classic/f.js";
import { FloppyDiskPenIconDefault as FloppyDiskPenIconDefaultDuotone, FloppyDiskPenIconLight as FloppyDiskPenIconLightDuotone, FloppyDiskPenIconRegular as FloppyDiskPenIconRegularDuotone, FloppyDiskPenIconThin as FloppyDiskPenIconThinDuotone } from "../static/duotone/f.js";
import { FloppyDiskPenIconLight as FloppyDiskPenIconLightSharp, FloppyDiskPenIconRegular as FloppyDiskPenIconRegularSharp, FloppyDiskPenIconSolid as FloppyDiskPenIconSolidSharp, FloppyDiskPenIconThin as FloppyDiskPenIconThinSharp } from "../static/sharp/f.js";
import { FloppyDiskPenIconLight as FloppyDiskPenIconLightSharpDuotone, FloppyDiskPenIconRegular as FloppyDiskPenIconRegularSharpDuotone, FloppyDiskPenIconSolid as FloppyDiskPenIconSolidSharpDuotone, FloppyDiskPenIconThin as FloppyDiskPenIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FloppyDiskPenIconLightClassic,
    "regular": FloppyDiskPenIconRegularClassic,
    "solid": FloppyDiskPenIconSolidClassic,
    "thin": FloppyDiskPenIconThinClassic,
  },
  "duotone": {
    "default": FloppyDiskPenIconDefaultDuotone,
    "light": FloppyDiskPenIconLightDuotone,
    "regular": FloppyDiskPenIconRegularDuotone,
    "thin": FloppyDiskPenIconThinDuotone,
  },
  "sharp": {
    "light": FloppyDiskPenIconLightSharp,
    "regular": FloppyDiskPenIconRegularSharp,
    "solid": FloppyDiskPenIconSolidSharp,
    "thin": FloppyDiskPenIconThinSharp,
  },
  "sharp-duotone": {
    "light": FloppyDiskPenIconLightSharpDuotone,
    "regular": FloppyDiskPenIconRegularSharpDuotone,
    "solid": FloppyDiskPenIconSolidSharpDuotone,
    "thin": FloppyDiskPenIconThinSharpDuotone,
  },
};

export const FloppyDiskPenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
