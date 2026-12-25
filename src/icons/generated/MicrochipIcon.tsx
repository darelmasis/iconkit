import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MicrochipIconLight as MicrochipIconLightClassic, MicrochipIconRegular as MicrochipIconRegularClassic, MicrochipIconSolid as MicrochipIconSolidClassic, MicrochipIconThin as MicrochipIconThinClassic } from "../static/classic/m.js";
import { MicrochipIconDefault as MicrochipIconDefaultDuotone, MicrochipIconLight as MicrochipIconLightDuotone, MicrochipIconRegular as MicrochipIconRegularDuotone, MicrochipIconThin as MicrochipIconThinDuotone } from "../static/duotone/m.js";
import { MicrochipIconLight as MicrochipIconLightSharp, MicrochipIconRegular as MicrochipIconRegularSharp, MicrochipIconSolid as MicrochipIconSolidSharp, MicrochipIconThin as MicrochipIconThinSharp } from "../static/sharp/m.js";
import { MicrochipIconLight as MicrochipIconLightSharpDuotone, MicrochipIconRegular as MicrochipIconRegularSharpDuotone, MicrochipIconSolid as MicrochipIconSolidSharpDuotone, MicrochipIconThin as MicrochipIconThinSharpDuotone } from "../static/sharp-duotone/m.js";
import { MicrochipIconDuoSemibold as MicrochipIconDuoSemiboldUtility, MicrochipIconFillSemibold as MicrochipIconFillSemiboldUtility, MicrochipIconSemibold as MicrochipIconSemiboldUtility } from "../static/utility/m.js";
import { MicrochipIconSemibold as MicrochipIconSemiboldWhiteboard } from "../static/whiteboard/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MicrochipIconLightClassic,
    "regular": MicrochipIconRegularClassic,
    "solid": MicrochipIconSolidClassic,
    "thin": MicrochipIconThinClassic,
  },
  "duotone": {
    "default": MicrochipIconDefaultDuotone,
    "light": MicrochipIconLightDuotone,
    "regular": MicrochipIconRegularDuotone,
    "thin": MicrochipIconThinDuotone,
  },
  "sharp": {
    "light": MicrochipIconLightSharp,
    "regular": MicrochipIconRegularSharp,
    "solid": MicrochipIconSolidSharp,
    "thin": MicrochipIconThinSharp,
  },
  "sharp-duotone": {
    "light": MicrochipIconLightSharpDuotone,
    "regular": MicrochipIconRegularSharpDuotone,
    "solid": MicrochipIconSolidSharpDuotone,
    "thin": MicrochipIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": MicrochipIconDuoSemiboldUtility,
    "fill-semibold": MicrochipIconFillSemiboldUtility,
    "semibold": MicrochipIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": MicrochipIconSemiboldWhiteboard,
  },
};

export const MicrochipIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
