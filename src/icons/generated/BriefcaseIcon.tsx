import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BriefcaseIconLight as BriefcaseIconLightClassic, BriefcaseIconRegular as BriefcaseIconRegularClassic, BriefcaseIconSolid as BriefcaseIconSolidClassic, BriefcaseIconThin as BriefcaseIconThinClassic } from "../static/classic/b.js";
import { BriefcaseIconDefault as BriefcaseIconDefaultDuotone, BriefcaseIconLight as BriefcaseIconLightDuotone, BriefcaseIconRegular as BriefcaseIconRegularDuotone, BriefcaseIconThin as BriefcaseIconThinDuotone } from "../static/duotone/b.js";
import { BriefcaseIconLight as BriefcaseIconLightSharp, BriefcaseIconRegular as BriefcaseIconRegularSharp, BriefcaseIconSolid as BriefcaseIconSolidSharp, BriefcaseIconThin as BriefcaseIconThinSharp } from "../static/sharp/b.js";
import { BriefcaseIconLight as BriefcaseIconLightSharpDuotone, BriefcaseIconRegular as BriefcaseIconRegularSharpDuotone, BriefcaseIconSolid as BriefcaseIconSolidSharpDuotone, BriefcaseIconThin as BriefcaseIconThinSharpDuotone } from "../static/sharp-duotone/b.js";
import { BriefcaseIconDuoRegular as BriefcaseIconDuoRegularSlab, BriefcaseIconPressDuoRegular as BriefcaseIconPressDuoRegularSlab, BriefcaseIconPressRegular as BriefcaseIconPressRegularSlab, BriefcaseIconRegular as BriefcaseIconRegularSlab } from "../static/slab/b.js";
import { BriefcaseIconDuoSemibold as BriefcaseIconDuoSemiboldUtility, BriefcaseIconFillSemibold as BriefcaseIconFillSemiboldUtility, BriefcaseIconSemibold as BriefcaseIconSemiboldUtility } from "../static/utility/b.js";
import { BriefcaseIconSemibold as BriefcaseIconSemiboldWhiteboard } from "../static/whiteboard/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BriefcaseIconLightClassic,
    "regular": BriefcaseIconRegularClassic,
    "solid": BriefcaseIconSolidClassic,
    "thin": BriefcaseIconThinClassic,
  },
  "duotone": {
    "default": BriefcaseIconDefaultDuotone,
    "light": BriefcaseIconLightDuotone,
    "regular": BriefcaseIconRegularDuotone,
    "thin": BriefcaseIconThinDuotone,
  },
  "sharp": {
    "light": BriefcaseIconLightSharp,
    "regular": BriefcaseIconRegularSharp,
    "solid": BriefcaseIconSolidSharp,
    "thin": BriefcaseIconThinSharp,
  },
  "sharp-duotone": {
    "light": BriefcaseIconLightSharpDuotone,
    "regular": BriefcaseIconRegularSharpDuotone,
    "solid": BriefcaseIconSolidSharpDuotone,
    "thin": BriefcaseIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": BriefcaseIconDuoRegularSlab,
    "press-duo-regular": BriefcaseIconPressDuoRegularSlab,
    "press-regular": BriefcaseIconPressRegularSlab,
    "regular": BriefcaseIconRegularSlab,
  },
  "utility": {
    "duo-semibold": BriefcaseIconDuoSemiboldUtility,
    "fill-semibold": BriefcaseIconFillSemiboldUtility,
    "semibold": BriefcaseIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": BriefcaseIconSemiboldWhiteboard,
  },
};

export const BriefcaseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
