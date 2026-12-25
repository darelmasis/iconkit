import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PlaneUpIconLight as PlaneUpIconLightClassic, PlaneUpIconRegular as PlaneUpIconRegularClassic, PlaneUpIconSolid as PlaneUpIconSolidClassic, PlaneUpIconThin as PlaneUpIconThinClassic } from "../static/classic/p.js";
import { PlaneUpIconDefault as PlaneUpIconDefaultDuotone, PlaneUpIconLight as PlaneUpIconLightDuotone, PlaneUpIconRegular as PlaneUpIconRegularDuotone, PlaneUpIconThin as PlaneUpIconThinDuotone } from "../static/duotone/p.js";
import { PlaneUpIconLight as PlaneUpIconLightSharp, PlaneUpIconRegular as PlaneUpIconRegularSharp, PlaneUpIconSolid as PlaneUpIconSolidSharp, PlaneUpIconThin as PlaneUpIconThinSharp } from "../static/sharp/p.js";
import { PlaneUpIconLight as PlaneUpIconLightSharpDuotone, PlaneUpIconRegular as PlaneUpIconRegularSharpDuotone, PlaneUpIconSolid as PlaneUpIconSolidSharpDuotone, PlaneUpIconThin as PlaneUpIconThinSharpDuotone } from "../static/sharp-duotone/p.js";
import { PlaneUpIconDuoSemibold as PlaneUpIconDuoSemiboldUtility, PlaneUpIconFillSemibold as PlaneUpIconFillSemiboldUtility, PlaneUpIconSemibold as PlaneUpIconSemiboldUtility } from "../static/utility/p.js";
import { PlaneUpIconSemibold as PlaneUpIconSemiboldWhiteboard } from "../static/whiteboard/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PlaneUpIconLightClassic,
    "regular": PlaneUpIconRegularClassic,
    "solid": PlaneUpIconSolidClassic,
    "thin": PlaneUpIconThinClassic,
  },
  "duotone": {
    "default": PlaneUpIconDefaultDuotone,
    "light": PlaneUpIconLightDuotone,
    "regular": PlaneUpIconRegularDuotone,
    "thin": PlaneUpIconThinDuotone,
  },
  "sharp": {
    "light": PlaneUpIconLightSharp,
    "regular": PlaneUpIconRegularSharp,
    "solid": PlaneUpIconSolidSharp,
    "thin": PlaneUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": PlaneUpIconLightSharpDuotone,
    "regular": PlaneUpIconRegularSharpDuotone,
    "solid": PlaneUpIconSolidSharpDuotone,
    "thin": PlaneUpIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": PlaneUpIconDuoSemiboldUtility,
    "fill-semibold": PlaneUpIconFillSemiboldUtility,
    "semibold": PlaneUpIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": PlaneUpIconSemiboldWhiteboard,
  },
};

export const PlaneUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
