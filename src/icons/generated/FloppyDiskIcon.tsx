import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FloppyDiskIconLight as FloppyDiskIconLightClassic, FloppyDiskIconRegular as FloppyDiskIconRegularClassic, FloppyDiskIconSolid as FloppyDiskIconSolidClassic, FloppyDiskIconThin as FloppyDiskIconThinClassic } from "../static/classic/f.js";
import { FloppyDiskIconDefault as FloppyDiskIconDefaultDuotone, FloppyDiskIconLight as FloppyDiskIconLightDuotone, FloppyDiskIconRegular as FloppyDiskIconRegularDuotone, FloppyDiskIconThin as FloppyDiskIconThinDuotone } from "../static/duotone/f.js";
import { FloppyDiskIconLight as FloppyDiskIconLightSharp, FloppyDiskIconRegular as FloppyDiskIconRegularSharp, FloppyDiskIconSolid as FloppyDiskIconSolidSharp, FloppyDiskIconThin as FloppyDiskIconThinSharp } from "../static/sharp/f.js";
import { FloppyDiskIconLight as FloppyDiskIconLightSharpDuotone, FloppyDiskIconRegular as FloppyDiskIconRegularSharpDuotone, FloppyDiskIconSolid as FloppyDiskIconSolidSharpDuotone, FloppyDiskIconThin as FloppyDiskIconThinSharpDuotone } from "../static/sharp-duotone/f.js";
import { FloppyDiskIconDuoSemibold as FloppyDiskIconDuoSemiboldUtility, FloppyDiskIconFillSemibold as FloppyDiskIconFillSemiboldUtility, FloppyDiskIconSemibold as FloppyDiskIconSemiboldUtility } from "../static/utility/f.js";
import { FloppyDiskIconSemibold as FloppyDiskIconSemiboldWhiteboard } from "../static/whiteboard/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FloppyDiskIconLightClassic,
    "regular": FloppyDiskIconRegularClassic,
    "solid": FloppyDiskIconSolidClassic,
    "thin": FloppyDiskIconThinClassic,
  },
  "duotone": {
    "default": FloppyDiskIconDefaultDuotone,
    "light": FloppyDiskIconLightDuotone,
    "regular": FloppyDiskIconRegularDuotone,
    "thin": FloppyDiskIconThinDuotone,
  },
  "sharp": {
    "light": FloppyDiskIconLightSharp,
    "regular": FloppyDiskIconRegularSharp,
    "solid": FloppyDiskIconSolidSharp,
    "thin": FloppyDiskIconThinSharp,
  },
  "sharp-duotone": {
    "light": FloppyDiskIconLightSharpDuotone,
    "regular": FloppyDiskIconRegularSharpDuotone,
    "solid": FloppyDiskIconSolidSharpDuotone,
    "thin": FloppyDiskIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": FloppyDiskIconDuoSemiboldUtility,
    "fill-semibold": FloppyDiskIconFillSemiboldUtility,
    "semibold": FloppyDiskIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": FloppyDiskIconSemiboldWhiteboard,
  },
};

export const FloppyDiskIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
