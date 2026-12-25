import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FloppyDiskCircleArrowRightIconLight as FloppyDiskCircleArrowRightIconLightClassic, FloppyDiskCircleArrowRightIconRegular as FloppyDiskCircleArrowRightIconRegularClassic, FloppyDiskCircleArrowRightIconSolid as FloppyDiskCircleArrowRightIconSolidClassic, FloppyDiskCircleArrowRightIconThin as FloppyDiskCircleArrowRightIconThinClassic } from "../static/classic/f.js";
import { FloppyDiskCircleArrowRightIconDefault as FloppyDiskCircleArrowRightIconDefaultDuotone, FloppyDiskCircleArrowRightIconLight as FloppyDiskCircleArrowRightIconLightDuotone, FloppyDiskCircleArrowRightIconRegular as FloppyDiskCircleArrowRightIconRegularDuotone, FloppyDiskCircleArrowRightIconThin as FloppyDiskCircleArrowRightIconThinDuotone } from "../static/duotone/f.js";
import { FloppyDiskCircleArrowRightIconLight as FloppyDiskCircleArrowRightIconLightSharp, FloppyDiskCircleArrowRightIconRegular as FloppyDiskCircleArrowRightIconRegularSharp, FloppyDiskCircleArrowRightIconSolid as FloppyDiskCircleArrowRightIconSolidSharp, FloppyDiskCircleArrowRightIconThin as FloppyDiskCircleArrowRightIconThinSharp } from "../static/sharp/f.js";
import { FloppyDiskCircleArrowRightIconLight as FloppyDiskCircleArrowRightIconLightSharpDuotone, FloppyDiskCircleArrowRightIconRegular as FloppyDiskCircleArrowRightIconRegularSharpDuotone, FloppyDiskCircleArrowRightIconSolid as FloppyDiskCircleArrowRightIconSolidSharpDuotone, FloppyDiskCircleArrowRightIconThin as FloppyDiskCircleArrowRightIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FloppyDiskCircleArrowRightIconLightClassic,
    "regular": FloppyDiskCircleArrowRightIconRegularClassic,
    "solid": FloppyDiskCircleArrowRightIconSolidClassic,
    "thin": FloppyDiskCircleArrowRightIconThinClassic,
  },
  "duotone": {
    "default": FloppyDiskCircleArrowRightIconDefaultDuotone,
    "light": FloppyDiskCircleArrowRightIconLightDuotone,
    "regular": FloppyDiskCircleArrowRightIconRegularDuotone,
    "thin": FloppyDiskCircleArrowRightIconThinDuotone,
  },
  "sharp": {
    "light": FloppyDiskCircleArrowRightIconLightSharp,
    "regular": FloppyDiskCircleArrowRightIconRegularSharp,
    "solid": FloppyDiskCircleArrowRightIconSolidSharp,
    "thin": FloppyDiskCircleArrowRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": FloppyDiskCircleArrowRightIconLightSharpDuotone,
    "regular": FloppyDiskCircleArrowRightIconRegularSharpDuotone,
    "solid": FloppyDiskCircleArrowRightIconSolidSharpDuotone,
    "thin": FloppyDiskCircleArrowRightIconThinSharpDuotone,
  },
};

export const FloppyDiskCircleArrowRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
